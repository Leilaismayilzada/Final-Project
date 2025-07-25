'use client';

import React, { useEffect, useState } from 'react';
import MySlider from '@/components/ProductSliders';
import { getApi } from '@/http/api';
import ShopProductsCard from '../ShopProducts/ShopProductsCard';

interface Category {
  _id: string;
  name: string;
}
// types/Product.ts
export interface ProductVariant {
  _id: string;
  color?: { name: string; code: string };
  size?: { name: string };
  stock?: number;
  imageUrl: string;
  hoverImgUrl?: string;
}

interface Product {
  _id: string;
  name: string;
  imageUrl: string;
  hoverImgUrl?: string;
  price: number;
  discountPrice?: number;
  variants?: ProductVariant[];
}

interface ProductsCardsProps {
  id: string;
  name: string;
  imageUrl: string;
  hoverImgUrl?: string;
  description?: string;
  price: number | string;
  discountPrice?: number | string;
  variants?: ProductVariant[];
}

const normalizeName = (name: string) => name.toLowerCase().replace(/\s+/g, '');

const categoryBackgrounds: Record<string, string> = {
  earring:
    'https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-5.jpg?v=1729679999',
  necklace:
    'https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-2.jpg?v=1729669151',
  bracelets:
    'https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-1.jpg?v=1729649960',
  pendants:
    'https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-4.jpg?v=1729675880',
  goldjewels:
    'https://wpbingo-adena.myshopify.com/cdn/shop/files/bg-video.jpg?v=1729677575',
};

const TopTrending = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeTab, setActiveTab] = useState<string>('');
  const [products, setProducts] = useState<Product[]>([]);

  const activeCategory = categories.find((cat) => cat._id === activeTab);
  const currentBg = activeCategory
    ? categoryBackgrounds[normalizeName(activeCategory.name)]
    : '';

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getApi('/api/mainproducts/category');
        setCategories(res.data);
        if (res.data.length > 0) setActiveTab(res.data[0]._id);
      } catch (err) {
        console.error('Error fetching categories', err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!activeTab) return;
      try {
        const res = await getApi(`/api/mainproducts?category=${activeTab}`);
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      }
    };
    fetchProducts();
  }, [activeTab]);

  return (
    <section className="relative py-16 max-w-7xl mx-auto px-4 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: currentBg ? `url(${currentBg})` : 'none' }}
      />

      <div className="absolute inset-0 bg-white/80 z-10" />

      <div className="relative z-20">
        <h1 className="font-extralight flex justify-center mt-10 mb-5 text-[40px]">
          Top Trending
        </h1>

        <div className="mb-6 flex gap-5.5 text-center align-middle justify-center flex-wrap">
          {categories.map((tab) => (
            <button
              key={tab._id}
              onClick={() => setActiveTab(tab._id)}
              className={`block text-left text-xl font-medium transition-all ${
                activeTab === tab._id
                  ? 'text-black border-b-2 border-black'
                  : 'text-gray-500 hover:text-black'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-10 mt-10">
          <div
            className="w-full md:w-1/4 shadow-md flex items-end justify-end"
            style={{
              backgroundImage: currentBg ? `url(${currentBg})` : 'none',
              backgroundSize: 'cover',
              height: '100%',
              minHeight: '360px',
              color: '#fff',
              textShadow: '1px 1px 4px rgba(0,0,0,0.8)',
            }}
          >
            <h2 className="text-3xl font-extralight px-4 py-2 bg-white text-black rounded-md text-right mr-0 mb-10">
              {activeCategory?.name}
            </h2>
          </div>

          <div className="w-full md:w-3/4">
            <MySlider isCategory>
              {products.map((product) => (
                <ShopProductsCard
                  key={product._id}
                  id={product._id}
                  name={product.name}
                  imageUrl={product.imageUrl}
                  hoverImgUrl={product.hoverImgUrl}
                  price={product.price}
                  discountPrice={product.discountPrice}
                  variants={product.variants ?? []}
                />
              ))}
            </MySlider>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopTrending;
