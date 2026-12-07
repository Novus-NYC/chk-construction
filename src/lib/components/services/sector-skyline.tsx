import Reveal from "@/lib/components/reveal"
import { sectors, type Sector } from "@/lib/content"

// Line drawings for each building type (from the design reference).
const drawings: Record<Sector["id"], string[]> = {
  house: ["M30 150V86L80 40L130 86V150", "M70 150V114H90V150M44 96H62V112H44ZM98 96H116V112H98Z"],
  commercial: [
    "M22 150V56H138V150",
    "M22 92H138M30 92L36 104H124L130 92M36 112H96V150M108 112H128V150M34 66H62V82H34ZM70 66H98V82H70ZM106 66H130V82H106Z",
  ],
  apartment: [
    "M14 150V30H146V150",
    "M14 38H146M28 48H40V60H28ZM56 48H68V60H56ZM92 48H104V60H92ZM120 48H132V60H120ZM28 74H40V86H28ZM56 74H68V86H56ZM92 74H104V86H92ZM120 74H132V86H120ZM28 100H40V112H28ZM56 100H68V112H56ZM92 100H104V112H92ZM120 100H132V112H120ZM70 150V126H90V150",
  ],
  tower: ["M80 2V18M56 150V30L80 18L104 30V150", "M64 40V140M72 40V140M80 40V140M88 40V140M96 40V140M56 70H104M56 100H104"],
  public: [
    "M18 72L80 36L142 72Z",
    "M22 72H138V80H22ZM34 80V138M54 80V138M74 80V138M86 80V138M106 80V138M126 80V138M18 138H142V144H18ZM12 144H148V150",
  ],
  venue: ["M8 150V96Q80 40 152 96V150", "M8 110H152M28 110V150M52 110V150M108 110V150M132 110V150M66 150V124H94V150M44 84Q80 62 116 84"],
}

// "Who we build for": a skyline of building types standing on one ground line.
// Each building outline turns orange on hover.
export default function SectorSkyline() {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
      {sectors.map((sector, index) => (
        <li key={sector.id} className="group">
          <Reveal delay={index * 70}>
            <div className="border-b-2 border-charcoal px-2 pt-6 sm:pr-4">
              <svg viewBox="0 0 160 150" aria-hidden="true" className="block h-[110px] w-full sm:h-[150px]">
                <g
                  fill="none"
                  strokeWidth="2"
                  className="stroke-charcoal transition-colors duration-300 group-hover:stroke-orange"
                >
                  {drawings[sector.id].map((d) => (
                    <path key={d} d={d} />
                  ))}
                </g>
              </svg>
            </div>
            <div className="pb-8 pr-4 pt-5">
              <h3 className="font-display text-base font-extrabold uppercase leading-snug">{sector.title}</h3>
              <p className="mt-2 text-[15px] leading-normal text-steel-600">{sector.caption}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
