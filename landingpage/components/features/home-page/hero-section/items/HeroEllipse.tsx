import React from 'react';

export default function HeroEllipse() {
  return (
    <div 
      className="absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_-10px_30px_rgba(0,0,0,0.06)] -z-10"
      style={{ 
        width: '135.694vw', // 1954 / 1440 * 100
        height: '100%', 
        minHeight: '66.041vw', // 951 / 1440 * 100
        // Bo cong 50% theo chiều ngang, nhưng chiều dọc fix cứng 33.021vw
        borderRadius: '50% 50% 0 0 / 33.021vw 33.021vw 0 0',
        background: 'var(--color-static-background-primary, #FFF)'
      }}
    />
  );
}
