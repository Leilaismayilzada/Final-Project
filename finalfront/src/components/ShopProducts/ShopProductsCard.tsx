'use client';

import type { FC } from 'react';
import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';
import toast from 'react-hot-toast';

import CartDrawer from '@/components/CartDrawer';
import ProductDetailModal from '../ProductModel';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { addToWishlistApi } from '@/http/api';

export interface ProductVariant {
  _id: string;
  color?: { name: string; code: string };
  size?: { name: string };
  stock?: number;
  imageUrl: string;
  hoverImgUrl?: string;
}

export interface ProductsCardsProps {
  id: string;
  name: string;
  imageUrl: string;
  hoverImgUrl?: string;
  description?: string;
  price: number | string;
  discountPrice?: number | string;
  variants?: ProductVariant[];
}

const ShopProductsCard: FC<ProductsCardsProps> = ({
  id,
  name,
  imageUrl,
  hoverImgUrl,
  price,
  discountPrice,
  variants = [],
}) => {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [openQuickView, setOpenQuickView] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);

  const { addItem } = useCartStore();
  const { isLoggedIn } = useAuthStore();
  const router = useRouter();

  const variant = activeIdx > -1 ? variants[activeIdx] : null;

  const { mainSrc, hoverSrc } = useMemo(() => {
    if (variant) {
      return {
        mainSrc: variant.imageUrl ?? imageUrl,
        hoverSrc: variant.hoverImgUrl ?? hoverImgUrl,
      };
    }
    return { mainSrc: imageUrl, hoverSrc: hoverImgUrl };
  }, [variant, imageUrl, hoverImgUrl]);

  const numPrice = Number(price);
  const numDiscountPrice = Number(discountPrice ?? price);
  const discountPercent =
    numPrice > numDiscountPrice
      ? Math.round(((numPrice - numDiscountPrice) / numPrice) * 100)
      : 0;

  const handleAddToCart = async () => {
    if (!variant) return;

    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    const userCookie = getCookie('user');
    const userId = userCookie ? JSON.parse(userCookie as string)?.id : null;

    if (!userId) {
      toast.error('İstifadəçi tapılmadı');
      return;
    }

    try {
      await fetch('http://localhost:3000/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          productId: id,
          variantId: variant._id,
          quantity: 1,
        }),
      });

      addItem({
        name,
        imageUrl: variant.imageUrl,
        price: Number(discountPrice ?? price),
        quantity: 1,
        color: variant.color?.name,
        size: variant.size?.name,
        stock: variant.stock ?? 0,
        productId: id,
        variantId: variant._id,
      });

      setDrawerOpen(true);
    } catch (err) {
      toast.error('Səbətə əlavə olunmadı');
    }
  };

  const handleAddToWishlist = async () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    const userCookie = getCookie('user');
    const token = getCookie('token');
    const userId = userCookie ? JSON.parse(userCookie as string)?.id : null;

    if (!userId || !token) {
      toast.error('Token və ya istifadəçi yoxdur');
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId,
          productId: id,
          variantId: variant?._id,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message);
      }

      setIsInWishlist(true);
      toast.success('Wishlist-ə əlavə olundu');
    } catch (err: any) {
      toast.error(err?.message || 'Wishlist xətası');
    }
  };

  return (
    <>
      <ProductDetailModal
        open={openQuickView}
        onClose={() => setOpenQuickView(false)}
        productId={id}
        onAddedToCart={() => {
          setDrawerOpen(true);
          setOpenQuickView(false);
        }}
      />
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="flex flex-col group">
        <Link href={`/product/${id}`}>
          <div className="relative h-[300px] w-full overflow-hidden cursor-pointer">
            <Image
              src={mainSrc}
              alt={name}
              fill
              className="object-cover transition-all duration-500 group-hover:opacity-0 group-hover:scale-105"
            />
            {hoverSrc && (
              <Image
                src={hoverSrc}
                alt={`${name} hover`}
                fill
                className="object-cover absolute top-0 left-0 opacity-0 scale-95 transition-all duration-500 group-hover:opacity-100 group-hover:scale-100"
              />
            )}
            {discountPercent > 0 && (
              <span className="absolute top-2 left-2 z-10 bg-[#e87e3c] text-white text-xs font-semibold px-2 py-1 rounded-sm">
                -{discountPercent}%
              </span>
            )}
            <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
              <button
                title="Add to Cart"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAddToCart();
                }}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <ShoppingBag size={18} />
              </button>
              <button
                title="Add to Wishlist"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleAddToWishlist();
                }}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <Heart size={18} fill={isInWishlist ? '#e87e3c' : 'none'} />
              </button>
              <button
                title="Quick View"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenQuickView(true);
                }}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <Search size={18} />
              </button>
            </div>
          </div>
        </Link>

        <div className="pt-4">
          <Link href={`/product/${id}`}>
            <h3 className="text-base font-medium text-gray-900 cursor-pointer hover:underline">
              {name}
            </h3>
          </Link>
          <div className="mt-1 text-sm">
            {numDiscountPrice < numPrice ? (
              <>
                <span className="line-through text-[#e87e3c] mr-2">
                  ${numPrice.toFixed(2)}
                </span>
                <span className="text-gray-900 font-semibold">
                  ${numDiscountPrice.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-gray-900 font-semibold">
                ${numPrice.toFixed(2)}
              </span>
            )}
          </div>

          {variants.length > 0 && (
            <div className="mt-3 flex gap-3">
              {variants.map((v, idx) => {
                const isActive = idx === activeIdx;
                const bg = /^#([0-9a-f]{3}){1,2}$/i.test(v.color?.code ?? '')
                  ? v.color!.code
                  : '#ccc';
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-6 h-6 rounded-full border-2 transition ${
                      isActive ? 'border-yellow-500 shadow-md' : 'border-black'
                    }`}
                    style={{ backgroundColor: bg }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ShopProductsCard;
