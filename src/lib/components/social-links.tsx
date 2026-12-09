import { site } from "@/lib/site"

type Network = (typeof site.social)[number]["label"]

// Simple single-color brand marks, drawn on a 24×24 grid.
const icons: Record<Network, React.JSX.Element> = {
  Facebook: (
    <path
      d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4A22 22 0 0 0 14.3 4c-2.4 0-4.1 1.5-4.1 4.2v2.6H7.5V14h2.7v8h3.3Z"
      fill="currentColor"
    />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </g>
  ),
}

type SocialLinksProps = {
  // Show the network name beside each icon (icons alone are easy to miss).
  labeled?: boolean
  className?: string
}

// Square icon links to CHK's social profiles (footer and Contact page).
export default function SocialLinks({ labeled = false, className = "" }: SocialLinksProps) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {site.social.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${social.label} (opens in a new tab)`}
            className={`flex h-11 items-center gap-2.5 border border-steel-600 text-steel-100 transition-colors hover:border-amber hover:text-amber ${
              labeled ? "px-3.5 text-[15px]" : "w-11 justify-center"
            }`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
              {icons[social.label]}
            </svg>
            {labeled && <span aria-hidden="true">{social.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  )
}
