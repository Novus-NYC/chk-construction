type RoofMarkProps = {
  className?: string
}

// The small CHK roofline chevron used before section labels. Decorative only.
export default function RoofMark({ className = "h-3.5 w-[22px]" }: RoofMarkProps) {
  return (
    <svg viewBox="0 0 22 14" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M0 14L11 0L22 14H17L11 6.5L5 14Z" fill="#F28A22" />
    </svg>
  )
}
