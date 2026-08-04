import * as React from 'react'
import type { SVGProps } from 'react'
const SvgDotSelectedHolistic = (props: SVGProps<SVGSVGElement>) => (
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
    viewBox="0 0 10 10"
    {...props}
  >
    <circle cx={5} cy={5} r={5} fill="var(--icon-color-1, #31BBAC)" />
  </svg>
)
export default SvgDotSelectedHolistic
