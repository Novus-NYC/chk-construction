import type { Service } from "@/lib/content"

type ServiceDrawingProps = {
  service: Service["id"]
  className?: string
}

// Shared drawing palette, matching the hero elevation.
const line = "#C9CDD2"
const faint = "#6B727B"
const amber = "#FBB41A"
const ink = "#2A2F36"

// The CHK roofline in the top-right corner of every drawing.
function RoofMark({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-roof`} x1="0" x2="1">
          <stop offset="0" stopColor="#F28A22" />
          <stop offset="1" stopColor={amber} />
        </linearGradient>
      </defs>
      <path d="M262 80L310 22L358 80H344L310 38L276 80Z" fill={`url(#${id}-roof)`} />
    </>
  )
}

// Half the wall repointed (brick, lit windows), half still in outline, with a
// suspended scaffold working down the unfinished side.
function Facade() {
  const windows = [135, 200, 265]
  return (
    <>
      <defs>
        <pattern id="facade-brick" width="26" height="13" patternUnits="userSpaceOnUse">
          <rect width="26" height="13" fill="#4A525C" />
          <path d="M0 12.5H26M13 0V6.5M0 6.5H26M0 6.5V13M26 6.5V13" stroke="#3A414A" strokeWidth="1.2" fill="none" />
        </pattern>
      </defs>
      <rect x="60" y="110" width="140" height="230" fill="url(#facade-brick)" />
      <rect x="60" y="110" width="280" height="230" fill="none" stroke={line} strokeWidth="2" />
      <rect x="50" y="96" width="300" height="14" fill="none" stroke={line} strokeWidth="2" />
      {windows.map((y) => (
        <g key={y}>
          <rect x="82" y={y} width="40" height="44" fill={amber} />
          <rect x="140" y={y} width="40" height="44" fill={amber} />
          <path d={`M102 ${y}V${y + 44}M160 ${y}V${y + 44}M82 ${y + 22}H122M140 ${y + 22}H180`} stroke={ink} strokeWidth="2.5" />
          <rect x="220" y={y} width="40" height="44" fill="none" stroke={line} strokeWidth="1.5" />
          <rect x="278" y={y} width="40" height="44" fill="none" stroke={line} strokeWidth="1.5" />
        </g>
      ))}
      <path d="M200 96V344" stroke="#fff" strokeDasharray="6 5" opacity=".6" />
      {/* Suspended scaffold */}
      <path d="M230 96V232M320 96V232" stroke="#8A929C" strokeWidth="2" />
      <path d="M216 218H334M216 218V244M334 218V244" stroke={amber} strokeWidth="2" fill="none" />
      <rect x="216" y="232" width="118" height="12" fill="none" stroke={amber} strokeWidth="2.5" />
      <path d="M24 340H376" stroke="#fff" strokeWidth="2" />
      <RoofMark id="facade" />
    </>
  )
}

// A flat roof behind its parapet, half recoated with a roller, under rain.
function Roofing() {
  return (
    <>
      <defs>
        <linearGradient id="roofing-coat" x1="0" x2="1">
          <stop offset="0" stopColor="#F28A22" />
          <stop offset="1" stopColor={amber} />
        </linearGradient>
      </defs>
      {/* Rain */}
      <path
        d="M70 40L60 64M110 52L100 76M150 36L140 60M190 56L180 80M90 96L80 120M130 104L120 128M170 92L160 116M226 100L216 124"
        stroke="#8A929C"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Building and parapet */}
      <path d="M60 360V170H340V360" fill="none" stroke={line} strokeWidth="2" />
      <path d="M60 190H340" stroke={line} strokeWidth="1.5" />
      {/* New coating, then the bare roof still to do */}
      <rect x="62" y="180" width="160" height="10" fill="url(#roofing-coat)" />
      <path d="M232 186H338" stroke={faint} strokeWidth="2" strokeDasharray="5 5" />
      {/* Roller */}
      <rect x="214" y="172" width="26" height="14" rx="3" fill={amber} />
      <path d="M227 172L268 112" stroke={line} strokeWidth="3" strokeLinecap="round" />
      {/* Scupper and drip */}
      <path d="M340 206H356V216H340M352 222V232M352 240V248" stroke={line} strokeWidth="2" fill="none" />
      {/* Windows */}
      {[226, 290].map((y) =>
        [90, 165, 240].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="50" height="40" fill="none" stroke={faint} strokeWidth="1.5" />
        )),
      )}
      <path d="M24 360H376" stroke="#fff" strokeWidth="2" />
      <RoofMark id="roofing" />
    </>
  )
}

