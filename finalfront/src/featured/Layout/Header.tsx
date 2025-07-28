'use client';

import React, { useState } from 'react';
import { User, Heart, ShoppingCart, Menu, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import CartDrawer from '@/components/CartDrawer';
import SearchDrawer from '@/components/SearchModal';
import { getCookie, deleteCookie } from 'cookies-next';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { HandleLogoutApi } from '@/http/api';

const Header = () => {
  const { items } = useCartStore();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const isLoggedIn = !!getCookie('token');

  const { mutate: logout, isPending } = useMutation({
    mutationFn: () => HandleLogoutApi('/api/auth/logout', {}),
    onSuccess: () => {
      deleteCookie('token');
      deleteCookie('user');
      router.push('/login');
    },
    onError: (error: any) => {
      console.error('Logout failed:', error);
      setError('Logout failed. Please try again.');
    },
  });

  return (
    <>
      <header className="w-full border-b border-gray-200 bg-white px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="md:hidden">
            <Menu className="w-6 h-6 text-black" />
          </button>
          <Link href="/">
            <Image
              src="https://wpbingo-adena.myshopify.com/cdn/shop/files/logo_450x.png?v=1729503852"
              alt="Adena Logo"
              width={110}
              height={40}
              priority
              className="object-contain"
            />
          </Link>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/shop" className="hover:text-black">
            Shop
          </Link>
          <Link href="/blogs" className="hover:text-black">
            Blog
          </Link>
          <Link href="/about" className="hover:text-black">
            About
          </Link>
          <Link href="/contact" className="hover:text-black">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-gray-700">
          <button onClick={() => setSearchOpen(true)}>
            <Search className="w-5 h-5 cursor-pointer" />
          </button>

          {isLoggedIn ? (
            <button
              onClick={() => logout()}
              className="hover:text-black flex items-center gap-1"
              disabled={isPending}
            >
              <User className="w-5 h-5" />
              {isPending ? 'Logging out...' : 'Logout'}
            </button>
          ) : (
            <Link
              href="/login"
              className="hover:text-black flex items-center gap-1"
            >
              <User className="w-5 h-5 cursor-pointer" />
              Login
            </Link>
          )}

          <Heart className="w-5 h-5 cursor-pointer" />

          <div
            className="relative cursor-pointer"
            onClick={() => setDrawerOpen(true)}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </header>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
};

export default Header;
