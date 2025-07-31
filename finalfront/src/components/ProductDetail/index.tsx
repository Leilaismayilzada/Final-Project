'use client';

import type { Product, ProductVariant } from '@/types';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';

const ProductDetail = ({ product }: { product: Product }) => {
  const [selectedColorId, setSelectedColorId] = useState<string>('');
  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  const colors = useMemo(
    () =>
      product.variants
        .map((v) => v.color)
        .filter(
          (v, i, arr) => v && arr.findIndex((x) => x._id === v._id) === i,
        ),
    [product.variants],
  );

  const sizes = useMemo(
    () =>
      product.variants
        .map((v) => v.size)
        .filter(
          (v, i, arr) => v && arr.findIndex((x) => x._id === v._id) === i,
        ),
    [product.variants],
  );

  const setItems = useBreadcrumbStore((s) => s.setItems);

  useEffect(() => {
    setItems([
      { label: 'Home', href: '/' },
      { label: 'Shop', href: '/shop' },
      { label: product.name, href: `/product/${product._id}` },
    ]);
  }, [product.name, product._id, setItems]);

  // Get the variant that matches selected color and size
  const selectedVariant: ProductVariant | undefined = product.variants.find(
    (v) =>
      v.color?._id === selectedColorId &&
      (!selectedSizeId || v.size?._id === selectedSizeId),
  );

  const imageUrl = selectedVariant?.imageUrl || product.imageUrl;
  const hoverImgUrl = selectedVariant?.hoverImgUrl || product.hoverImgUrl;

  const numPrice = Number(product.price);
  const numDiscount = Number(product.discountPrice || product.price);
  const discountPercent =
    numPrice > numDiscount
      ? Math.round(((numPrice - numDiscount) / numPrice) * 100)
      : 0;

  return (
    <div className="max-w-7xl mx-auto m-20">
      <Breadcrumb />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Side: Images */}
        <div className="space-y-4">
          <div className="relative w-full h-[500px] rounded-xl overflow-hidden border">
            <Image
              src={imageUrl}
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
            {imageUrl && (
              <div className="w-20 h-20 border rounded overflow-hidden relative">
                <Image
                  src={imageUrl}
                  alt="thumb"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            {hoverImgUrl && (
              <div className="w-20 h-20 border rounded overflow-hidden relative">
                <Image
                  src={hoverImgUrl}
                  alt="thumb2"
                  fill
                  className="object-cover"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Info */}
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

          <p className="text-gray-600 text-sm mb-4">{product.description}</p>

          {/* Color selection */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-1">Color</h3>
            <div className="flex gap-2">
              {colors.map((color, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedColorId(color._id)}
                  title={color.name}
                  className={`w-7 h-7 rounded-full border-2 ${
                    selectedColorId === color._id
                      ? 'border-black scale-110'
                      : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color.code }}
                />
              ))}
            </div>
          </div>

          {/* Size selection */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-1">Size</h3>
            <div className="flex gap-2">
              {sizes.map((size, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSizeId(size._id)}
                  className={`px-3 py-1 border rounded text-sm ${
                    selectedSizeId === size._id
                      ? 'bg-black text-white'
                      : 'border-gray-300 text-gray-800'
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

          {/* Action buttons */}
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
