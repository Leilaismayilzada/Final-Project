'use client';

import type { FC } from 'react';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface BlogCardProps {
  _id: string;
  title: string;
  imageUrl: string;
  content: string;
  postDate: string;
  category: string;
}

const BlogCard: FC<BlogCardProps> = ({
  _id,
  title,
  imageUrl,
  content,
  postDate,
  category,
}) => {
  const formattedDate = new Date(postDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link
      href={`/blog/${_id}`}
      className="group block overflow-hidden transition"
    >
      <div className="relative w-full h-[400px]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover w-full h-full"
        />
        <div className="absolute bottom-5 left-5 bg-white text-center text-black text-xl px-10 py-1">
          {category}
        </div>
      </div>

      <div className="mt-5 bg-white">
        <p className="text-sm text-gray-500">{formattedDate}</p>
        <h3 className="text-2xl font-semibold text-gray-900 mt-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{content}</p>

        <div className="mt-4">
          <span className="inline-block py-2 px-4 text-white bg-black hover:bg-[#63512d] transition">
            Read More
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
