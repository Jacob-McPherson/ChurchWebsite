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

  // Flatten all posts from categories
  const allPosts = blogCategories.flatMap((cat) => cat.posts);

  const post = allPosts.find((p) => p.id === id);

  if (!post) {
    return notFound(); // better than returning a div
  }

  return (
  <div className="max-w-4xl mx-auto px-6 py-16">
    <Link
      href="/blog"
      className="text-blue-600 hover:underline mb-6 inline-block"
    >
      ← Back to Blog
    </Link>

  <div className="relative w-full h-80 sm:h-120 rounded-xl mb-8">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>

    <h1 className="text-4xl font-bold mb-4">
      {post.title}
    </h1>

    <p className="text-gray-500 mb-8">
      February 2026
    </p>

    <div className="space-y-6 text-lg leading-relaxed whitespace-pre-line">
      {post.description}
    </div>

    <div className="mt-10 border-t pt-6">
      <a
        href={post.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 font-medium hover:underline"
      >
        Read Original Article →
      </a>
    </div>
  </div>
);
}