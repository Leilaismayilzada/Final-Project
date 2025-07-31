'use client';

import {
  Inbox,
  Calendar,
  Search,
  Settings,
  ChevronDown,
  ChevronRight,
  Moon,
  Sun,
  FileText,
  Trello,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';

const menuItems = [
  {
    title: 'Products',
    icon: Inbox,
    children: [
      { title: 'Colors', url: '/admin/colors', icon: Calendar },
      { title: 'Sizes', url: '/admin/sizes', icon: Search },
      { title: 'Categories', url: '/admin/categories', icon: Settings },
    ],
  },
  { title: 'Blogs', url: '/admin/blogs', icon: FileText },
  { title: 'Order', url: '/admin/order', icon: FileText },
  { title: 'Brands', url: '/admin/brands', icon: Trello },
];

export function AppSidebar() {
  const [openProducts, setOpenProducts] = useState(false);
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    if (
      pathname?.startsWith('/admin/colors') ||
      pathname?.startsWith('/admin/sizes') ||
      pathname?.startsWith('/admin/categories') ||
      pathname === '/admin/products'
    ) {
      setOpenProducts(true);
    }
  }, [pathname]);

  return (
    <aside
      className={clsx(
        'w-[270px] min-h-screen fixed left-0 top-0 z-50 text-[#4b3b2a] shadow-2xl p-5 overflow-y-auto transition-colors duration-300',
        theme === 'dark' ? 'bg-[#3b2f26]' : 'bg-[#f5f0e6]',
      )}
    >
      <div className="absolute inset-x-0 top-0 h-[180px] bg-[#d2b48c] rounded-b-3xl shadow-lg" />

      <div className="relative z-10 p-6 flex flex-col items-center mt-20">
        <Image
          src="https://wpbingo-adena.myshopify.com/cdn/shop/files/pro-2_540x.jpg?v=1714967262"
          alt="Admin Avatar"
          width={80}
          height={80}
          className="rounded-full border-4 border-white shadow-xl"
        />
        <h2 className="mt-4 text-lg font-bold text-[#4b3b2a]">Admin Panel</h2>
        <p className="text-sm text-[#6b5846]">admin@example.com</p>
      </div>

      <nav className="mt-6 px-2 space-y-2 relative z-10">
        {menuItems.map((item) => (
          <div key={item.title}>
            {item.children ? (
              <>
                <button
                  onClick={() => {
                    setOpenProducts((prev) => !prev);
                    router.push('/admin/products');
                  }}
                  className={clsx(
                    'flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all',
                    pathname?.startsWith('/admin/colors') ||
                      pathname?.startsWith('/admin/sizes') ||
                      pathname?.startsWith('/admin/categories') ||
                      pathname === '/admin/products'
                      ? 'bg-[#8b5e3c] text-white'
                      : 'hover:bg-[#e0c8b0]',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <item.icon className="w-5 h-5" />
                    {item.title}
                  </span>
                  {openProducts ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                <AnimatePresence>
                  {openProducts && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="ml-6 mt-2 overflow-hidden space-y-1"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.title}
                          href={child.url}
                          className={clsx(
                            'block px-4 py-2 rounded-md text-sm transition',
                            pathname === child.url
                              ? 'bg-[#8b5e3c] text-white'
                              : 'hover:bg-[#e8dfd1] text-[#4b3b2a]',
                          )}
                        >
                          <div className="flex items-center gap-2">
                            <child.icon className="w-4 h-4" />
                            {child.title}
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <Link
                href={item.url}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                  pathname === item.url
                    ? 'bg-[#8b5e3c] text-white'
                    : 'hover:bg-[#e8dfd1] text-[#4b3b2a]',
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.title}
              </Link>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
