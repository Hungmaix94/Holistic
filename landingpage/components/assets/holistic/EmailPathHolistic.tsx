import * as React from 'react'
import type { SVGProps } from 'react'
const SvgEmailPathHolistic = (props: SVGProps<SVGSVGElement>) => (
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
    viewBox="0 0 20 16"
    {...props}
  >
    <path
      fill="var(--icon-color-1, #31BBAC)"
      d="M18 0H2C.9 0 .01.9.01 2L0 14c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2m0 14H2V4l8 5 8-5zm-8-7L2 2h16z"
    />
  </svg>
)
export default SvgEmailPathHolistic
