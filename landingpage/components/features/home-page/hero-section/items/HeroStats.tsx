import React from 'react'

const HERO_STATS = [
  [
    { value: '5', label: 'Care Services' },
    {
      value: '98%',
      label: (
        <>
          <span className="md:hidden">
            Client & Family Joy
            <br />
            Score
          </span>
          <span className="hidden md:block">
            Client & Family
            <br />
            Joy Score
          </span>
        </>
      ),
    },
  ],
  [
    { value: '2', label: 'Locations' },
    { value: '100%', label: 'Certified Carers' },
  ],
]

const HERO_STATS_DESKTOP = [
  { value: '5', label: 'Care Services' },
  { value: '100%', label: 'Certified Carers' },
  {
    value: '98%',
    label: (
      <>
        <span className="md:hidden">
          Client & Family Joy
          <br />
          Score
        </span>
        <span className="hidden md:block">
          Client & Family
          <br />
          Joy Score
        </span>
      </>
    ),
  },
  { value: '2', label: 'Locations' },
]

export default function HeroStats() {
  return (
    <>
      {/* Mobile & Tablet Layout */}
      <div className="z-1 flex h-fit w-full items-center justify-between min-[450px]:grid min-[450px]:grid-cols-2 min-[450px]:justify-items-center md:hidden">
        {HERO_STATS.map((col, colIndex) => (
          <div
            key={colIndex}
            className="gap-base-6xl flex w-42.25 flex-col min-[450px]:w-auto"
          >
            {col.map((stat, statIndex) => (
              <div
                key={statIndex}
                className="gap-base-l flex h-26 w-full flex-col items-center justify-start"
              >
                <h2 className="text-heading-h2 text-static-content-brand-1">
                  {stat.value}
                </h2>
                <p className="text-subheading-sh2 text-static-content-secondary text-center">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Desktop Layout */}
      <div className="z-1 hidden w-full md:flex md:flex-row md:items-start md:justify-between">
        {HERO_STATS_DESKTOP.map((stat, statIndex) => (
          <div
            key={statIndex}
            className="md:gap-base-s lg:gap-base-m xl:gap-base-l flex w-fit flex-col items-center justify-start"
          >
            <h2 className="md:text-heading-h4 lg:text-heading-h3 xl:text-heading-h2 text-static-content-brand-1">
              {stat.value}
            </h2>
            <p className="md:text-subheading-sh4 lg:text-subheading-sh3 xl:text-subheading-sh2 text-static-content-secondary md:leading-[130%] lg:leading-[130%] xl:leading-[130%] text-center">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </>
  )
}
