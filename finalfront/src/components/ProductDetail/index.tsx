'use client';

import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast, Toaster } from 'react-hot-toast';

import type { Product, ProductVariant } from '@/types';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import CartDrawer from '@/components/CartDrawer';
import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';

const ProductDetail = ({ product }: { product: Product }) => {
  const router = useRouter();
  const { addItem } = useCartStore();
  const { isLoggedIn } = useAuthStore();
  const setBreadcrumbItems = useBreadcrumbStore((s) => s.setItems);

  const [selectedColorId, setSelectedColorId] = useState('');
  const [selectedSizeId, setSelectedSizeId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [agreed, setAgreed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(product.imageUrl);

  const colors = useMemo(() => {
    return product.variants
      .map((v) => v.color)
      .filter((v, i, arr) => v && arr.findIndex((x) => x._id === v._id) === i);
  }, [product.variants]);

  const sizes = useMemo(() => {
    return product.variants
      .map((v) => v.size)
      .filter((v, i, arr) => v && arr.findIndex((x) => x._id === v._id) === i);
  }, [product.variants]);

  useEffect(() => {
    setBreadcrumbItems([
      { label: 'Home', href: '/' },
      { label: 'Shop', href: '/shop' },
      { label: product.name, href: `/product/${product._id}` },
    ]);
  }, [product.name, product._id]);

  useEffect(() => {
    if (!selectedColorId && colors.length > 0) {
      setSelectedColorId(colors[0]._id);
    }
  }, [colors, selectedColorId]);

  const selectedVariant: ProductVariant | undefined = product.variants.find(
    (v) =>
      v.color?._id === selectedColorId &&
      (!selectedSizeId || v.size?._id === selectedSizeId),
  );

  useEffect(() => {
    if (selectedVariant?.imageUrl) {
      setSelectedImage(selectedVariant.imageUrl);
    }
  }, [selectedVariant]);

  const imageUrl = selectedVariant?.imageUrl || selectedImage;
  const hoverImgUrl = selectedVariant?.hoverImgUrl || product.hoverImgUrl;

  const allImages = useMemo(() => {
    const imgs = new Set<string>();
    if (selectedVariant?.imageUrl) imgs.add(selectedVariant.imageUrl);
    if (selectedVariant?.hoverImgUrl) imgs.add(selectedVariant.hoverImgUrl);
    return Array.from(imgs);
  }, [selectedVariant]);

  const price = Number(product.price || 0);
  const discountPrice = Number(product.discountPrice || price);
  const discountPercent =
    price > discountPrice
      ? Math.round(((price - discountPrice) / price) * 100)
      : 0;

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      toast.error('Please login to add to cart');
      router.push('/login');
      return;
    }
    if (!agreed) {
      toast.error('Please accept terms and conditions');
      return;
    }
    if (!selectedVariant) {
      toast.error('Select a valid color and size');
      return;
    }

    addItem({
      productId: product._id,
      variantId: selectedVariant._id,
      name: product.name,
      imageUrl: selectedVariant.imageUrl,
      color: selectedVariant.color?.name || 'Default',
      size: selectedVariant.size?.name || 'Default',
      quantity,
      price: discountPrice,
      stock: selectedVariant.stock,
    });

    toast.success('Added to cart!');
    setDrawerOpen(true);
  };

  const handleBuyNow = () => {
    if (!isLoggedIn) {
      toast.error('Login required to checkout');
      router.push('/login');
      return;
    }
    if (!agreed) {
      toast.error('You must agree to the terms and conditions');
      return;
    }
    if (!selectedVariant) {
      toast.error('Please choose a valid color and size.');
      return;
    }

    handleAddToCart();
    setTimeout(() => router.push('/checkout'), 500);
  };

  return (
    <div className="max-w-7xl mx-auto m-10 px-4">
      <Toaster position="top-center" />
      <Breadcrumb />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">
        <div className="space-y-4">
          <div className="relative w-full h-[600px] rounded-xl overflow-hidden group">
            <Image
              src={selectedImage}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-xs px-2 py-1 rounded">
                -{discountPercent}%
              </span>
            )}
          </div>

          <div className="flex gap-2">
            {allImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-20 border rounded overflow-hidden relative cursor-pointer ${
                  selectedImage === img ? 'ring-2 ring-black' : ''
                }`}
              >
                <Image
                  src={img}
                  alt={`thumb-${idx}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-normal mt-7 mb-2">{product.name}</h1>

          <div className="flex gap-3 items-center mb-3">
            {discountPercent > 0 && (
              <span className="line-through text-gray-400">
                ${price.toFixed(2)}
              </span>
            )}
            <span className="text-2xl font-semibold">
              ${discountPrice.toFixed(2)}
            </span>
          </div>

          <div className="text-sm text-gray-600 mb-7">
            {product.descriptionModel || 'No description available.'}
          </div>

          <div className="mb-7">
            <h4 className="text-sm font-medium mb-1">Color</h4>
            <div className="flex gap-2">
              {colors.map((color) => (
                <button
                  key={color._id}
                  onClick={() => setSelectedColorId(color._id)}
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

          <div className="mb-7">
            <h4 className="text-sm font-medium mb-1">Size</h4>
            <div className="flex gap-2">
              {sizes.map((size) => (
                <button
                  key={size._id}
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

          <div className="flex items-center gap-2 mb-7">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="p-1 border rounded"
            >
              <Minus size={16} />
            </button>
            <span className="text-sm">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="p-1 border rounded"
            >
              <Plus size={16} />
            </button>
          </div>

          <label className="flex items-center gap-2 mb-4 text-sm text-gray-500">
            <input
              type="checkbox"
              className="w-4 h-4"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            I agree with the{' '}
            <a href="#" className="underline ml-1">
              terms and conditions
            </a>
          </label>

          <div className="flex flex-col sm:flex-row items-stretch gap-3 mt-6">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-3 rounded hover:bg-gray-800"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 border py-3 rounded hover:bg-gray-50"
            >
              Buy It Now
            </button>
          </div>

          <div className="text-xs text-gray-500 mt-7">
            Order in the next{' '}
            <span className="text-black font-medium">10 hours 13 minutes</span>{' '}
            to get it between{' '}
            <span className="font-medium">Wednesday, Aug 6</span> and{' '}
            <span className="font-medium">Sunday, Aug 10</span>.
          </div>
        </div>
      </div>

      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
};

export default ProductDetail;
