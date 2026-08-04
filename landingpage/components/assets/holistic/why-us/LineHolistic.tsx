import * as React from 'react'
import type { SVGProps } from 'react'
const SvgLineHolistic = (props: SVGProps<SVGSVGElement>) => (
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
    viewBox="0 0 288 1"
    {...props}
  >
    <path stroke="var(--icon-color-1, #F7F9FB)" d="M0 .5h288" />
  </svg>
)
export default SvgLineHolistic
