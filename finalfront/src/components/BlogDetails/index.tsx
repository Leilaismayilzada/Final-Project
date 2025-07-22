"use client";

import { useBreadcrumbStore } from "@/store/breadcrumb";
import { useEffect } from "react";
import Breadcrumb from "../Breadcrumbs/Breadcrumbs";
import Image from "next/image";

interface BlogDetailClientProps {
  blog: {
    _id: string;
    title: string;
    postDate: string;
    category: string;
    imageUrl?: string;
    content: string;
    author: string;
  };
}

const BlogDetailClient = ({ blog }: BlogDetailClientProps) => {
  const setItems = useBreadcrumbStore((state) => state.setItems);

  useEffect(() => {
    setItems([
      { label: "Home", href: "/" },
      { label: "Blogs", href: `/blogs` },
      { label: blog.category, href: `/blogs/${blog._id}` },
    ]);
  }, [blog, setItems]);

  return (
    <div className="mx-auto  p-5">
      <div className="mb-5">
        <Breadcrumb />
      </div>

      {blog.imageUrl && (
        <div className="relative w-full h-[800px] md:h-[900px] overflow-hidden mb-8">
          <Image
            src={blog.imageUrl}
            alt={blog.title}
            fill
            className="object-cover object-center"
            priority
          />
        </div>
      )}
      <div className="flex justify-center mb-4">
        <span className="text-lg tracking-widest border border-[#63512d] hover:bg-[#63512d] hover:text-white transition-colors duration-200 px-9  text-black font-light">
          {blog.category}
        </span>
      </div>
      <h1 className="text-4xl md:text-5xl font-light text-center mb-4 mt-3">
        {blog.title}
      </h1>
      <p className="text-center text-gray-500 text-sm mb-10">
        <span className="font-semibold">By {blog.author}</span> on{" "}
        {new Date(blog.postDate).toLocaleDateString("en-US", {
          month: "long",
          day: "2-digit",
          year: "numeric",
        })}
      </p>
      <div className="prose prose-lg max-w-[900px] mx-auto text-gray-500 prose-p:leading-relaxed prose-p:text-gray-700">
        {blog.content}
      </div>
    </div>
  );
};

export default BlogDetailClient;
