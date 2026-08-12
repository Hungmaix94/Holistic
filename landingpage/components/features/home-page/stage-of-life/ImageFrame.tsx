'use client'
import React from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { STAGE_OF_LIFE_SERVICES } from './constants'

interface ImageFrameProps {
  activeImageIndex: number
}

const GradientOverlay = () => (
  <div
    className="pointer-events-none absolute inset-0 z-10"
    style={{
      background:
        'linear-gradient(180deg, rgba(255, 255, 255, 0.00) 60.14%, var(--brand-color-h-4-main, rgba(49, 187, 172, 0.70)) 103.31%)',
    }}
  />
)

export default function ImageFrame({ activeImageIndex }: ImageFrameProps) {
  const activeService =
    STAGE_OF_LIFE_SERVICES[activeImageIndex] || STAGE_OF_LIFE_SERVICES[0]
  const CurrentMobileImage = activeService.mobileImage
  const CurrentDesktopImage = activeService.desktopImage

  return (
    <>
      {/* Mobile Image */}
      <div
        className="rounded-m relative flex aspect-63/52 w-full items-center justify-center overflow-hidden rounded-tr-xl md:hidden"
        style={{ backgroundColor: '#C6E1E4' }}
      >
        <AnimatePresence>
          <motion.div
            key={`mobile-${activeImageIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={CurrentMobileImage}
              fill
              sizes="100%"
              className="object-contain"
              alt="Stage of Life Mobile"
            />
            <GradientOverlay />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop Image */}
      <div
        className="rounded-m relative hidden aspect-450/737 w-full items-center justify-center overflow-hidden rounded-tr-xl md:flex"
        style={{ backgroundColor: '#C6E1E4' }}
      >
        <AnimatePresence>
          <motion.div
            key={`desktop-${activeImageIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={CurrentDesktopImage}
              fill
              sizes="calc(450/1170 * 100cqw)"
              className="object-cover object-bottom"
              alt="Stage of Life Desktop"
            />
            <GradientOverlay />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}
