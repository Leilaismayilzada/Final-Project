"use client";

import {
  Home,
  Inbox,
  Calendar,
  Search,
  Settings,
  ChevronDown,
  ChevronRight,
  Moon,
  Sun,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import clsx from "clsx";

const menuItems = [
  { title: "Home", url: "/admin", icon: Home },
  {
    title: "Products",
    icon: Inbox,
    children: [
      { title: "Colors", url: "/admin/colors", icon: Calendar },
      { title: "Sizes", url: "/admin/sizes", icon: Search },
      { title: "Categories", url: "/admin/categories", icon: Settings },
    ],
  },
  { title: "Basket Products", url: "/admin/basket-products", icon: Settings },
];

export function AppSidebar() {
  const [openProducts, setOpenProducts] = useState(false);
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    // Açıq qalması üçün submenu auto açılır əgər alt route-dadırsa
    if (
      pathname?.startsWith("/admin/colors") ||
      pathname?.startsWith("/admin/sizes") ||
      pathname?.startsWith("/admin/categories") ||
      pathname === "/admin/products"
    ) {
      setOpenProducts(true);
    }
  }, [pathname]);

  return (
    <aside
      className={clsx(
        "w-[270px] min-h-screen fixed left-0 top-0 z-50 text-white shadow-2xl p-5 overflow-y-auto transition-colors duration-300",
        theme === "dark"
          ? "bg-[#2f0c3a]"
          : "bg-gradient-to-b from-[#872b8c] to-[#cf71cf]"
      )}
    >
      <div className="absolute inset-x-0 top-0 h-[180px] bg-[url('/admin-bg.jpg')] bg-cover bg-center rounded-b-3xl shadow-lg" />

      {/* Avatar */}
      <div className="relative z-10 p-6 flex flex-col items-center mt-20">
        <Image
          src="https://wpbingo-adena.myshopify.com/cdn/shop/files/pro-2_540x.jpg?v=1714967262"
          alt="Admin Avatar"
          width={80}
          height={80}
          className="rounded-full border-4 border-white shadow-xl"
        />
        <h2 className="mt-4 text-lg font-bold">Admin Panel</h2>
        <p className="text-sm text-gray-200">admin@example.com</p>
      </div>

      {/* Theme toggle */}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex items-center gap-2 text-sm bg-white/10 hover:bg-white/20 px-3 py-2 rounded-full transition"
        >
          {mounted &&
            (theme === "dark" ? <Sun size={16} /> : <Moon size={16} />)}
          {mounted && (theme === "dark" ? "Light Mode" : "Dark Mode")}
        </button>
      </div>

      {/* Menu */}
      <nav className="mt-6 px-2 space-y-2 relative z-10">
        {menuItems.map((item) => (
          <div key={item.title}>
            {item.children ? (
              <>
                <button
                  onClick={() => {
                    setOpenProducts((prev) => !prev);
                    router.push("/admin/products");
                  }}
                  className={clsx(
                    "flex items-center justify-between w-full px-4 py-3 rounded-lg transition-all",
                    pathname?.startsWith("/admin/colors") ||
                      pathname?.startsWith("/admin/sizes") ||
                      pathname?.startsWith("/admin/categories") ||
                      pathname === "/admin/products"
                      ? "bg-white/10"
                      : "hover:bg-white/10"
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
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="ml-6 mt-2 overflow-hidden space-y-1"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.title}
                          href={child.url}
                          className={clsx(
                            "block px-4 py-2 rounded-md text-sm transition",
                            pathname === child.url
                              ? "bg-white/20 text-white"
                              : "hover:bg-white/10 text-gray-200"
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
                  "flex items-center gap-3 px-4 py-3 rounded-lg transition-all",
                  pathname === item.url
                    ? "bg-white/20 text-white"
                    : "hover:bg-white/10 text-gray-200"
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
