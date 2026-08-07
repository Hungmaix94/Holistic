'use client'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  STAGE_OF_LIFE_IMAGES_MOBILE,
  STAGE_OF_LIFE_IMAGES_DESKTOP,
} from './constants'

export default function ImageFrame() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(
        prevIndex => (prevIndex + 1) % STAGE_OF_LIFE_IMAGES_MOBILE.length
      )
    }, 4000) // Change image every 4 seconds

    return () => clearInterval(interval)
  }, [])

  const CurrentMobileImage = STAGE_OF_LIFE_IMAGES_MOBILE[currentIndex]
  const CurrentDesktopImage = STAGE_OF_LIFE_IMAGES_DESKTOP[currentIndex]

  return (
    <>
      {/* Mobile Image */}
      <div className="rounded-m relative flex aspect-[63/52] w-full items-center justify-center overflow-hidden rounded-tr-xl bg-transparent md:hidden">
        <AnimatePresence>
          <motion.div
            key={`mobile-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={CurrentMobileImage}
              fill
              sizes="100%"
              className="object-contain"
              alt="Stage of Life Mobile"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop Image */}
      <div className="bg-secondary rounded-m relative hidden aspect-450/737 w-full items-center justify-center overflow-hidden rounded-tr-xl md:flex">
        <AnimatePresence>
          <motion.div
            key={`desktop-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 h-full w-full"
          >
            <Image
              src={CurrentDesktopImage}
              fill
              sizes="calc(450/1170 * 100cqw)"
              className="object-cover object-bottom"
              alt="Stage of Life Desktop"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}
