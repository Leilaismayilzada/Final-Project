'use client';

import type { FC } from 'react';
import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Heart, Search } from 'lucide-react';
import ProductDetailModal from '../ProductModel';
import { Drawer } from 'vaul';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';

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

  const { items, subtotal, addItem } = useCartStore();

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

    await fetch('http://localhost:3000/api/cart/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: '665f1c9f37d3f93c166b6ef8',
        productId: id,
        variantId: variant._id,
        quantity: 1,
      }),
    });

    const priceNum = Number(discountPrice ?? price);
    addItem({
      name,
      imageUrl: variant.imageUrl,
      price: priceNum,
      quantity: 1,
    });

    setDrawerOpen(true);
  };

  return (
    <>
      <ProductDetailModal
        open={openQuickView}
        onClose={() => setOpenQuickView(false)}
        productId={id}
      />

      <Drawer.Root
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        direction="right"
      >
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 bg-black/40 z-40" />
          <Drawer.Content className="fixed right-0 top-0 h-full w-[400px] bg-white shadow-2xl z-50 flex flex-col">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-lg font-semibold">Cart</h2>
              <Button variant="ghost" onClick={() => setDrawerOpen(false)}>
                <X />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <p className="text-gray-500 text-center mt-10">Cart is empty</p>
              ) : (
                <div className="space-y-6">
                  {items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="relative w-16 h-16 shrink-0">
                        <Image
                          src={item.imageUrl}
                          alt={item.name}
                          fill
                          className="rounded object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          {item.quantity} × ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-6 border-t">
              <div className="flex justify-between items-center mb-4">
                <span className="text-base font-medium">Subtotal</span>
                <span className="text-base font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <Button className="w-full bg-black text-white hover:bg-gray-900">
                Checkout
              </Button>
              <Button variant="outline" className="w-full mt-2">
                View Cart
              </Button>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      {/* Card view */}
      <div className="flex flex-col group">
        <Link href={`/product/${id}`}>
          <div className="relative h-[300px] w-full overflow-hidden cursor-pointer">
            <Image
              src={mainSrc}
              alt={name}
              fill
              className="object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-105"
            />
            {hoverSrc && (
              <Image
                src={hoverSrc}
                alt={`${name} hover`}
                fill
                className="object-cover absolute top-0 left-0 opacity-0 scale-95 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:scale-100"
              />
            )}
            {discountPercent > 0 && (
              <span className="absolute top-2 left-2 z-10 bg-[#e87e3c] text-white text-xs font-semibold px-2 py-1 rounded-sm">
                -{discountPercent}%
              </span>
            )}

            <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
              <button
                title="Add Products"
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
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <Heart size={18} />
              </button>
              <button
                title="Tez baxış"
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
