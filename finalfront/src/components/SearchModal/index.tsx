'use client';

import { useEffect, useState } from 'react';
import { getApi } from '@/http/api';
import { Input } from '@/components/ui/input';
import type { ProductsCardsProps } from '@/components/ShopProducts/ShopProductsCard';
import ShopProductsCard from '@/components/ShopProducts/ShopProductsCard';
import ProductDetailModal from '@/components/ProductModel';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

interface SearchDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchDrawer({ open, onClose }: SearchDrawerProps) {
  const [query, setQuery] = useState('');
  const [allProducts, setAllProducts] = useState<ProductsCardsProps[]>([]);
  const [results, setResults] = useState<ProductsCardsProps[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  // Fetch all products once
  useEffect(() => {
    getApi<ProductsCardsProps[]>('/api/mainproducts')
      .then((res) => {
        if (Array.isArray(res)) setAllProducts(res);
        else if ('data' in res && Array.isArray(res.data))
          setAllProducts(res.data);
      })
      .catch((err) => {
        console.error('Failed to load products:', err);
        setAllProducts([]);
      });
  }, []);

  // For Network visibility only
  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        getApi('/api/mainproducts', { q: query }).catch((err) =>
          console.warn('❌ backend rejected search:', err),
        );
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [query]);

  // Local filtering
  useEffect(() => {
    const delay = setTimeout(() => {
      if (query.trim()) {
        const filtered = allProducts.filter((item) =>
          item.name.toLowerCase().includes(query.trim().toLowerCase()),
        );
        setResults(filtered);
      } else {
        setResults([]);
      }
    }, 200);
    return () => clearTimeout(delay);
  }, [query, allProducts]);

  return (
    <Dialog.Root open={open} onOpenChange={(val) => !val && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Dialog.Content className="fixed left-1/2 top-20 z-50 w-[95%] max-w-6xl -translate-x-1/2 bg-white rounded-2xl shadow-xl p-6">
          {/* 🔍 Search input */}
          <div className="flex items-center gap-4 border border-gray-300 rounded-md px-4 py-2 mb-6">
            <Input
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 border-none focus:ring-0 focus-visible:ring-0 placeholder:text-gray-400 text-sm"
            />
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-black transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* 🧾 Scrollable Results */}
          <div className="max-h-[65vh] overflow-y-auto pr-1 custom-scrollbar">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {results.length > 0 ? (
                results.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedProductId(item.id)}
                    className="cursor-pointer hover:opacity-90 transition"
                  >
                    <ShopProductsCard {...item} />
                  </div>
                ))
              ) : query.trim() ? (
                <div className="col-span-full text-center text-sm text-gray-500">
                  No results found.
                </div>
              ) : null}
            </div>
          </div>

          {/* 📦 Product Modal */}
          {selectedProductId && (
            <ProductDetailModal
              open={!!selectedProductId}
              onClose={() => setSelectedProductId(null)}
              productId={selectedProductId}
            />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
