'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ShoppingBag, User, Heart, ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';

const MobileBottomNav = () => {
  const { items } = useCartStore();
  const { count } = useWishlistStore();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const isLoggedIn = !!getCookie('token');
  const router = useRouter();

  const handleProtectedRoute = (route: string) => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }
    router.push(route);
  };

  return (
    <div className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-gray-200 flex justify-around items-center py-2 md:hidden shadow-md">
      <Link
        href="/"
        className="flex flex-col items-center text-xs text-gray-700 hover:text-[#4a3f35]"
      >
        <Home className="w-5 h-5" />
        <span>Home</span>
      </Link>

      <Link
        href="/shop"
        className="flex flex-col items-center text-xs text-gray-700 hover:text-[#4a3f35]"
      >
        <ShoppingBag className="w-5 h-5" />
        <span>Shop</span>
      </Link>

      <button
        onClick={() => handleProtectedRoute('/wishlist')}
        className="relative flex flex-col items-center text-xs text-gray-700 hover:text-[#4a3f35]"
      >
        <Heart className="w-5 h-5" />
        {count > 0 && (
          <span className="absolute top-0 right-0 -mt-1 -mr-2 bg-[#4a3f35] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {count}
          </span>
        )}
        <span>Wishlist</span>
      </button>

      <button
        onClick={() => handleProtectedRoute('/cart')}
        className="relative flex flex-col items-center text-xs text-gray-700 hover:text-[#4a3f35]"
      >
        <ShoppingCart className="w-5 h-5" />
        {cartCount > 0 && (
          <span className="absolute top-0 right-0 -mt-1 -mr-2 bg-[#4a3f35] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
        <span>Cart</span>
      </button>
    </div>
  );
};

export default MobileBottomNav;
