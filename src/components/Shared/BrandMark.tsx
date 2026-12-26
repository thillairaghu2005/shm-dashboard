import type { SVGProps } from 'react'

/**
 * Minimal monochrome brand mark depicting an ultrasonic waveform crossing a structural block.
 * Matches public/favicon.svg.
 */
export function BrandMark({ className = 'w-7 h-7', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect width="32" height="32" rx="7" fill="#1E3A5F" />
      <path
        d="M5 17H9.5L12 10L15.5 22L18.5 13L21 17H27"
        stroke="#FFFFFF"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
