"use client";
import React from "react";
import { Search, User, Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <div>
      <header className="flex justify-between items-center py-4 px-6 border-b border-gray-200 bg-white">
        <div className="text-2xl font-serif font-semibold">
          <Link href="/">
            <img
              src="https://wpbingo-adena.myshopify.com/cdn/shop/files/logo_450x.png?v=1729503852"
              alt="Adena Logo"
              className="w-[120px] h-auto object-contain"
            />
          </Link>
        </div>
        <nav className="hidden md:flex gap-6 text-md font-medium">
          <div className="group relative cursor-pointer">
            <span className="hover:text-black">Home</span>
            <div className="absolute left-0 top-full w-40 bg-white shadow hidden group-hover:block z-10">
              <div className="p-2 text-xs text-gray-500">Home 1</div>
              <div className="p-2 text-xs text-gray-500">Home 2</div>
              <div className="p-2 text-xs text-gray-500">Home 3</div>
              <div className="p-2 text-xs text-gray-500">Home 4</div>
              <div className="p-2 text-xs text-gray-500">Home 5</div>
              <div className="p-2 text-xs text-gray-500">Home 6</div>
              <div className="p-2 text-xs text-gray-500">Home 7</div>
              <div className="p-2 text-xs text-gray-500">Home 8</div>
            </div>
          </div>
          <div className="group relative cursor-pointer">
            <Link href="/shop" className="hover:text-black">
              Shop
            </Link>
            <div className="absolute left-0 top-full w-screen bg-white shadow-xl hidden group-hover:flex justify-between px-16 py-10 z-50">
              <div>
                <h4 className="text-base font-semibold mb-4">Layout</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>Standard</li>
                  <li>Standard With Banner</li>
                  <li>Categories Image 1</li>
                  <li>Categories Image 2</li>
                  <li>Fullwidth</li>
                  <li>List view</li>
                  <li className="flex items-center gap-2">
                    Simple{" "}
                    <span className="text-xs bg-red-500 text-white px-1 py-0.5 rounded">
                      Hot
                    </span>
                  </li>
                  <li>Masonry</li>
                  <li>Overlay Header</li>
                  <li>Collection List 1</li>
                  <li>
                    Collection List 2{" "}
                    <span className="text-xs bg-gray-200 px-1 rounded">
                      New
                    </span>
                  </li>
                  <li>Collection Slider</li>
                </ul>
              </div>

              <div>
                <h4 className="text-base font-semibold mb-4">Filter</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>On top</li>
                  <li>Dropdown</li>
                  <li>Side out</li>
                  <li>Drawer</li>
                  <li className="flex items-center gap-2">
                    Sidebar Style 1{" "}
                    <span className="text-xs bg-red-500 text-white px-1 py-0.5 rounded">
                      Hot
                    </span>
                  </li>
                  <li>Sidebar Style 2</li>
                  <li>Sidebar Style 3</li>
                  <li className="flex items-center gap-2">
                    Sidebar Style 4{" "}
                    <span className="text-xs bg-red-500 text-white px-1 py-0.5 rounded">
                      Hot
                    </span>
                  </li>
                  <li>Filter Scroll</li>
                </ul>
              </div>

              <div>
                <h4 className="text-base font-semibold mb-4">Loader & Cart</h4>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li>Shop Pagination</li>
                  <li>Shop Load more button</li>
                  <li>Shop Infinite scrolling</li>
                  <li>Cart Dropdown</li>
                  <li>Cart Side out</li>
                  <li>Cart Page</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="group relative cursor-pointer">
            <span className="hover:text-black">Product</span>
            <div className="absolute left-0 top-full w-40 bg-white shadow hidden group-hover:block z-10">
              <div className="p-2 text-xs text-gray-500">Dropdown</div>
            </div>
          </div>

          <div className="group relative cursor-pointer">
            <span className="hover:text-black">Blog</span>
            <div className="absolute left-0 top-full w-40 bg-white shadow hidden group-hover:block z-10">
              <div className="p-2 text-xs text-gray-500">Dropdown</div>
            </div>
          </div>

          <div className="group relative cursor-pointer">
            <span className="hover:text-black">About</span>
            <div className="absolute left-0 top-full w-40 bg-white shadow hidden group-hover:block z-10">
              <div className="p-2 text-xs text-gray-500">Dropdown</div>
            </div>
          </div>

          <div className="group relative cursor-pointer">
            <span className="hover:text-black">Contact</span>
            <div className="absolute left-0 top-full w-40 bg-white shadow hidden group-hover:block z-10">
              <div className="p-2 text-xs text-gray-500">Dropdown</div>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-4 text-gray-700">
          <Search className="w-5 h-5 cursor-pointer" />
          <User className="w-5 h-5 cursor-pointer" />
          <Heart className="w-5 h-5 cursor-pointer" />
          <div className="relative">
            <ShoppingCart className="w-5 h-5 cursor-pointer" />
            <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
