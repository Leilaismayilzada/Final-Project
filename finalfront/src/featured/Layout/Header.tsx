'use client';

import React, { useEffect, useState } from 'react';
import {
  Heart,
  ShoppingCart,
  Menu,
  Search,
  ChevronDown,
  User,
  X,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import CartDrawer from '@/components/CartDrawer';
import SearchDrawer from '@/components/SearchModal';
import { deleteCookie, getCookie } from 'cookies-next';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getWishlistByUserId, HandleLogoutApi } from '@/http/api';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/components/Language';
import { useAuthStore } from '@/store/useAuthStore';
import MobileBottomNav from './MobileBottomNav';

const Header = () => {
  const { items, clearCart } = useCartStore();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const { count, setCount, setItems } = useWishlistStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { t } = useTranslation('common');
  const { isLoggedIn, setLoggedIn } = useAuthStore();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const token = getCookie('token');
      if (!token && isLoggedIn) {
        setLoggedIn(false);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  useEffect(() => {
    const fetchWishlistCount = async () => {
      const userCookie = getCookie('user');
      if (!userCookie) return;
      const user = JSON.parse(userCookie);
      try {
        const wishlist = await getWishlistByUserId(user._id);
        setItems(wishlist?.items || []);
        setCount(wishlist?.items?.length || 0);
      } catch {}
    };
    fetchWishlistCount();
  }, []);

  const { mutate: logout, isPending } = useMutation({
    mutationFn: () => HandleLogoutApi('/api/auth/logout', {}),
    onSuccess: () => {
      deleteCookie('token');
      deleteCookie('user');
      clearCart();
      setLoggedIn(false);
      router.push('/login');
    },
    onError: () => {
      setError('Logout failed. Please try again.');
    },
  });

  const handleCartClick = () => {
    const token = getCookie('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setDrawerOpen(true);
  };

  return (
    <>
      <header className="w-full border-b border-gray-200 bg-white px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-[#4a3f35]" />
            ) : (
              <Menu className="w-6 h-6 text-[#4a3f35]" />
            )}
          </button>
          <Link href="/">
            <Image
              src="https://wpbingo-adena.myshopify.com/cdn/shop/files/logo_450x.png?v=1729503852"
              alt="Logo"
              width={110}
              height={40}
              priority
              className="object-contain"
            />
          </Link>
        </div>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[#4a3f35]">
            {t('home')}
          </Link>
          <Link href="/shop" className="hover:text-[#4a3f35]">
            {t('shop')}
          </Link>
          <Link href="/blogs" className="hover:text-[#4a3f35]">
            {t('blog')}
          </Link>
          <Link href="/about" className="hover:text-[#4a3f35]">
            {t('about')}
          </Link>
          <Link href="/contact" className="hover:text-[#4a3f35]">
            {t('contact')}
          </Link>
        </nav>

        <div className="flex items-center gap-4 text-gray-700 relative">
          <button
            onClick={() => setSearchOpen(true)}
            className="hidden md:block"
          >
            <Search className="w-5 h-5 cursor-pointer" />
          </button>

          <button
            onClick={() => {
              if (!isLoggedIn) {
                router.push('/login');
              } else {
                router.push('/wishlist');
              }
            }}
            className="relative hidden md:block"
            title="Wishlist"
          >
            <Heart className="w-5 h-5 cursor-pointer" />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#4a3f35] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>

          <div
            className="relative cursor-pointer hidden md:block"
            onClick={handleCartClick}
          >
            <ShoppingCart className="w-5 h-5" />
            {isLoggedIn && cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#4a3f35] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>

          <LanguageSwitcher />

          {isLoggedIn ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 hover:text-[#4a3f35]"
              >
                {(() => {
                  const userCookie = getCookie('user');
                  const user =
                    typeof userCookie === 'string'
                      ? JSON.parse(userCookie)
                      : null;
                  const initial = user?.name?.charAt(0)?.toUpperCase() || 'U';
                  return (
                    <div className="w-7 h-7 rounded-full bg-[#4a3f35] text-white flex items-center justify-center text-sm font-semibold">
                      {initial}
                    </div>
                  );
                })()}
                <ChevronDown className="w-4 h-4" />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white border border-gray-200 rounded shadow-md w-44 z-50 text-sm">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/cart"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Carts
                  </Link>
                  <Link
                    href="/orders"
                    className="block px-4 py-2 hover:bg-gray-100"
                  >
                    My Orders
                  </Link>
                  <button
                    onClick={() => logout()}
                    disabled={isPending}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    {isPending ? t('logout') + '...' : t('logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="hover:text-[#4a3f35] flex items-center gap-1"
            >
              <User className="w-5 h-5 cursor-pointer" />
              {t('login')}
            </Link>
          )}
        </div>
      </header>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <SearchDrawer open={searchOpen} onClose={() => setSearchOpen(false)} />

      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-30"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="fixed top-0 left-0 w-3/4 h-full bg-white z-40 md:hidden shadow-lg">
            <div className="p-4">
              <nav>
                <Link
                  href="/"
                  className="block mb-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('home')}
                </Link>
                <Link
                  href="/shop"
                  className="block mb-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('shop')}
                </Link>
                <Link
                  href="/about"
                  className="block mb-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('about')}
                </Link>
                <Link
                  href="/contact"
                  className="block mb-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('contact')}
                </Link>
              </nav>
            </div>
          </div>
        </>
      )}

      <MobileBottomNav />
    </>
  );
};

export default Header;
