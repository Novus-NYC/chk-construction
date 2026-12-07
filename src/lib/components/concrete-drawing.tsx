type ConcreteDrawingProps = {
  className?: string
}

// Line drawing of a stoop and a freshly poured sidewalk slab.
// Stands in for concrete work until CHK supplies a real job photo.
export default function ConcreteDrawing({ className = "" }: ConcreteDrawingProps) {
  return (
    <div className={`bg-grid-dark grid place-items-center ${className}`}>
      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Line drawing of concrete stoop steps and a new sidewalk slab"
        className="h-auto w-[78%]"
      >
        <defs>
          <pattern id="concrete-speckle" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="4" r="1" fill="#6B727B" />
            <circle cx="10" cy="10" r="0.8" fill="#6B727B" />
          </pattern>
          <linearGradient id="concrete-roof" x1="0" x2="1">
            <stop offset="0" stopColor="#F28A22" />
            <stop offset="1" stopColor="#FBB41A" />
          </linearGradient>
        </defs>

        {/* Building wall behind the stoop */}
        <path d="M250 300V96H370V300" fill="none" stroke="#6B727B" strokeWidth="2" />
        <path d="M292 300V196H336V300" fill="none" stroke="#6B727B" strokeWidth="2" />

        {/* Stoop steps */}
        <path d="M70 300V268H116V236H162V204H208V172H292V300Z" fill="url(#concrete-speckle)" stroke="#C9CDD2" strokeWidth="2.5" />
        <path d="M100 248L238 118M238 118V172" fill="none" stroke="#C9CDD2" strokeWidth="2" />

        {/* New slab with control joints */}
        <path d="M24 300H384L364 340H44Z" fill="none" stroke="#FBB41A" strokeWidth="2.5" />
        <path d="M120 300L112 340M210 300L206 340M300 300L300 340" stroke="#FBB41A" strokeWidth="1.5" />

        {/* CHK roofline mark */}
        <path d="M262 80L310 22L358 80H344L310 38L276 80Z" fill="url(#concrete-roof)" />
      </svg>
    </div>
  )
}
