"use client";
import React, { FC } from "react";
import { ProductsCardsProps } from "@/types";
import Image from "next/image";

const ShopProductsCard: FC<ProductsCardsProps> = ({
  name,
  imageUrl,
  hoverImgUrl,
  description,
  price,
  discountPrice,
  category,
  size,
  color,
}) => {
  const numPrice = Number(price);
  const numDiscountPrice = Number(discountPrice);
  const discountPercent =
    numPrice > numDiscountPrice
      ? Math.round(((numPrice - numDiscountPrice) / numPrice) * 100)
      : 0;

  return (
    <div className="group relative cursor-pointer bg-white rounded-lg overflow-hidden transition duration-300 p-4 shadow hover:shadow-md">
      {discountPercent > 0 && (
        <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-semibold px-2 py-0.5 rounded z-10">
          -{discountPercent}%
        </span>
      )}

      <div className="w-full h-[250px] relative rounded-md overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-0"
        />
        {hoverImgUrl && (
          <Image
            src={hoverImgUrl}
            alt={name}
            fill
            className="object-cover absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}
      </div>

      {/* Mətn hissəsi */}
      <div className="mt-3 text-center space-y-1">
        <h3 className="text-sm font-semibold text-gray-900">{name}</h3>

        {description && (
          <p className="text-xs text-gray-500 line-clamp-1">{description}</p>
        )}

        {numDiscountPrice < numPrice ? (
          <div className="text-sm">
            <span className="line-through text-gray-400 mr-2">
              ${numPrice.toFixed(2)}
            </span>
            <span className="text-black font-bold">
              ${numDiscountPrice.toFixed(2)}
            </span>
          </div>
        ) : (
          <div className="text-black font-semibold text-sm">
            ${numPrice.toFixed(2)}
          </div>
        )}
      </div>
      <h3 className="text-sm font-semibold text-gray-900">{color}</h3>

      {Array.isArray(color) && color.length > 0 && (
        <div className="mt-3 text-center">
          <p className="text-xs text-gray-500 mb-1">Available colors:</p>
          <div className="flex justify-center gap-2">
            {color.map((clr, index) => (
              <span
                key={index}
                className="w-5 h-5 rounded-full border border-gray-400"
                style={{ backgroundColor: clr }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShopProductsCard;
