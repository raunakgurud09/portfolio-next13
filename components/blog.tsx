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
    <section className="flex flex-col space-y-3 px-4">
      <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">Writing</h3>
      <div className="flex flex-col">
        {posts.map((post: Post) => (
          <Link
            key={post._id}
            href={`/blog/${post.slugAsParams}`}
            className="group flex items-baseline justify-between py-3 border-b border-white/5 hover:border-white/20 transition-colors"
          >
            <span className="text-xs text-white/30 w-44 shrink-0">
              {format(parseISO(post.date), "MMM yyyy")}
            </span>
            <span className="text-sm text-white/80 group-hover:text-white transition-colors flex-1">
              {post.title}
            </span>
            <span className="text-xs text-white/30 group-hover:text-white/60 transition-colors text-right tabular-nums">
              {Math.floor(post.readingTime)} min
            </span>
          </Link>
        ))}
      </div>
      <p className="text-xs text-white/30 pt-1">
        <UnderlineLink href="/blog">View all writing →</UnderlineLink>
      </p>
    </section>
  )
}
