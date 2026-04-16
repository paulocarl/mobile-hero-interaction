import type { SVGProps } from 'react'

type Props = SVGProps<SVGSVGElement>

export function IconBars({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden {...p}>
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

/** FA-style outline chevron for selects */
export function IconChevronDown({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

export function IconChevronRight({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  )
}

export function IconArrowRight({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function IconStarSolid({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="currentColor" aria-hidden {...p}>
      <path d="M8 1.2l1.94 3.93 4.34.63-3.14 3.06.74 4.32L8 11.77l-3.88 2.04.74-4.32-3.14-3.06 4.34-.63L8 1.2z" />
    </svg>
  )
}

export function IconCalendar({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
      <path d="M5 2v2.5M11 2v2.5M2.5 7h11" />
    </svg>
  )
}

/** Direction / distance (FA “location-arrow” stand-in) */
export function IconLocationArrow({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.35} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d="M4 16L16 4M16 4h-5M16 4v5" />
    </svg>
  )
}

/** Group / cohort for in-person cards */
export function IconUserGroup({ className, ...p }: Props) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden {...p}>
      <circle cx="6.5" cy="6" r="2.4" />
      <circle cx="13.5" cy="6" r="2.4" />
      <path d="M2 17.2c0-2.4 2-4.4 4.4-4.4h.2c2.4 0 4.4 2 4.4 4.4V18H2v-.8zm8.2 0c0-2.1 1.6-3.9 3.7-4.2.2 2.2 2.1 4.1 4.3 4.1h.3v.9h-8.6v-.8z" />
    </svg>
  )
}
