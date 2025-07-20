"use client";

import { Product } from "@/types";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { useBreadcrumbStore } from "@/store/breadcrumb";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumbs";

const ProductDetail = ({ product }: { product: Product }) => {
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);

  const colors = product.variants.map((v) => v.color).filter(Boolean);
  const sizes = product.variants.map((v) => v.size).filter(Boolean);

  const setItems = useBreadcrumbStore((s) => s.setItems);

  useEffect(() => {
    setItems([
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: product.name, href: `/product/${product._id}` },
    ]);
  }, [product.name, product._id, setItems]);

  const numPrice = Number(product.price);
  const numDiscount = Number(product.discountPrice || product.price);
  const discountPercent =
    numPrice > numDiscount
      ? Math.round(((numPrice - numDiscount) / numPrice) * 100)
      : 0;

  const isInStock = product.variants.some((v) => v.stock > 0);
  const soldRecently = 31; // simulate
  const viewedNow = 33; // simulate

  return (
    <div className="max-w-7xl mx-auto m-20">
      <Breadcrumb />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <div className="relative w-full h-[500px] rounded-xl overflow-hidden border">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-semibold px-2 py-1 rounded">
                -{discountPercent}%
              </span>
            )}
          </div>

          <div className="flex gap-2">
            <div className="w-20 h-20 border rounded overflow-hidden relative">
              <Image
                src={product.imageUrl}
                alt="thumb"
                fill
                className="object-cover"
              />
            </div>
            {product.hoverImgUrl && (
              <div className="w-20 h-20 border rounded overflow-hidden relative">
                <Image
                  src={product.hoverImgUrl}
                  alt="thumb2"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right: Info */}
        <div>
          <h1 className="text-3xl font-semibold mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 mb-2">
            {discountPercent > 0 && (
              <span className="line-through text-gray-400 text-lg">
                ${numPrice.toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-bold text-black">
              ${numDiscount.toFixed(2)}
            </span>
          </div>

          <div className="text-sm mb-4 space-y-1">
            <p className="text-gray-500">
              {viewedNow} people are viewing this right now
            </p>
            <p className="text-red-500">
              🔥 {soldRecently} sold in last 8 hours
            </p>
            <p
              className={`text-sm ${
                isInStock ? "text-green-600" : "text-red-500"
              }`}
            >
              {isInStock ? "✔ In stock" : "✖ Out of stock"}
            </p>
          </div>

          <p className="text-gray-600 text-sm mb-4">{product.description}</p>

          {/* Color */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-1">Color</h3>
            <div className="flex gap-2">
              {colors.map((color: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColor(color._id)}
                  title={color.name}
                  className={`w-7 h-7 rounded-full border-2 ${
                    selectedColor === color._id
                      ? "border-black scale-110"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.code }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-1">Size</h3>
            <div className="flex gap-2">
              {sizes.map((size: any, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSize(size._id)}
                  className={`px-3 py-1 border rounded text-sm ${
                    selectedSize === size._id
                      ? "bg-black text-white"
                      : "border-gray-300 text-gray-800"
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-2 mb-4">
            <button
              className="p-1 border rounded"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              <Minus size={16} />
            </button>
            <span className="text-sm">{quantity}</span>
            <button
              className="p-1 border rounded"
              onClick={() => setQuantity((q) => q + 1)}
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Terms */}
          <label className="flex items-center gap-2 mb-4 text-sm text-gray-500">
            <input type="checkbox" className="w-4 h-4" /> I agree with the
            <a href="#" className="underline ml-1">
              terms and conditions
            </a>
          </label>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <button className="flex-1 bg-black text-white py-3 rounded hover:bg-gray-800 transition">
              Add to Cart
            </button>
            <button className="flex-1 border py-3 rounded hover:bg-gray-50 transition">
              Buy It Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
