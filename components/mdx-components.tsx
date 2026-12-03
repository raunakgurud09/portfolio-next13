"use client"

import * as React from "react"
import Image from "next/image"
import { useMDXComponent } from "next-contentlayer2/hooks"
import { Callout } from "@/components/callout"
import { MdxCard } from "@/components/mdx-card"

const components = {
  h1: ({ ...props }: any) => (
    <h1 className="mt-10 mb-4 text-2xl md:text-3xl font-semibold tracking-tight text-white" {...props} />
  ),
  h2: ({ ...props }: any) => (
    <h2 className="mt-10 mb-3 text-xl md:text-2xl font-semibold tracking-tight text-white" {...props} />
  ),
  h3: ({ ...props }: any) => (
    <h3 className="mt-8 mb-2 text-lg font-semibold text-white" {...props} />
  ),
  h4: ({ ...props }: any) => (
    <h4 className="mt-6 mb-2 text-base font-semibold text-white" {...props} />
  ),
  p: ({ ...props }: any) => (
    <p className="mt-5 text-white/70 font-light leading-relaxed" {...props} />
  ),
  a: ({ ...props }: any) => (
    <a className="text-white underline underline-offset-4 hover:text-white/70 transition-colors" {...props} />
  ),
  strong: ({ ...props }: any) => (
    <strong className="font-medium text-white" {...props} />
  ),
  em: ({ ...props }: any) => (
    <em className="italic text-white/60" {...props} />
  ),
  ul: ({ ...props }: any) => (
    <ul className="mt-5 ml-5 space-y-2 list-disc marker:text-white/30" {...props} />
  ),
  ol: ({ ...props }: any) => (
    <ol className="mt-5 ml-5 space-y-2 list-decimal marker:text-white/30" {...props} />
  ),
  li: ({ ...props }: any) => (
    <li className="text-white/70 font-light leading-relaxed" {...props} />
  ),
  blockquote: ({ ...props }: any) => (
    <blockquote className="mt-6 border-l-2 border-white/20 pl-5 text-white/50 font-light italic" {...props} />
  ),
  hr: ({ ...props }: any) => (
    <hr className="my-10 border-white/10" {...props} />
  ),
  pre: ({ ...props }: any) => (
    <pre className="mt-6 mb-4 overflow-x-auto rounded-md bg-white/5 border border-white/5 p-4 text-sm leading-relaxed" {...props} />
  ),
  code: ({ className, ...props }: any) => {
    // block code (inside pre) already has styling from pre
    const isInline = !className?.includes("language-")
    return (
      <code
        className={
          isInline
            ? "mx-0.5 rounded bg-white/5 px-1.5 py-0.5 font-mono text-sm text-white/80"
            : "font-mono text-sm text-white/80"
        }
        {...props}
      />
    )
  },
  table: ({ ...props }: any) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm text-white/70 border-collapse" {...props} />
    </div>
  ),
  th: ({ ...props }: any) => (
    <th className="border-b border-white/10 px-4 py-2 text-left text-xs font-mono text-white/30 uppercase tracking-widest" {...props} />
  ),
  td: ({ ...props }: any) => (
    <td className="border-b border-white/5 px-4 py-2 font-light" {...props} />
  ),
  img: ({ alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="mt-6 rounded-md w-full" alt={alt} {...props} />
  ),
  Image,
  Callout,
  Card: MdxCard,
}

export function Mdx({ code }: { code: string }) {
  const Component = useMDXComponent(code)
  return (
    <div className="mdx">
      <Component components={components} />
    </div>
  )
}
