import React from 'react';

export default function HeroSectionDesktop() {
  return (
    <div className="relative w-full h-screen bg-slate-200">
      <div className="absolute inset-0 -z-10 w-full h-full">
        {/* TODO: Add Desktop Background Image here when ready */}
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-8">
        {/* Desktop specific content */}
      </div>
    </div>
  );
}
