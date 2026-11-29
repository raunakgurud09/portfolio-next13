import { allAuthors, allPosts } from "contentlayer/generated"
import { format, parseISO } from "date-fns"
import { notFound } from "next/navigation"
import { Mdx } from "@/components/mdx-components"
import Link from "next/link"
import Image from "next/image"

interface PostPageProps {
  params: { slug: string[] }
}

async function getPostFromParams(params: any) {
  const slug = params?.slug?.join("/")
  return allPosts.find((post) => post.slugAsParams === slug) ?? null
}

export async function generateStaticParams(): Promise<PostPageProps["params"][]> {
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
        <p className="text-xs font-mono text-white/30 uppercase tracking-widest">
          {format(parseISO(post.date), "MMMM d, yyyy")}
          <span className="mx-2">·</span>
          {Math.floor(post.readingTime)} min read
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
          {post.title}
        </h1>
        {post.description && (
          <p className="text-white/50 font-light text-base md:text-lg leading-relaxed">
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
      <div className="prose prose-invert prose-sm md:prose-base max-w-none
        prose-headings:text-white prose-headings:font-semibold prose-headings:tracking-tight
        prose-p:text-white/70 prose-p:leading-relaxed prose-p:font-light
        prose-a:text-white prose-a:underline prose-a:underline-offset-2
        prose-code:text-white/80 prose-code:bg-white/5 prose-code:px-1 prose-code:py-0.5 prose-code:rounded
        prose-pre:bg-white/5 prose-pre:border prose-pre:border-white/5
        prose-strong:text-white prose-strong:font-medium
        prose-li:text-white/70 prose-li:font-light
        prose-hr:border-white/10
        prose-blockquote:border-l-white/20 prose-blockquote:text-white/50"
      >
        <Mdx code={post.body.code} />
      </div>

    </article>
  )
}
