"use client";

import React, { FC, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, Search } from "lucide-react";
import ProductDetailModal from "../ProductModel";

export interface ProductVariant {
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

  const { mainSrc, hoverSrc } = useMemo(() => {
    if (activeIdx > -1 && variants[activeIdx]) {
      return {
        mainSrc: variants[activeIdx].imageUrl ?? imageUrl,
        hoverSrc: variants[activeIdx].hoverImgUrl ?? hoverImgUrl,
      };
    }
    return { mainSrc: imageUrl, hoverSrc: hoverImgUrl };
  }, [activeIdx, variants, imageUrl, hoverImgUrl]);

  const numPrice = Number(price);
  const numDiscountPrice = Number(discountPrice ?? price);
  const discountPercent =
    numPrice > numDiscountPrice
      ? Math.round(((numPrice - numDiscountPrice) / numPrice) * 100)
      : 0;

  return (
    <>
      <ProductDetailModal
        open={openQuickView}
        onClose={() => setOpenQuickView(false)}
        productId={id}
      />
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

            {/* Hover ikonlar */}
            <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
              <button
                title="Səbətə əlavə et"
                onClick={() => {}}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <ShoppingBag size={18} />
              </button>
              <button
                title="Bəyəndiklərə əlavə et"
                onClick={() => {}}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <Heart size={18} />
              </button>
              <button
                title="Tez baxış"
                onClick={(e) => {
                  e.preventDefault(); // Linkin getməsinin qarşısını alır
                  e.stopPropagation(); // Bubbling-in qarşısını alır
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

          {/* Rəng variantları */}
          {variants.length > 0 && (
            <div className="mt-3 flex gap-3">
              {variants.map((v, idx) => {
                const isActive = idx === activeIdx;
                const bg = /^#([0-9a-f]{3}){1,2}$/i.test(v.color?.code ?? "")
                  ? v.color!.code
                  : "#ccc";
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-6 h-6 rounded-full border-2 transition ${
                      isActive ? "border-yellow-500 shadow-md" : "border-black"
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
