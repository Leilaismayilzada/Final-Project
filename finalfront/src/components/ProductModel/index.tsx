'use client';

import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Button } from '@/components/ui/button';
import { Minus, Plus, ChevronLeft, ChevronRight, Check, X } from 'lucide-react';
import { getApi } from '@/http/api';
import { useCartStore } from '@/store/useCartStore';
import { getCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';

interface ProductDetailModalProps {
  open: boolean;
  onClose: () => void;
  productId: string;
  onAddedToCart?: () => void;
}

const ProductDetailModal = ({
  open,
  onClose,
  productId,
  onAddedToCart,
}: ProductDetailModalProps) => {
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [variantIdx, setVariantIdx] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const { addItem } = useCartStore();
  const router = useRouter();

  useEffect(() => {
    if (!open || !productId) return;
    setLoading(true);

    getApi(`/api/mainproducts/${productId}`)
      .then((res) => {
        const data = res?.data ?? res;
        if (!data || !data._id) {
          setProduct(null);
        } else {
          setProduct(data);
        }
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [open, productId]);

  useEffect(() => {
    if (!open) {
      setVariantIdx(0);
      setImgIdx(0);
      setQty(1);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const variants = product?.variants ?? [];
  const variant = variants[variantIdx];

  const handleAddToCart = () => {
    const token = getCookie('token');

    if (!token) {
      router.push('/login');
      return;
    }

    if (!variant || variant.stock < qty) return;

    addItem({
      name: product.name,
      imageUrl: variant.imageUrl,
      price: discount,
      quantity: qty,
      color: variant.color?.name,
      size: variant.size?.name,
      stock: variant.stock ?? 0,
    });

    onAddedToCart?.();
    onClose();
  };

  const sizeData = useMemo(() => {
    const map: Record<string, { idx: number; stock: number }> = {};
    variants.forEach((v: any, i: number) => {
      const s = v.size?.name ?? '';
      if (!map[s]) map[s] = { idx: i, stock: 0 };
      map[s].stock += Number(v.stock ?? 0);
    });
    return map;
  }, [variants]);

  const sizes = Object.keys(sizeData);
  const images = [
    variant?.imageUrl ?? product?.imageUrl,
    variant?.hoverImgUrl ?? product?.hoverImgUrl,
  ].filter(Boolean) as string[];
  const img = images[imgIdx % images.length];
  const price = Number(product?.price);
  const discount = Number(product?.discountPrice ?? price);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" />
        <DialogPrimitive.Content asChild>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
          >
            <div className="relative w-full max-w-[900px] max-h-[95vh] overflow-hidden bg-white rounded-2xl shadow-2xl flex flex-col md:flex-row">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-50 rounded-full bg-white p-2 shadow hover:bg-gray-100"
              >
                <X size={18} />
              </button>

              {loading ? (
                <div className="w-full py-20 text-center text-gray-500 text-sm">
                  Loading…
                </div>
              ) : !product ? (
                <div className="w-full py-20 text-center text-red-600 text-sm">
                  Product not found
                </div>
              ) : (
                <>
                  <div className="relative w-full md:w-1/2 h-[300px] md:h-auto md:max-h-[95vh] bg-white flex-shrink-0">
                    {img && (
                      <Image
                        src={img}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    )}
                    {images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setImgIdx(
                              (p) => (p - 1 + images.length) % images.length,
                            )
                          }
                          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-100"
                        >
                          <ChevronLeft size={20} />
                        </button>
                        <button
                          onClick={() =>
                            setImgIdx((p) => (p + 1) % images.length)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white p-2 shadow hover:bg-gray-100"
                        >
                          <ChevronRight size={20} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-32 md:pb-8">
                    <h2 className="text-xl md:text-3xl font-semibold text-gray-900">
                      {product.name}
                    </h2>

                    <div className="text-lg md:text-xl mt-2">
                      {discount < price ? (
                        <>
                          <span className="mr-3 line-through text-[#e87e3c]">
                            ${price.toFixed(2)}
                          </span>
                          <span className="font-bold">
                            ${discount.toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="font-bold">${price.toFixed(2)}</span>
                      )}
                    </div>

                    <p className="text-sm md:text-base text-gray-700 whitespace-pre-line leading-relaxed mt-3">
                      {product.descriptionModel}
                    </p>

                    {sizes.length > 0 && (
                      <div className="mt-5">
                        <div className="mb-2 text-sm font-medium">Size</div>
                        <div className="flex flex-wrap gap-3">
                          {sizes.map((s) => {
                            const { idx, stock } = sizeData[s];
                            const active = variantIdx === idx;
                            return (
                              <button
                                key={s}
                                disabled={stock === 0}
                                onClick={() => {
                                  setVariantIdx(idx);
                                  setImgIdx(0);
                                }}
                                className={`rounded-md border px-4 py-1 text-sm transition ${
                                  stock === 0
                                    ? 'cursor-not-allowed border-gray-300 text-gray-400'
                                    : active
                                      ? 'border-black font-semibold'
                                      : 'border-gray-300 hover:border-black'
                                }`}
                              >
                                {s}
                              </button>
                            );
                          })}
                        </div>
                        {sizeData[variant?.size?.name ?? '']?.stock > 0 ? (
                          <div className="mt-2 flex items-center gap-2 text-sm text-green-600">
                            <Check size={16} />{' '}
                            {sizeData[variant.size.name].stock} in stock
                          </div>
                        ) : (
                          <div className="mt-2 text-sm text-red-600">
                            OUT OF STOCK
                          </div>
                        )}
                      </div>
                    )}

                    {variants.length > 0 && (
                      <div className="mt-4">
                        <div className="mb-2 text-sm font-medium">
                          Color: {variant?.color?.name}
                        </div>
                        <div className="flex gap-2">
                          {variants.map((v: any, i: number) => (
                            <button
                              key={i}
                              onClick={() => {
                                setVariantIdx(i);
                                setImgIdx(0);
                              }}
                              className={`h-7 w-7 rounded-full border-2 transition ${
                                i === variantIdx
                                  ? 'border-black ring-2 ring-offset-2 ring-black'
                                  : 'border-gray-300'
                              }`}
                              style={{
                                backgroundColor: v.color?.code || '#ccc',
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                      >
                        <Minus size={16} />
                      </Button>
                      <span className="w-6 text-center">{qty}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setQty((q) => q + 1)}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>

                    <div className="hidden md:block mt-6">
                      <Button
                        className="w-full bg-black text-white hover:bg-gray-800"
                        onClick={handleAddToCart}
                        disabled={!variant || qty > (variant.stock ?? 0)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </>
              )}

              <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t z-50">
                <Button
                  className="w-full bg-black text-white hover:bg-gray-800"
                  onClick={handleAddToCart}
                  disabled={!variant || qty > (variant.stock ?? 0)}
                >
                  Add to Cart
                </Button>
              </div>
            </div>
          </motion.div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default ProductDetailModal;
