'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Search, Heart } from 'lucide-react';
import { getCookie } from 'cookies-next';
import { getWishlistByUserId, getApi, removeFromWishlistApi } from '@/http/api';
import ProductDetailModal from '@/components/ProductModel';
import CartDrawer from '@/components/CartDrawer';
import { useCartStore } from '@/store/useCartStore';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [openQuickView, setOpenQuickView] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [availableColors, setAvailableColors] = useState<Record<string, any[]>>(
    {},
  );
  const [variantsMap, setVariantsMap] = useState<Record<string, any[]>>({});
  const [selectedVariants, setSelectedVariants] = useState<Record<string, any>>(
    {},
  );

  const { addItem } = useCartStore();
  const user = getCookie('user');
  const userId = user ? JSON.parse(user).id : null;

  useEffect(() => {
    if (!userId) return;
    const fetchWishlist = async () => {
      try {
        const data = await getWishlistByUserId(userId);
        setWishlist(data.items || []);
      } catch (err) {
        console.error('Wishlist alınmadı:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, [userId]);

  useEffect(() => {
    const fetchVariantsAndColors = async () => {
      const colors: Record<string, any[]> = {};
      const variants: Record<string, any[]> = {};
      const selected: Record<string, any> = {};

      for (const item of wishlist) {
        const productId = item.productId._id;
        if (!productId) continue;

        try {
          const res = await getApi(`/api/mainproducts/${productId}`);
          const vs = res?.variants || [];

          const uniqueColors = Array.from(
            new Map(vs.map((v: any) => [v.color._id, v.color])).values(),
          );

          colors[productId] = uniqueColors;
          variants[productId] = vs;
          selected[productId] = item.variantId || vs[0];
        } catch (err) {
          console.error('Variantlar alınmadı:', err);
        }
      }

      setAvailableColors(colors);
      setVariantsMap(variants);
      setSelectedVariants(selected);
    };

    if (wishlist.length) {
      fetchVariantsAndColors();
    }
  }, [wishlist]);

  const handleColorChange = (productId: string, colorId: string) => {
    const variants = variantsMap[productId] || [];
    const newVariant = variants.find((v) => v.color._id === colorId);
    if (newVariant) {
      setSelectedVariants((prev) => ({
        ...prev,
        [productId]: newVariant,
      }));
    }
  };

  const handleAddToCart = (item: any) => {
    const product = item.productId;
    const selected = selectedVariants[product._id] || item.variantId;
    const price = selected?.price || product.price;

    addItem({
      name: product.name,
      imageUrl: selected?.imageUrl || product.imageUrl,
      price,
      quantity: 1,
      color: selected?.color?.name,
      size: selected?.size?.name,
      stock: selected?.stock || 1,
    });
    setDrawerOpen(true);
    toast.success(`${product.name} səbətə əlavə olundu.`);
  };

  const handleQuickView = (productId: string) => {
    setSelectedProductId(productId);
    setOpenQuickView(true);
  };

  const handleWishlistToggle = async (productId: string) => {
    try {
      await removeFromWishlistApi({ userId, productId });
      setWishlist((prev) =>
        prev.filter((item) => item.productId._id !== productId),
      );
      toast.success('Wishlistdən silindi.');
    } catch (err) {
      toast.error('Xəta baş verdi.');
    }
  };

  if (loading) return <div className="p-6">Loading..</div>;
  if (!wishlist.length) return <div className="p-6">There is no item 💔</div>;

  return (
    <>
      <ProductDetailModal
        open={openQuickView}
        onClose={() => setOpenQuickView(false)}
        productId={selectedProductId}
        onAddedToCart={() => {
          setDrawerOpen(true);
          setOpenQuickView(false);
        }}
      />
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-20">
        {wishlist.map((item) => {
          const product = item.productId;
          const variant = selectedVariants[product._id] || item.variantId || {};
          const image = variant.imageUrl || product.imageUrl;
          const hover = variant.hoverImgUrl || product.hoverImgUrl;
          const price = variant.price || product.price;
          const color = variant.color;
          const size = variant.size;

          return (
            <div
              key={`${product._id}-${variant._id || 'v'}`}
              className="group flex flex-col overflow-hidden"
            >
              <div className="relative h-[300px] w-[250px] overflow-hidden cursor-pointer">
                <Image
                  src={image}
                  alt={product.name}
                  fill
                  className="object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-105"
                />
                {hover && (
                  <Image
                    src={hover}
                    alt={`${product.name} hover`}
                    fill
                    className="object-cover absolute top-0 left-0 opacity-0 scale-95 transition-all duration-500 ease-in-out group-hover:opacity-100 group-hover:scale-100"
                  />
                )}

                <div className="absolute inset-0 z-10 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition">
                  <button
                    title="Add to Cart"
                    onClick={() => handleAddToCart(item)}
                    className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
                  >
                    <ShoppingBag size={18} />
                  </button>
                  <button
                    title="Quick View"
                    onClick={() => handleQuickView(product._id)}
                    className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
                  >
                    <Search size={18} />
                  </button>
                  <button
                    onClick={() => handleWishlistToggle(product._id)}
                    title="Remove from Wishlist"
                    className="p-2 rounded-full bg-white hover:bg-gray-100 transition transform opacity-0 translate-y-3 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100"
                  >
                    <Heart size={18} className="fill-red-500 text-red-500" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-base font-medium text-gray-900 font-[20px]">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mt-1">${price}</p>

                {size && (
                  <div className="text-sm text-gray-500 mt-1">
                    Size: {size.name}
                  </div>
                )}

                {availableColors[product._id]?.length > 0 && (
                  <div className="flex gap-1 mt-2">
                    {availableColors[product._id].map((clr) => (
                      <button
                        key={clr._id}
                        onClick={() => handleColorChange(product._id, clr._id)}
                        title={clr.name}
                        className={`w-5 h-5 rounded-full border transition hover:scale-110 ${
                          variant.color?._id === clr._id
                            ? 'ring-2 ring-black'
                            : 'border-gray-300'
                        }`}
                        style={{ backgroundColor: clr.code }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
