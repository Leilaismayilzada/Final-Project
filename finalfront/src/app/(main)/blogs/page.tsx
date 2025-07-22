"use client";

import React, { useEffect, useState } from "react";
import { getApi } from "@/http/api";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumbs";
import { useBreadcrumbStore } from "@/store/breadcrumb";
import clsx from "clsx";
import BlogCard, { BlogCardProps } from "@/components/Blog";

const BlogPage = () => {
  const setItems = useBreadcrumbStore((state) => state.setItems);
  const [blogs, setBlogs] = useState<BlogCardProps[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Jewelry");

  useEffect(() => {
    setItems([
      { label: "Home", href: "/" },
      { label: "Blogs", href: "/blog" },
    ]);
  }, [setItems]);

  const fetchCategories = async () => {
    try {
      const allBlogs = await getApi<BlogCardProps[]>("/blogs");
      const allCats = Array.from(new Set(allBlogs.map((b) => b.category)));
      setCategories(allCats);
    } catch (err) {
      console.error("Kateqoriyalar alınmadı", err);
    }
  };

  const fetchBlogs = async (category: string) => {
    try {
      const params = category ? { category } : {};
      const data = await getApi<BlogCardProps[]>("/blogs", params);
      setBlogs(data);
    } catch (error) {
      console.error("Blogları almaqda xəta baş verdi", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBlogs(selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb />
      <div className="flex gap-6 mt-6 border-gray-600 p-3 text-[20px] font-medium text-gray-600 justify-center overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            className={clsx(
              "hover:text-[#63512d] whitespace-nowrap border-b",
              selectedCategory === cat
                ? "text-[#63512d] font-semibold border-[#63512d]"
                : "text-gray-600 border-transparent"
            )}
            onClick={() =>
              setSelectedCategory((prev) => (prev === cat ? "" : cat))
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6 mt-8">
        <aside className="col-span-12 md:col-span-3">
          <h2 className="text-4xl font-extralight mb-4">Categories</h2>
          <ul className="space-y-3 text-m">
            {categories.map((cat) => (
              <li
                key={cat}
                className={clsx(
                  "cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block", // `block` istifadə edirik
                  selectedCategory === cat
                    ? "text-[#63512d] font-semibold"
                    : "text-gray-600"
                )}
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat ? "" : cat))
                }
              >
                {cat}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <h3 className="text-4xl font-medium mb-2">Tags</h3>
            <div className="space-y-2">
              <span className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block">
                Baber
              </span>
              <span className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block">
                Beauty
              </span>
              <span className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block">
                Ear Care
              </span>
              <span className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block">
                Jewelry
              </span>
              <span className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block">
                Simple
              </span>
            </div>
          </div>
        </aside>

        <main className="col-span-12 md:col-span-9">
          {blogs.length === 0 ? (
            <p>No blogs found in this category.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} {...blog} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BlogPage;
