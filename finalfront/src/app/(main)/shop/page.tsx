'use client';

import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';
import ShopContainer from '@/components/ShopContainer';
import { getApi } from '@/http/api';
import { QUERY_KEYS_PRODUCTS } from '@/http/queryKeys';
import { useQuery } from '@tanstack/react-query';
import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import { X, Filter } from 'lucide-react';

const ShopPage = () => {
  const [filter, setFilter] = useState({
    color: '',
    size: '',
    category: '',
    inStock: false,
    price: 100,
  });

  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const setItems = useBreadcrumbStore((state) => state.setItems);

  useEffect(() => {
    setItems([
      { label: 'Home', href: '/' },
      { label: 'Shop', href: '/shop' },
    ]);
  }, [setItems]);

  const { data: sizes } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsSizes],
    queryFn: () => getApi('/api/mainproducts/sizes').then((res) => res?.data),
  });

  const { data: colors } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsColors],
    queryFn: () => getApi('/api/mainproducts/colors').then((res) => res?.data),
  });

  const { data: categories } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProductsCategories],
    queryFn: () =>
      getApi('/api/mainproducts/category').then((res) => res?.data),
  });

  const renderFilters = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Collection</h3>
        <ul className="space-y-2">
          {categories?.map((cat: any) => (
            <li
              key={cat._id}
              className={clsx(
                'cursor-pointer text-sm hover:text-black',
                filter.category === cat._id
                  ? 'font-semibold text-black'
                  : 'text-gray-600',
              )}
              onClick={() =>
                setFilter((prev) => ({
                  ...prev,
                  category: prev.category === cat._id ? '' : cat._id,
                }))
              }
            >
              {cat.name}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Color</h3>
        <div className="flex gap-3 flex-wrap">
          {colors?.map((color: any) => (
            <div
              key={color._id}
              onClick={() =>
                setFilter((prev) => ({
                  ...prev,
                  color: prev.color === color._id ? '' : color._id,
                }))
              }
              className={clsx(
                'w-7 h-7 rounded-full border-2 cursor-pointer transition',
                filter.color === color._id
                  ? 'border-black scale-110'
                  : 'border-gray-300',
              )}
              style={{ backgroundColor: color.code }}
            />
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Size</h3>
        <div className="flex flex-wrap gap-2">
          {sizes?.map((size: any) => (
            <button
              key={size._id}
              onClick={() =>
                setFilter((prev) => ({
                  ...prev,
                  size: prev.size === size._id ? '' : size._id,
                }))
              }
              className={clsx(
                'px-3 py-1 border text-sm rounded cursor-pointer',
                filter.size === size._id
                  ? 'border-black bg-black text-white'
                  : 'border-gray-300 text-gray-700 hover:border-black',
              )}
            >
              {size.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">
          Availability
        </h3>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={filter.inStock}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                inStock: e.target.checked,
              }))
            }
          />
          In stock
        </label>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2 text-gray-800">Price</h3>
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={500}
            value={filter.price}
            onChange={(e) =>
              setFilter((prev) => ({
                ...prev,
                price: Number(e.target.value),
              }))
            }
            className="w-full"
          />
          <span className="text-sm text-gray-700">${filter.price}</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="px-4 py-6 max-w-7xl mx-auto">
        <Breadcrumb />
      </div>
      <div className="md:hidden px-4 mb-4">
        <button
          onClick={() => setShowMobileFilter(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded shadow-sm"
        >
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto p-6 md:hidden">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Filters</h2>
            <button
              onClick={() => setShowMobileFilter(false)}
              className="text-gray-600 hover:text-black"
            >
              <X size={20} />
            </button>
          </div>
          {renderFilters()}
        </div>
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 px-4 pb-12">
        <aside className="hidden md:block md:col-span-3 bg-white rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Filters</h2>
          {renderFilters()}
        </aside>
        <main className="col-span-12 md:col-span-9">
          <ShopContainer
            filterColor={filter.color}
            filterSize={filter.size}
            filterCategory={filter.category}
            filterInStock={filter.inStock}
            filterMaxPrice={filter.price}
          />
        </main>
      </div>
    </>
  );
};

export default ShopPage;
