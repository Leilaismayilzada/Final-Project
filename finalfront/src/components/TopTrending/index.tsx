// src/components/TopTrending/index.tsx
"use client";

import React, { useEffect, useState } from "react";
import ShopProductsCard from "@/components/ShopProducts";
import MySlider from "@/components/ProductSliders";
import { getApi } from "@/http/api";

interface Category {
  _id: string;
  name: string;
}

interface ProductVariant {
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

const TopTrending = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeTab, setActiveTab] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await getApi("/api/mainproducts/category");
        setCategories(res.data);
        if (res.data.length > 0) setActiveTab(res.data[0]._id);
      } catch (err) {
        console.error("Error fetching categories", err);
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
        console.error("Error fetching products", err);
      }
    };
    fetchProducts();
  }, [activeTab]);

  return (
    <section className="py-16 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 md:col-span-3">
          <div className="mb-6 space-y-2">
            {categories.map((tab) => (
              <button
                key={tab._id}
                onClick={() => setActiveTab(tab._id)}
                className={`block text-left text-xl font-medium transition-all ${
                  activeTab === tab._id
                    ? "text-black border-b-2 border-black"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <div className="hidden md:block mt-16">
            <h2 className="text-3xl font-semibold">
              {categories.find((cat) => cat._id === activeTab)?.name}
            </h2>
          </div>
        </div>
        <div className="col-span-12 md:col-span-9">
          <MySlider isProduct>
            {products.map((product) => (
              <ShopProductsCard
                key={product._id}
                id={product._id}
                name={product.name}
                imageUrl={product.imageUrl}
                hoverImgUrl={product.hoverImgUrl}
                price={product.price}
                discountPrice={product.discountPrice}
                variants={product.variants}
              />
            ))}
          </MySlider>
        </div>
      </div>
    </section>
  );
};

export default TopTrending;
