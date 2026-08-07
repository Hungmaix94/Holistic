import * as React from 'react'
import type { SVGProps } from 'react'
const SvgStaricon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 14 13"
    {...props}
  >
    <path
      fill="var(--icon-color-1, #FACC15)"
      d="M6.482.053a.35.35 0 0 0-.13.144l-1.54 3.119a1.42 1.42 0 0 1-1.065.773l-3.443.504a.353.353 0 0 0-.196.604l2.49 2.424a1.42 1.42 0 0 1 .408 1.253L2.419 12.3a.353.353 0 0 0 .513.373l3.078-1.618a1.42 1.42 0 0 1 1.315 0l3.079 1.618a.353.353 0 0 0 .514-.373l-.588-3.427a1.41 1.41 0 0 1 .407-1.252l2.49-2.425a.354.354 0 0 0-.195-.603L9.588 4.09a1.42 1.42 0 0 1-1.063-.773L6.985.196A.353.353 0 0 0 6.48.054"
    />
  </svg>
)
export default SvgStaricon
