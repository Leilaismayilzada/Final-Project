'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/useCartStore';

interface BuyProductProps {
  product: {
    _id: string;
    name: string;
    variants: {
      _id: string;
      imageUrl: string;
      price: number;
      color?: string;
      size?: string;
      stock?: number;
    }[];
  };
}

const BuyProduct: React.FC<BuyProductProps> = ({ product }) => {
  const { addItem } = useCartStore();
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);

  const handleAddToCart = () => {
    if (!selectedVariant) return;

    addItem({
      productId: product._id,
      variantId: selectedVariant._id,
      name: product.name,
      imageUrl: selectedVariant.imageUrl,
      price: selectedVariant.price,
      quantity: 1,
      color: selectedVariant.color,
      size: selectedVariant.size,
      stock: selectedVariant.stock,
    });
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{product.name}</h1>
      <p className="text-lg">${selectedVariant.price?.toFixed(2)}</p>

      <Button onClick={handleAddToCart}>Add to Cart</Button>
    </div>
  );
};

export default BuyProduct;
