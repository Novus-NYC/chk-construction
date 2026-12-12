type StarsProps = {
  // Out of 5. Partial scores like 4.8 fill the last star partway.
  score: number
  className?: string
}

const star = "M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z"

function Row({ fill }: { fill: string }) {
  return (
    <span className="flex gap-[0.15em]">
      {Array.from({ length: 5 }, (_, index) => (
        <svg key={index} viewBox="0 0 20 20" className="h-[1em] w-[1em] shrink-0">
          <path d={star} fill={fill} />
        </svg>
      ))}
    </span>
  )
}

// Five stars, amber over steel. Screen readers hear "5.0 out of 5 stars".
export default function Stars({ score, className = "" }: StarsProps) {
  return (
    <span className={`relative inline-flex ${className}`}>
      <span className="sr-only">{score.toFixed(1)} out of 5 stars</span>
      <span aria-hidden="true">
        <Row fill="#4A5058" />
      </span>
      <span aria-hidden="true" className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(score / 5) * 100}%` }}>
        <Row fill="#FBB41A" />
      </span>
    </span>
  )
}
