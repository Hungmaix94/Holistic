import * as React from 'react'
import type { SVGProps } from 'react'
const SvgExpandIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 22 22"
    {...props}
  >
    <path
      fill="var(--icon-color-1, #36383B)"
      d="m6.669 7.731 4.13 4.122 4.132-4.122L16.2 9l-5.4 5.4L5.4 9z"
    />
  </svg>
)
export default SvgExpandIcon
