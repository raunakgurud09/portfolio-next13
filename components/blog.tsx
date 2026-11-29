"use client"

import { motion } from "framer-motion"
import { compareDesc, format, parseISO } from "date-fns"
import { Post, allPosts } from "@/.contentlayer/generated"
import Link from "next/link"
import UnderlineLink from "./links/UnderlineLink"

export default function Blog() {
  const posts = allPosts
    .filter((p) => p.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))
    .slice(0, 6)

  return (
    <motion.section
      className="flex flex-col space-y-3 px-4"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Writing</h3>
      <div className="flex flex-col">
        {posts.map((post: Post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slugAsParams}`}
            className="group relative flex items-baseline justify-between py-3 border-b border-white/5 transition-colors pl-3"
          >
            <span className="absolute left-0 top-0 h-full w-[2px] bg-white/0 group-hover:bg-white/30 transition-all duration-300" />
            <span className="text-xs text-white/30 w-44 shrink-0 group-hover:text-white/50 transition-colors duration-300">
              {format(parseISO(post.date), "MMM yyyy")}
            </span>
            <span className="text-sm text-white/70 group-hover:text-white transition-colors duration-300 flex-1">
              {post.title}
            </span>
            <span className="text-xs text-white/20 group-hover:text-white/50 transition-colors duration-300 text-right tabular-nums">
              {Math.floor(post.readingTime)} min
            </span>
          </Link>
        ))}
      </div>
      <p className="text-xs text-white/30 pt-1">
        <UnderlineLink href="/blog">View all writing →</UnderlineLink>
      </p>
    </motion.section>
  )
}
