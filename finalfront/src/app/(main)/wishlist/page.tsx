"use client";

import React from "react";
import ShopProductsCard from "@/components/ShopProducts/ShopProductsCard";
import { useWishlistProducts } from "@/hooks/WishlistProducts";

const WishlistPage = () => {
  const { products, isLoading } = useWishlistProducts();

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (!products.length)
    return <p className="text-center">Wishlist is empty.</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ShopProductsCard
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          discountPrice={product.discountPrice}
          imageUrl={product.imageUrl}
          hoverImgUrl={product.hoverImgUrl}
          variants={product.variants}
        />
      ))}
    </div>
  );
};

export default WishlistPage;
