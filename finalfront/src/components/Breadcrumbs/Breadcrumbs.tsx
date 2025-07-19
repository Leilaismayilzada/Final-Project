"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import React from "react";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const lastItem = items[items.length - 1];

  return (
    <div className=" py-10">
      <h1 className="text-5xl font-thin text-center text-gray-900 mb-2">
        {lastItem.label}
      </h1>

      <nav
        className="text-center text-lg font-medium text-gray-600 mt-3"
        aria-label="Breadcrumb"
      >
        <ol className="inline-flex items-center justify-center gap-1 sm:gap-2">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={index} className="flex items-center gap-1 sm:gap-2">
                {!isLast && item.href ? (
                  <>
                    <Link
                      href={item.href}
                      className="hover:text-black hover:underline transition"
                    >
                      {item.label}
                    </Link>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </>
                ) : (
                  <span className="text-gray-900">{item.label}</span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;
