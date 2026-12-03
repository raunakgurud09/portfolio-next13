"use client"

import { motion } from "framer-motion"
import { compareDesc, format, parseISO } from "date-fns"
import { Post, allPosts } from "@/.contentlayer/generated"
import Link from "next/link"
import ListRow from "@/components/list-row"

export default function Blog() {
  const posts = allPosts
    .filter((p) => p.published)
    .sort((a, b) => compareDesc(new Date(a.date), new Date(b.date)))
    .slice(0, 6)

  return (
    <motion.section
      className="flex flex-col space-y-4 px-6 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-60px" }}
    >
      <p className="text-[10px] font-mono text-white/40 tracking-widest">05 / Writing</p>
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
      <Link
        href="/blog"
        className="self-start pt-1 text-xs font-mono tracking-wider text-white/40 hover:text-white transition-colors duration-200"
      >
        All writing →
      </Link>
    </motion.section>
  )
}
