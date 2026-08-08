import * as React from 'react'
import type { SVGProps } from 'react'
const SvgChevronLeftIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <g clipPath="url(#ChevronLeftIcon_svg__a)">
      <path
        fill="var(--icon-color-1, #36383B)"
        d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z"
      />
    </g>
    <defs>
      <clipPath id="ChevronLeftIcon_svg__a">
        <path fill="var(--icon-color-2, white)" d="M0 0h24v24H0z" />
      </clipPath>
    </defs>
  </svg>
)
export default SvgChevronLeftIcon
