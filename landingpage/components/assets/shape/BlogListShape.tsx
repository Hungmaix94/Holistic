import * as React from 'react'
import type { SVGProps } from 'react'
const SvgBlogListShape = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 1170 530"
    {...props}
  >
    <path
      fill="var(--icon-color-1, black)"
      d="M0 20C0 8.954 8.954 0 20 0h750v388c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20z"
    />
    <path
      fill="var(--icon-color-1, black)"
      d="M500 20c0-11.046 8.954-20 20-20h500c82.84 0 150 67.157 150 150v197c0 11.046-8.95 20-20 20H520c-11.046 0-20-8.954-20-20zM1 20C1 8.954 9.954 0 21 0h329c82.843 0 150 67.157 150 150v360c0 11.046-8.954 20-20 20H21c-11.046 0-20-8.954-20-20z"
    />
  </svg>
)
export default SvgBlogListShape
