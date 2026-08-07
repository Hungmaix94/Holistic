'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'

type HorizontalDragOptions = {
  onInteractionEnd?: () => void
  onInteractionStart?: () => void
}

const dragThreshold = 5
const minimumFlickVelocity = 0.25
const maximumFlickVelocity = 4
const flickProjectionMs = 260
const minimumSettleDuration = 140
const maximumSettleDuration = 500

export function useHorizontalDrag({
  onInteractionEnd,
  onInteractionStart,
}: HorizontalDragOptions = {}) {
  const interactionRef = useRef<{
    axis: 'horizontal' | 'vertical' | null
    pointerId: number
    startScrollLeft: number
    startX: number
    startY: number
    lastTimestamp: number
    lastX: number
    lastScrollLeft: number
    velocity: number
  } | null>(null)
  const inertiaFrameRef = useRef<number | undefined>(undefined)
  const inertiaViewportRef = useRef<HTMLDivElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const setDragging = (viewport: HTMLDivElement, dragging: boolean) => {
    if (dragging) viewport.dataset.dragging = 'true'
    else viewport.removeAttribute('data-dragging')
    setIsDragging(dragging)
  }

  const stopInertia = (resumeAutoplay = false) => {
    if (inertiaFrameRef.current) {
      window.cancelAnimationFrame(inertiaFrameRef.current)
      inertiaFrameRef.current = undefined
    }
    inertiaViewportRef.current?.removeAttribute('data-inertia')
    inertiaViewportRef.current = null
    if (resumeAutoplay) onInteractionEnd?.()
  }

  const snapPositions = (viewport: HTMLDivElement) => {
    const maximumScrollLeft = viewport.scrollWidth - viewport.clientWidth
    const gutter =
      Number.parseFloat(getComputedStyle(viewport).scrollPaddingLeft) || 0
    return [...viewport.querySelectorAll<HTMLElement>('[data-drag-snap]')]
      .map(card => {
        const alignment = getComputedStyle(card).scrollSnapAlign
        const left = alignment.includes('center')
          ? card.offsetLeft - (viewport.clientWidth - card.offsetWidth) / 2
          : card.offsetLeft - gutter
        return left
      })
      .filter(left => left >= 0 && left <= maximumScrollLeft)
  }

  const closestSnapPosition = (viewport: HTMLDivElement, position: number) => {
    const [first, ...rest] = snapPositions(viewport)
    if (first === undefined) return viewport.scrollLeft
    return rest.reduce(
      (closest, candidate) =>
        Math.abs(candidate - position) < Math.abs(closest - position)
          ? candidate
          : closest,
      first
    )
  }

  const startSettle = (
    viewport: HTMLDivElement,
    target: number,
    start = viewport.scrollLeft
  ) => {
    inertiaViewportRef.current = viewport
    viewport.dataset.inertia = 'true'
    viewport.scrollLeft = start
    const distance = target - start
    if (Math.abs(distance) < 1) {
      viewport.scrollLeft = target
      stopInertia(true)
      return
    }
    const duration = Math.max(
      minimumSettleDuration,
      Math.min(maximumSettleDuration, Math.abs(distance) * 0.35)
    )
    const startTimestamp = performance.now()

    const tick = (timestamp: number) => {
      const progress = Math.min(1, (timestamp - startTimestamp) / duration)
      viewport.scrollLeft = start + distance * (1 - (1 - progress) ** 3)

      if (progress === 1) {
        viewport.scrollLeft = target
        stopInertia(true)
        return
      }
      inertiaFrameRef.current = window.requestAnimationFrame(tick)
    }

    inertiaFrameRef.current = window.requestAnimationFrame(tick)
  }

  const finishInteraction = (
    viewport: HTMLDivElement,
    pointerId: number,
    shouldSettle = false
  ) => {
    if (interactionRef.current?.pointerId !== pointerId) return
    const interaction = interactionRef.current
    interactionRef.current = null

    if (shouldSettle && interaction.axis === 'horizontal') {
      const velocity = Math.max(
        -maximumFlickVelocity,
        Math.min(maximumFlickVelocity, interaction.velocity)
      )
      const projectedPosition =
        interaction.lastScrollLeft +
        (Math.abs(velocity) >= minimumFlickVelocity
          ? velocity * flickProjectionMs
          : 0)
      startSettle(
        viewport,
        closestSnapPosition(viewport, projectedPosition),
        interaction.lastScrollLeft
      )
      setDragging(viewport, false)
      if (viewport.hasPointerCapture(pointerId))
        viewport.releasePointerCapture(pointerId)
      return
    }
    setDragging(viewport, false)
    if (viewport.hasPointerCapture(pointerId))
      viewport.releasePointerCapture(pointerId)
    onInteractionEnd?.()
  }

  useEffect(
    () => () => {
      if (inertiaFrameRef.current)
        window.cancelAnimationFrame(inertiaFrameRef.current)
      inertiaViewportRef.current?.removeAttribute('data-inertia')
      inertiaViewportRef.current?.removeAttribute('data-settle-debug')
    },
    []
  )

  return {
    isDragging,
    onPointerCancel: (event: PointerEvent<HTMLDivElement>) =>
      finishInteraction(event.currentTarget, event.pointerId, true),
    onPointerDown: (event: PointerEvent<HTMLDivElement>) => {
      const viewport = event.currentTarget
      if (
        !event.isPrimary ||
        (event.pointerType === 'mouse' && event.button !== 0) ||
        viewport.scrollWidth <= viewport.clientWidth
      )
        return

      stopInertia()
      interactionRef.current = {
        axis: null,
        pointerId: event.pointerId,
        startScrollLeft: viewport.scrollLeft,
        startX: event.clientX,
        startY: event.clientY,
        lastTimestamp: event.timeStamp,
        lastX: event.clientX,
        lastScrollLeft: viewport.scrollLeft,
        velocity: 0,
      }
      viewport.setPointerCapture(event.pointerId)
      onInteractionStart?.()
    },
    onPointerMove: (event: PointerEvent<HTMLDivElement>) => {
      const interaction = interactionRef.current
      if (!interaction || interaction.pointerId !== event.pointerId) return

      const deltaX = event.clientX - interaction.startX
      const deltaY = event.clientY - interaction.startY
      if (!interaction.axis) {
        if (
          Math.abs(deltaX) < dragThreshold &&
          Math.abs(deltaY) < dragThreshold
        )
          return
        interaction.axis =
          Math.abs(deltaX) > Math.abs(deltaY) ? 'horizontal' : 'vertical'
        if (interaction.axis === 'horizontal')
          setDragging(event.currentTarget, true)
      }
      if (interaction.axis !== 'horizontal') return

      const elapsed = Math.max(1, event.timeStamp - interaction.lastTimestamp)
      interaction.velocity = (interaction.lastX - event.clientX) / elapsed
      interaction.lastTimestamp = event.timeStamp
      interaction.lastX = event.clientX
      event.preventDefault()
      event.currentTarget.scrollLeft = interaction.startScrollLeft - deltaX
      interaction.lastScrollLeft = event.currentTarget.scrollLeft
    },
    onPointerUp: (event: PointerEvent<HTMLDivElement>) =>
      finishInteraction(event.currentTarget, event.pointerId, true),
  }
}
