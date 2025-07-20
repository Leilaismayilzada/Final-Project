"use client";

import React, { FC, useMemo, useState } from "react";
import Image from "next/image";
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
  const [showModal, setShowModal] = useState(false);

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
      <div className="flex flex-col">
        <div className="relative h-[300px] w-full overflow-hidden group">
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
            {[
              {
                icon: ShoppingBag,
                title: "Add to Cart",
                onClick: () => {},
              },
              {
                icon: Heart,
                title: "Add to Wishlist",
                onClick: () => {},
              },
              {
                icon: Search,
                title: "View Details",
                onClick: () => setShowModal(true),
              },
            ].map(({ icon: Icon, title, onClick }, idx) => (
              <button
                key={idx}
                title={title}
                onClick={onClick}
                style={{ transitionDelay: `${idx * 75}ms` }}
                className="p-2 rounded-full bg-white hover:bg-gray-100 transform-gpu opacity-0 translate-y-3 scale-90 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
              >
                <Icon size={18} className="text-black" />
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <h3 className="text-base font-medium text-gray-900">{name}</h3>

          <div className="mt-1 text-sm">
            {numDiscountPrice < numPrice ? (
              <>
                <span className="line-through text-[#e87e3c] mr-2">
                  ${numPrice.toFixed(2)}
                </span>
                <span className="text-gray-900 font-semibold">
                  ${numDiscountPrice.toFixed(2)}
                </span>
                <span className="text-green-600 font-medium ml-2">
                  ({discountPercent}% off)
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
                const bg = /^#([0-9a-f]{3}){1,2}$/i.test(v.color?.code ?? "")
                  ? v.color!.code
                  : v.color?.code ?? "#ccc";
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

      <ProductDetailModal
        open={showModal}
        onClose={() => setShowModal(false)}
        productId={id}
      />
    </>
  );
};

export default ShopProductsCard;
