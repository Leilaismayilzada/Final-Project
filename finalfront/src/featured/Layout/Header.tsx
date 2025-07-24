'use client';
import React from 'react';
import { Search, User, Heart, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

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
          </div>
          <div className="group relative cursor-pointer">
            <Link href="/shop" className="hover:text-black">
              Shop
            </Link>
          </div>

          <div className="group relative cursor-pointer">
            <Link href="/blogs" className="hover:text-black">
              Blog
            </Link>{' '}
          </div>

          <div className="group relative cursor-pointer">
            <Link href="/about" className="hover:text-black">
              About
            </Link>{' '}
          </div>

          <div className="group relative cursor-pointer">
            <Link href="/contact" className="hover:text-black">
              Contact
            </Link>{' '}
          </div>
        </nav>

        <div className="flex items-center gap-4 text-gray-700">
          <Search className="w-5 h-5 cursor-pointer" />
          <Link href="/login" className="hover:text-black flex items-center">
            <User className="w-5 h-5 cursor-pointer mr-2" />
          </Link>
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
