import * as React from 'react'
import type { SVGProps } from 'react'
const SvgHeroBackground = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 1440 1215"
    {...props}
  >
    <path
      fill="url(#HeroBackground_svg__a)"
      d="M0 0h1440v910H0z"
      transform="translate(0 57)"
    />
    <path fill="var(--icon-color-1, white)" d="M0 57h1440v910H0z" />
    <path
      fill="url(#HeroBackground_svg__b)"
      fillOpacity={0.3}
      d="M0 0h1440v910H0z"
      transform="translate(0 57)"
    />
    <path fill="url(#HeroBackground_svg__c)" d="M0 0h1440v1215H0z" />
    <path fill="url(#HeroBackground_svg__d)" d="M585 100h831v592H585z" />
    <defs>
      <pattern
        id="HeroBackground_svg__a"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use
          xlinkHref="#HeroBackground_svg__image0_4275_48121"
          transform="matrix(.00024 0 0 .00039 0 -.028)"
        />
      </pattern>
      <pattern
        id="HeroBackground_svg__b"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use
          xlinkHref="#HeroBackground_svg__e"
          transform="matrix(.00107 0 0 .0017 -.723 0)"
        />
      </pattern>
      <pattern
        id="HeroBackground_svg__d"
        width={1}
        height={1}
        patternContentUnits="objectBoundingBox"
      >
        <use
          xlinkHref="#HeroBackground_svg__image2_4275_48121"
          transform="matrix(.00043 0 0 .0006 0 -.065)"
        />
      </pattern>
      <linearGradient
        id="HeroBackground_svg__c"
        x1={720}
        x2={720}
        y1={0}
        y2={1215}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="var(--icon-color-1, white)" stopOpacity={0} />
        <stop offset={0.548} stopColor="var(--icon-color-4, #31BBAC)" />
      </linearGradient>
      <image
        xlinkHref="/holistic/backgrounds/hero-mark.webp"
        id="HeroBackground_svg__e"
        width={1679}
        height={1144}
        preserveAspectRatio="none"
      />
    </defs>
  </svg>
)
export default SvgHeroBackground
