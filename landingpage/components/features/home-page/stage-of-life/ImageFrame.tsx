'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { STAGE_OF_LIFE_IMAGES_MOBILE, STAGE_OF_LIFE_IMAGES_DESKTOP } from './constants';

export default function ImageFrame() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % STAGE_OF_LIFE_IMAGES_MOBILE.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  const CurrentMobileImage = STAGE_OF_LIFE_IMAGES_MOBILE[currentIndex];
  const CurrentDesktopImage = STAGE_OF_LIFE_IMAGES_DESKTOP[currentIndex];

  return (
    <>
      {/* Mobile Image */}
      <div className="md:hidden w-full aspect-[63/52] bg-transparent rounded-m rounded-tr-xl flex items-center justify-center overflow-hidden relative">
        <AnimatePresence>
          <motion.div
            key={`mobile-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full absolute inset-0"
          >
            <Image 
              src={CurrentMobileImage} 
              fill 
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain" 
              alt="Stage of Life Mobile" 
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop Image */}
      <div className="hidden md:flex w-full aspect-[450/737] bg-secondary rounded-m rounded-tr-xl overflow-hidden items-center justify-center relative">
        <AnimatePresence>
          <motion.div
            key={`desktop-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="w-full h-full absolute inset-0"
          >
            <Image 
              src={CurrentDesktopImage} 
              fill 
              sizes="(max-width: 1200px) 50vw, 600px"
              className="object-cover object-bottom" 
              alt="Stage of Life Desktop" 
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}
