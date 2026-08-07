import React from 'react'

export default function HeroEllipse({
  style,
  className = '',
}: {
  style?: React.CSSProperties
  className?: string
}) {
  return (
    <div
      className={`bg-static-background-primary absolute left-1/2 z-0 h-full min-h-[66.041cqi] w-[135.694cqi] -translate-x-1/2 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] ${className}`}
      style={{
        // Bo cong 50% theo chiều ngang, nhưng chiều dọc fix cứng 33.021cqi
        borderRadius: '50% 50% 0 0 / 33.021cqi 33.021cqi 0 0',
        ...style,
      }}
    />
  )
}
