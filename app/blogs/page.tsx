import { blogCategories } from "@/data/blogData";
import BlogRow from "@/app/blogs/BlogRow";

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-12">Blog</h1>

      {blogCategories.map((category) => (
        <BlogRow
          key={category.title}
          title={category.title}
          posts={category.posts}
        />
      ))}
    </div>
  );
}