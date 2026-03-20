import { blogCategories } from "@/data/blogData";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function BlogPostPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const allPosts = blogCategories.flatMap((cat) => cat.posts);
  const post = allPosts.find((p) => p.id === id);

  if (!post) return notFound();

  return (
    <article className="bg-white min-h-screen py-16 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Top Nav */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/blogs"
            className="text-sm text-gray-500 hover:text-gray-900 transition"
          >
            ← All Articles
          </Link>

          <span className="text-sm text-gray-400">Blog</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-4">
          {post.title}
        </h1>

        {/* Meta */}
        <p className="text-sm text-gray-500 mb-8">
          February 2026 • 5 min read
        </p>

        {/* Image */}
        <div className="relative w-full h-[260px] md:h-[380px] mb-10 overflow-hidden rounded-2xl">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="prose prose-gray max-w-none text-lg leading-relaxed whitespace-pre-line">
          {post.description}
        </div>

        {/* Divider */}
        <div className="mt-12 border-t pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-gray-400">
            Source: External Article
          </p>

          <a
            href={post.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium text-white bg-gray-900 px-5 py-2 rounded-lg hover:bg-gray-700 transition"
          >
            View Original
          </a>
        </div>
      </div>
    </article>
  );
}
