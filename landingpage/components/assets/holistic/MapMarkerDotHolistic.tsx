import * as React from 'react'
import type { SVGProps } from 'react'
const SvgMapMarkerDotHolistic = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    overflow="visible"
    preserveAspectRatio="none"
    style={{
      display: 'block',
    }}
    viewBox="0 0 5.417 5.417"
    {...props}
  >
    <path
      fill="var(--icon-color-1, #31BBAC)"
      d="M2.708 5.417a2.708 2.708 0 1 0 0-5.417 2.708 2.708 0 0 0 0 5.417"
    />
  </svg>
)
export default SvgMapMarkerDotHolistic
