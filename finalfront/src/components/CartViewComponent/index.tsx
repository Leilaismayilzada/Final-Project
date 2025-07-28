'use client';

import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import { Minus, Plus, Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMemo } from 'react';

const CartViewComponent = () => {
  const { items, updateQuantity, removeItem } = useCartStore();

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  return (
    <div className="max-w-5xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold mb-8 text-center">Shopping Cart</h1>

      {items.length === 0 ? (
        <p className="text-center text-gray-500">Your cart is empty.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product List */}
          <div className="md:col-span-2 space-y-8">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-6"
              >
                <div className="relative w-24 h-24 shrink-0 rounded overflow-hidden border">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="font-medium text-base">{item.name}</h2>
                      <p className="text-sm text-gray-500 mt-1">
                        {item.color && `Color: ${item.color}`}{' '}
                        {item.size && `Size: ${item.size}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(idx)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <Trash size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        updateQuantity(idx, Math.max(1, item.quantity - 1))
                      }
                    >
                      <Minus size={14} />
                    </Button>
                    <span className="text-sm px-2">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => updateQuantity(idx, item.quantity + 1)}
                      disabled={
                        item.stock !== undefined && item.quantity >= item.stock
                      }
                    >
                      <Plus size={14} />
                    </Button>
                  </div>

                  <div className="text-sm text-gray-800 font-medium mt-2">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>

                  {item.stock !== undefined && item.quantity >= item.stock && (
                    <p className="text-xs text-red-500 mt-1">
                      Only {item.stock} in stock
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="border rounded-lg p-6 shadow-sm space-y-4 h-fit">
            <h3 className="text-lg font-semibold">Summary</h3>
            <div className="flex justify-between text-sm">
              <span>Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <div className="pt-4">
              <Button className="w-full bg-black text-white hover:bg-gray-900">
                Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartViewComponent;
