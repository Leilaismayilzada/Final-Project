"use client";

import React, { useEffect, useState } from "react";
import { useBreadcrumbStore } from "@/store/breadcrumb";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumbs";

const BlogDetails = () => {
  const [blog, setBlog] = useState<any>(null);

  const setItems = useBreadcrumbStore((state) => state.setItems);

  // Simulate fetching blog data
  useEffect(() => {
    // Replace this with actual API call
    const fetchedBlog = {
      title: "Blog Title Example",
      content:
        "This is an example blog content. It can be a few paragraphs long.",
      postDate: "2024-04-20T00:00:00.000Z",
      imageUrl: "https://via.placeholder.com/500",
      description: "This is a detailed description of the blog content.",
      category: "Tech",
    };
    setBlog(fetchedBlog);

    setItems([
      { label: "Home", href: "/" },
      { label: "Blogs", href: "/blog" },
      { label: fetchedBlog.title, href: `/blog/${fetchedBlog.title}` },
    ]);
  }, [setItems]);

  if (!blog) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto m-20">
      <Breadcrumb />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Image */}
        <div className="space-y-4">
          <div className="relative w-full h-[500px] rounded-xl overflow-hidden border">
            <img
              src={blog.imageUrl}
              alt={blog.title}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* Right: Blog Content */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">{blog.title}</h1>

          <div className="text-sm mb-4 text-gray-500">
            <p>{new Date(blog.postDate).toLocaleDateString()}</p>
            <p className="text-gray-700 mt-2">{blog.category}</p>
          </div>

          <p className="text-gray-600 text-sm mb-4">{blog.description}</p>

          <div className="text-gray-600 text-sm mb-4">{blog.content}</div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <button className="flex-1 bg-black text-white py-3 rounded hover:bg-gray-800 transition">
              Read More
            </button>
            <button className="flex-1 border py-3 rounded hover:bg-gray-50 transition">
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
