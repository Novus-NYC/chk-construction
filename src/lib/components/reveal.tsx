"use client"

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"

type RevealProps = {
  children?: ReactNode
  // Milliseconds to wait before this item appears. Stagger items in a row by
  // 60ms each (index * 60) so a row settles in well under half a second.
  delay?: number
  className?: string
}

// Fades and lifts its content into view the first time it scrolls on screen.
// Styles live in globals.css; reduced-motion visitors see content immediately.
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      // Fires once the element is 10% of the screen height inside the viewport,
      // so the fade happens where people can see it (Novus mentor recipe).
      { rootMargin: "0px 0px -10% 0px", threshold: 0 },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      data-reveal={shown ? "shown" : "hidden"}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
      className={className}
    >
      {children}
    </div>
  )
}
