import React from 'react';

export default function HeroEllipse({ style, className = '' }: { style?: React.CSSProperties, className?: string }) {
  return (
    <div 
      className={`absolute left-1/2 -translate-x-1/2 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] -z-10 w-[135.694cqi] h-full min-h-[66.041cqi] bg-static-background-primary ${className}`}
      style={{ 
        // Bo cong 50% theo chiều ngang, nhưng chiều dọc fix cứng 33.021cqi
        borderRadius: '50% 50% 0 0 / 33.021cqi 33.021cqi 0 0',
        ...style
      }}
    />
  );
}
