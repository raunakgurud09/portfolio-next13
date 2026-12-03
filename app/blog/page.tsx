"use client"

import { compareDesc, format, parseISO } from "date-fns"
import { Post, allPosts } from "contentlayer/generated"
import Link from "next/link"
import ListRow from "@/components/list-row"
import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { LayoutGrid, AlignJustify } from "lucide-react"

export default function BlogPage() {
  const allSortedPosts = useMemo(() =>
    allPosts
      .filter((p) => p.published)
      .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date))),
    []
  )

  const [query, setQuery] = useState("")
  const [view, setView] = useState<"list" | "grid">("list")

  const posts = query.trim()
    ? allSortedPosts.filter((p) =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description?.toLowerCase().includes(query.toLowerCase())
      )
    : allSortedPosts

  return (
    <div className="w-full md:w-[768px] mx-auto px-6 md:px-8 py-16 space-y-8">

      {/* Back */}
      <Link
        href="/"
        className="text-xs text-white/30 hover:text-white/70 transition-colors duration-200 font-mono tracking-wider block"
      >
        ← Home
      </Link>

      {/* Header row */}
      <motion.div
        className="flex items-end justify-between"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight leading-none text-white">Writing</h1>
          <p className="text-[10px] font-mono text-white/40 tracking-widest mt-5">{allSortedPosts.length} posts</p>
        </div>

        {/* View toggle */}
        <div className="flex items-center gap-1 p-1 border border-white/10 rounded-md">
          <button
            onClick={() => setView("list")}
            className={`p-1.5 rounded transition-colors duration-150 ${
              view === "list" ? "text-white bg-white/10" : "text-white/30 hover:text-white/60"
            }`}
            aria-label="List view"
          >
            <AlignJustify size={14} />
          </button>
          <button
            onClick={() => setView("grid")}
            className={`p-1.5 rounded transition-colors duration-150 ${
              view === "grid" ? "text-white bg-white/10" : "text-white/30 hover:text-white/60"
            }`}
            aria-label="Grid view"
          >
            <LayoutGrid size={14} />
          </button>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        <input
          type="search"
          placeholder="Search posts..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full md:w-72 bg-transparent border-b border-white/10 py-2 text-sm text-white/70 placeholder:text-white/25 focus:outline-none focus:border-white/30 transition-colors"
        />
      </motion.div>

      {/* Posts */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.15 }}
      >
        {posts.length === 0 ? (
          <p className="text-white/30 text-sm py-8">No posts match &ldquo;{query}&rdquo;</p>
        ) : view === "list" ? (

          /* ── List view ── */
          <div className="flex flex-col">
            {posts.map((post: Post) => (
              <ListRow
                key={post._id}
                href={`/blog/${post.slugAsParams}`}
                date={format(parseISO(post.date), "MMM yyyy")}
                title={post.title}
                meta={`${Math.floor(post.readingTime)} min`}
              />
            ))}
          </div>

        ) : (

          /* ── Grid view ── */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {posts.map((post: Post) => (
              <Link
                key={post._id}
                href={`/blog/${post.slugAsParams}`}
                className="group flex flex-col justify-between p-5 border border-white/5 rounded-md hover:border-white/20 transition-colors duration-200 min-h-[160px]"
              >
                <div className="flex flex-col space-y-3">
                  <p className="text-[10px] font-mono text-white/40 tracking-widest">
                    {format(parseISO(post.date), "MMM yyyy")}
                    <span className="mx-2">·</span>
                    {Math.floor(post.readingTime)} min
                  </p>
                  <h2 className="text-sm font-medium text-white/80 group-hover:text-white transition-colors duration-200 leading-snug">
                    {post.title}
                  </h2>
                  {post.description && (
                    <p className="text-xs text-white/40 font-light leading-relaxed line-clamp-2">
                      {post.description}
                    </p>
                  )}
                </div>
                <span className="text-xs text-white/20 group-hover:text-white/40 transition-colors duration-200 mt-4">
                  Read →
                </span>
              </Link>
            ))}
          </div>

        )}
      </motion.div>
    </div>
  )
}
