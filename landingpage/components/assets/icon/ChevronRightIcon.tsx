import * as React from 'react'
import type { SVGProps } from 'react'
const SvgChevronRightIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <g clipPath="url(#ChevronRightIcon_svg__a)">
      <path
        fill="var(--icon-color-1, #36383B)"
        d="M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"
      />
    </g>
    <defs>
      <clipPath id="ChevronRightIcon_svg__a">
        <path fill="var(--icon-color-2, white)" d="M0 0h24v24H0z" />
      </clipPath>
    </defs>
  </svg>
)
export default SvgChevronRightIcon
