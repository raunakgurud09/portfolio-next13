import { allAuthors, allPosts } from "contentlayer/generated"
import { format, parseISO } from "date-fns"
import { notFound } from "next/navigation"
import { Mdx } from "@/components/mdx-components"
import Link from "next/link"
import Image from "next/image"

interface PostPageProps {
  params: Promise<{ slug: string[] }>
}

async function getPostFromParams(params: PostPageProps["params"]) {
  const slug = (await params)?.slug?.join("/")
  return allPosts.find((post) => post.slugAsParams === slug) ?? null
}

export async function generateStaticParams(): Promise<{ slug: string[] }[]> {
  return allPosts.map((post) => ({
    slug: post?.slugAsParams.split("/"),
  }))
}

export default async function PostLayout({ params }: PostPageProps) {
  const post = await getPostFromParams(params)

  if (!post) notFound()

  return (
    <article className="flex flex-col space-y-8">

      {/* Back link */}
      <Link
        href="/blog"
        className="text-xs text-white/30 hover:text-white/70 transition-colors duration-200 font-mono tracking-wider"
      >
        ← Writing
      </Link>

      {/* Meta */}
      <div className="flex flex-col space-y-4">
        <p className="text-[10px] font-mono text-white/40 tracking-widest">
          {format(parseISO(post.date), "MMMM d, yyyy")}
          <span className="mx-2">·</span>
          {Math.floor(post.readingTime)} min read
        </p>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight text-white leading-[1.1]">
          {post.title}
        </h1>
        {post.description && (
          <p className="text-white/50 font-light text-base md:text-lg leading-relaxed max-w-xl">
            {post.description}
          </p>
        )}
      </div>

      {/* Cover image */}
      {post.image && (
        <div className="w-full overflow-hidden rounded-md border border-white/5">
          <Image
            src={post.image}
            alt={post.title}
            width={768}
            height={400}
            className="w-full object-cover"
          />
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-white/5" />

      {/* Content */}
      <Mdx code={post.body.code} />

    </article>
  )
}