// A room in one-point perspective: the left half of the floor relaid (amber
// boards), a lit window and a pendant light.
function Interior() {
  const boards = Array.from({ length: 11 }, (_, i) => i)
  return (
    <>
      {/* Back wall, side walls, ceiling edges */}
      <rect x="130" y="120" width="140" height="120" fill="none" stroke={line} strokeWidth="2" />
      <path d="M130 240L30 340M270 240L370 340M130 120L96 86M270 120L304 86M30 340H370" stroke={line} strokeWidth="2" fill="none" />
      {/* Floorboards converging on the back wall */}
      {boards.map((i) => (
        <path
          key={i}
          d={`M${130 + i * 14} 240L${30 + i * 34} 340`}
          stroke={i <= 5 ? amber : faint}
          strokeWidth={i <= 5 ? 2 : 1.5}
        />
      ))}
      <path d="M95 275H200M68 302H200M47 323H200" stroke={amber} strokeWidth="1.2" opacity=".7" />
      {/* Window */}
      <rect x="172" y="142" width="56" height="62" fill={amber} />
      <path d="M200 142V204M172 173H228" stroke={ink} strokeWidth="2.5" />
      {/* Pendant light */}
      <path d="M200 40V80" stroke={line} strokeWidth="1.5" />
      <path d="M186 96L200 80L214 96Z" fill={amber} />
      <RoofMark id="interior" />
    </>
  )
}

// A stoop and a freshly poured sidewalk slab with control joints.
function Concrete() {
  return (
    <>
      <defs>
        <pattern id="concrete-speckle" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="4" r="1" fill={faint} />
          <circle cx="10" cy="10" r="0.8" fill={faint} />
        </pattern>
      </defs>
      <path d="M250 300V96H370V300" fill="none" stroke={faint} strokeWidth="2" />
      <path d="M292 300V196H336V300" fill="none" stroke={faint} strokeWidth="2" />
      <path d="M70 300V268H116V236H162V204H208V172H292V300Z" fill="url(#concrete-speckle)" stroke={line} strokeWidth="2.5" />
      <path d="M100 248L238 118M238 118V172" fill="none" stroke={line} strokeWidth="2" />
      <path d="M24 300H384L364 340H44Z" fill="none" stroke={amber} strokeWidth="2.5" />
      <path d="M120 300L112 340M210 300L206 340M300 300L300 340" stroke={amber} strokeWidth="1.5" />
      <path d="M262 80L310 22L358 80H344L310 38L276 80Z" fill="url(#concrete-roof)" />
      <defs>
        <linearGradient id="concrete-roof" x1="0" x2="1">
          <stop offset="0" stopColor="#F28A22" />
          <stop offset="1" stopColor={amber} />
        </linearGradient>
      </defs>
    </>
  )
}

const drawings: Record<Service["id"], { label: string; Art: () => React.JSX.Element }> = {
  facade: {
    label: "Line drawing of a brick facade, half repointed with lit windows, with a suspended scaffold on the unfinished half",
    Art: Facade,
  },
  roofing: {
    label: "Line drawing of a flat roof behind its parapet, half recoated with a roller, under rain",
    Art: Roofing,
  },
  concrete: {
    label: "Line drawing of concrete stoop steps and a new sidewalk slab",
    Art: Concrete,
  },
  interior: {
    label: "Line drawing of a room with new floorboards laid on one side, a lit window and a pendant light",
    Art: Interior,
  },
}

// Drawn illustration for each service, used on the service cards and the Services page.
// Real job photos live in the Projects gallery, where they act as proof of work.
export default function ServiceDrawing({ service, className = "" }: ServiceDrawingProps) {
  const { label, Art } = drawings[service]
  return (
    <div className={`bg-grid-dark grid place-items-center ${className}`}>
      <svg viewBox="0 0 400 400" role="img" aria-label={label} className="h-auto w-[78%]">
        <Art />
      </svg>
    </div>
  )
}
