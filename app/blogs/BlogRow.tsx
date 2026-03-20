'use client';

// React hooks for DOM reference, component state, and lifecycle events
import { useRef, useState, useEffect } from "react";

// Next.js components for client-side navigation and optimized images
import Link from "next/link";
import Image from "next/image";


// TypeScript type defining the structure of a blog post
// This ensures every post passed into the component has these fields
type Post = {
  id: string;
  title: string;
  image: string;
  date: string;
};


export default function BlogRow({
  title,
  posts,
}: {
  title: string;
  posts: Post[];
}) {

  // Reference to the horizontal scrolling container
  // Allows us to control scrolling with buttons
  const scrollRef = useRef<HTMLDivElement>(null);

  // Controls visibility of the left scroll arrow
  const [showLeftArrow, setShowLeftArrow] = useState(false);


  // Colors used for the hover background effect on cards
  // The colors repeat using modulo when there are more posts
  const colors = ["#77878b", "#488286", "#305252", "#373e40", "#488286"];


  // Runs whenever the container scrolls
  // Determines if the left arrow should be visible
  const handleScroll = () => {
    const container = scrollRef.current;

    if (!container) return;

    // If user has scrolled away from the start, show the left arrow
    setShowLeftArrow(container.scrollLeft > 0);
  };


  // Scrolls the container left by 300px
  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };


  // Scrolls the container right by 300px
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };


  // Adds a scroll listener to the container when the component loads
  // Also removes the listener when the component unmounts
  useEffect(() => {
    const container = scrollRef.current;

    container?.addEventListener("scroll", handleScroll);

    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);


  return (

    <div className="mb-16">

      {/* Row title (ex: "Latest Posts") */}
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>


      {/* Wrapper needed for positioning the scroll arrows */}
      <div className="relative">

        {/* Horizontal scrolling container */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-4"
        >

          {/* Loop through posts and render a card for each one */}
          {posts.map((post, index) => {

            // Pick a hover color based on index
            const hoverColor = colors[index % colors.length];

            return (

              <Link
                key={post.id}
                href={`/blogs/${post.id}`}
                className="group relative min-w-50 sm:min-w-62.5 h-75 rounded-xl shadow bg-white transition-all duration-300 hover:shadow-xl flex flex-col overflow-hidden"
              >

                {/* Colored hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: hoverColor }}
                />


                {/* Content container */}
                <div className="relative z-10 flex flex-col h-full">


                  {/* Blog title */}
                  <div className="p-4">
                    <h3 className="font-semibold text-sm sm:text-base transition-colors duration-300 group-hover:text-white">
                      {post.title}
                    </h3>
                  </div>


                  {/* Spacer pushes date + image toward bottom */}
                  <div className="grow" />


                  {/* Post date */}
                  <div className="px-4 mb-2">
                    <p className="text-xs text-gray-500 transition-colors duration-300 group-hover:text-white">
                      {post.date}
                    </p>
                  </div>


                  {/* Blog preview image */}
                  <div className="relative w-full h-50 mb-1.5 px-3">

                    <div className="relative w-full h-full overflow-hidden rounded-lg">

                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />

                    </div>

                  </div>

                </div>

              </Link>
            );
          })}

        </div>


        {/* Left arrow (only appears if user has scrolled right) */}
        {showLeftArrow && (
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray shadow p-2 rounded-full hover:bg-gray-400 z-20"
          >
            ←
          </button>
        )}


        {/* Right arrow (always visible) */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray shadow p-2 rounded-full hover:bg-gray-400 z-20"
        >
          →
        </button>

      </div>

    </div>
  );
}