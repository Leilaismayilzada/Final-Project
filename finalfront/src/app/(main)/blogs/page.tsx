'use client';

import React, { useEffect, useState } from 'react';
import { getApi } from '@/http/api';
import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import clsx from 'clsx';
import type { BlogCardProps } from '@/components/Blog';
import BlogCard from '@/components/Blog';

const BlogPage = () => {
  const setItems = useBreadcrumbStore((state) => state.setItems);
  const [blogs, setBlogs] = useState<BlogCardProps[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('Jewelry');
  useEffect(() => {
    setItems([
      { label: 'Home', href: '/' },
      { label: 'Blogs', href: '/blog' },
    ]);
  }, [setItems]);

  const fetchCategories = async () => {
    try {
      const allBlogs = await getApi<BlogCardProps[]>('api/blogs');
      const uniqueCategories = Array.from(
        new Set(allBlogs.map((b) => b.category)),
      );
      setCategories(uniqueCategories);
    } catch (err) {
      console.error('Failed', err);
    }
  };
  const fetchBlogs = async () => {
    try {
      const data = await getApi<BlogCardProps[]>('api/blogs', {
        category: selectedCategory || undefined,
      });
      setBlogs(data);
    } catch (err) {
      console.error('Bloglar alınmadı:', err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb />

      <div className="flex gap-6 mt-6 border-b pb-3 text-[18px] font-medium text-gray-600 justify-center overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            className={clsx(
              'whitespace-nowrap border-b-2 pb-1',
              selectedCategory === cat
                ? 'text-[#63512d] border-[#63512d] font-semibold'
                : 'text-gray-500 border-transparent',
            )}
            onClick={() =>
              setSelectedCategory((prev) => (prev === cat ? '' : cat))
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6 mt-10">
        <aside className="col-span-12 md:col-span-3">
          <h2 className="text-3xl font-light mb-4">Categories</h2>
          <ul className="space-y-3">
            {categories.map((cat) => (
              <li
                key={cat}
                onClick={() =>
                  setSelectedCategory((prev) => (prev === cat ? '' : cat))
                }
                className={clsx(
                  'cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block',
                  selectedCategory === cat
                    ? 'text-[#63512d] font-semibold'
                    : 'text-gray-600',
                )}
              >
                {cat}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <h3 className="text-2xl font-semibold mb-3">Tags</h3>
            <div className="space-y-2">
              {['Baber', 'Beauty', 'Ear Care', 'Jewelry', 'Simple'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="cursor-pointer hover:text-[#63512d] hover:border-[#63512d] border-2 border-transparent rounded-md p-2 block text-sm text-gray-600"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>
        </aside>
        <main className="col-span-12 md:col-span-9">
          {blogs.length === 0 ? (
            <p className="text-gray-500">No blogs found in this category.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} {...blog} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default BlogPage;
