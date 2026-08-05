import React from 'react';

const HERO_STATS = [
  [
    { value: '5', label: 'Care Services' },
    { 
      value: '98%', 
      label: (
        <>
          <span className="md:hidden">Client & Family Joy<br />Score</span>
          <span className="hidden md:block">Client & Family<br />Joy Score</span>
        </>
      )
    }
  ],
  [
    { value: '2', label: 'Locations' },
    { value: '100%', label: 'Certified Carers' }
  ]
];

export default function HeroStats() {
  return (
    <div className="z-1 w-full h-fit flex items-center justify-between min-[450px]:grid min-[450px]:grid-cols-2 min-[450px]:justify-items-center md:flex md:flex-row md:justify-between md:items-start">
      {HERO_STATS.map((col, colIndex) => (
        <div key={colIndex} className="flex flex-col w-42.25 gap-base-6xl min-[450px]:w-auto md:contents">
          {col.map((stat, statIndex) => (
            <div key={statIndex} className="w-full h-26 flex flex-col gap-base-l items-center justify-start md:w-fit md:h-auto md:gap-base-s lg:gap-base-m xl:gap-base-l">
              <h2 className="text-heading-h2 md:text-heading-h4 lg:text-heading-h3 xl:text-heading-h2 text-static-content-brand-1">
                {stat.value}
              </h2>
              <p className="text-subheading-sh2 md:text-subheading-sh4 lg:text-subheading-sh3 xl:text-subheading-sh2 text-static-content-secondary text-center">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
