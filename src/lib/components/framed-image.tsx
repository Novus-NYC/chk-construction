import Image from "next/image"
import type { ReactNode } from "react"

type FrameOptions = {
  // Tailwind aspect class for the photo, e.g. "aspect-[4/3]" or "aspect-square".
  aspect?: string
  // Which way the orange outline is offset.
  frame?: "right" | "left"
  className?: string
}

// Pass either a photo (src, alt, sizes) or your own content as children.
type FramedImageProps = FrameOptions &
  ({ src: string; alt: string; sizes: string; children?: never } | { children: ReactNode; src?: never; alt?: never; sizes?: never })

// A photo (or drawing) with an offset orange outline behind it, like a drafting mark.
export default function FramedImage({
  src,
  alt,
  sizes,
  children,
  aspect = "aspect-[4/3]",
  frame = "right",
  className = "",
}: FramedImageProps) {
  return (
    <div className={`relative ${frame === "right" ? "mb-[18px] mr-[18px]" : "mb-[18px] ml-[18px]"} ${className}`}>
      <div
        aria-hidden="true"
        className={`absolute inset-0 translate-y-[18px] border-2 border-orange ${
          frame === "right" ? "translate-x-[18px]" : "-translate-x-[18px]"
        }`}
      />
      <div className={`relative overflow-hidden ${aspect}`}>
        {src ? <Image src={src} alt={alt ?? ""} fill sizes={sizes} className="object-cover" /> : children}
      </div>
    </div>
  )
}
