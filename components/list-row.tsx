import Link from "next/link"
import type { ReactNode } from "react"

interface ListRowProps {
  href: string
  /** Opens in a new tab with an external-link rel. */
  external?: boolean
  date: string
  title: string
  /** Right-hand column: company, read time, tech. */
  meta?: ReactNode
  /** Hide the meta column below md (for meta that is nice-to-have, like tech lists). */
  metaDesktopOnly?: boolean
}

/** One row of the dated lists (experience, projects, writing).
 *  Desktop: date | title | meta on one line. Phone: title and meta on the first
 *  line with the date beneath, so a long title never gets squeezed into a sliver. */
export default function ListRow({ href, external, date, title, meta, metaDesktopOnly }: ListRowProps) {
  const className =
    "group relative flex flex-col md:flex-row md:items-baseline gap-y-1 py-3 border-b border-white/[0.07]"
  const content = (
    <>
      {/* Hover marker sits in the gutter so row text stays aligned with the section label */}
      <span className="absolute -left-3 top-0 h-full w-[2px] bg-white/0 group-hover:bg-white/30 transition-colors duration-300" />
      <span className="order-2 md:order-1 md:w-40 md:shrink-0 text-xs text-white/40 group-hover:text-white/60 transition-colors duration-300 tabular-nums">
        {date.replace(/\s+-\s+/g, " – ")}
      </span>
      <span className="order-1 md:order-2 flex flex-1 items-baseline justify-between gap-4">
        <span className="text-sm text-white/75 group-hover:text-white transition-colors duration-300">{title}</span>
        {meta && (
          <span
            className={`${metaDesktopOnly ? "hidden md:inline" : ""} shrink-0 text-xs text-white/40 group-hover:text-white/60 transition-colors duration-300 text-right tabular-nums`}
          >
            {meta}
          </span>
        )}
      </span>
    </>
  )
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  )
}
