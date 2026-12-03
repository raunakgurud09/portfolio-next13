import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import VoyagerViewer from "@/components/voyager/voyager-viewer"
import { asOf, sections, sources } from "@/data/voyager"

export const metadata: Metadata = {
  title: "Voyager 1",
  description: "The farthest thing humans have ever sent anywhere: where it is, what it carries, and what happens next.",
}

const LABEL = "text-[10px] font-mono text-white/20 tracking-widest"

export default function VoyagerPage() {
  return (
    <div className="w-full md:w-[768px] mx-auto px-6 md:px-8 py-16 pb-32">
      <Link
        href="/"
        className="text-xs text-white/30 hover:text-white/70 transition-colors duration-200 font-mono tracking-wider block"
      >
        ← Home
      </Link>

      <header className="mt-10">
        <p className={LABEL}>Voyager 1</p>
        <h1 className="mt-5 text-5xl md:text-7xl font-light tracking-tight leading-none">
          <span className="text-white">One light-day</span>
          <br />
          <span className="text-white/35">from home</span>
        </h1>
        <p className="mt-6 text-sm text-white/40 font-light leading-relaxed max-w-md">
          The farthest thing humans have ever sent anywhere. Launched in 1977, still transmitting.
        </p>
      </header>

      <div className="mt-2 md:-mt-6">
        <VoyagerViewer mode="page" className="w-full h-[320px] md:h-[480px]" />
      </div>

      <div className="mt-20 flex flex-col space-y-20">
        {sections.map((section) => (
          <section key={section.number} className="flex flex-col">
            <p className={LABEL}>
              {section.number} / {section.title}
            </p>
            <p className="mt-5 text-4xl md:text-5xl font-light tracking-tight text-white">{section.figure.value}</p>
            <p className="mt-2 text-xs font-mono text-white/30 tracking-wider">{section.figure.label}</p>
            <div className="mt-6 flex flex-col space-y-4 max-w-xl">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-white/70 font-light leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.image && (
              <figure className="mt-8 max-w-md">
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  width={section.image.width}
                  height={section.image.height}
                  sizes="(min-width: 768px) 448px, 100vw"
                  className="w-full h-auto rounded-md border border-white/5"
                />
                <figcaption className={`${LABEL} mt-2`}>Image: NASA/JPL-Caltech</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      <footer className="mt-20 pt-8 border-t border-white/5">
        <p className={LABEL}>Figures as of {asOf}.</p>
        <p className={`${LABEL} mt-6`}>Sources</p>
        <ul className="mt-3 flex flex-col space-y-1.5">
          {sources.map((source) => (
            <li key={source.id}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-white/30 hover:text-white/70 transition-colors duration-200"
              >
                NASA — {source.title} ↗
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  )
}
