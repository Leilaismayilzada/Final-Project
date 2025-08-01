'use client';

import React, { useMemo } from 'react';
import { Drawer } from 'vaul';
import { Button } from '@/components/ui/button';
import { X, Trash, Plus, Minus } from 'lucide-react';
import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ open, onClose }) => {
  const { items, updateQuantity, removeItem } = useCartStore();
  const { isLoggedIn } = useAuthStore();
  const router = useRouter();

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => {
      const price = item.price ?? 0;
      return total + price * item.quantity;
    }, 0);
  }, [items]);

  const handleCheckout = () => {
    onClose();
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      router.push('/checkout');
    }
  };

  const handleViewCart = () => {
    onClose();
    if (!isLoggedIn) {
      router.push('/login');
    } else {
      router.push('/cart');
    }
  };

  return (
    <Drawer.Root open={open} onClose={onClose} direction="right">
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-40" />
        <Drawer.Content className="fixed right-0 top-0 h-full w-[400px] bg-white shadow-2xl z-50 flex flex-col animate-slide-in">
          <div className="p-6 border-b flex justify-between items-center">
            <h2 className="text-lg font-semibold">Shopping Cart</h2>
            <Button variant="ghost" onClick={onClose}>
              <X />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <p className="text-gray-500 text-center mt-10">
                Your cart is currently empty
              </p>
            ) : (
              <div className="space-y-6">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="relative w-16 h-16 shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="rounded object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.quantity} × $
                        {item.price ? item.price.toFixed(2) : '0.00'}
                      </p>
                      {(item.color || item.size) && (
                        <p className="text-xs text-gray-400 mt-1">
                          {item.color && <span>Color: {item.color} </span>}
                          {item.size && <span>Size: {item.size}</span>}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() =>
                            updateQuantity(idx, Math.max(1, item.quantity - 1))
                          }
                        >
                          <Minus size={14} />
                        </Button>

                        <span className="px-2 text-sm">{item.quantity}</span>

                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                          disabled={
                            item.stock !== undefined &&
                            item.quantity >= item.stock
                          }
                        >
                          <Plus size={14} />
                        </Button>

                        <button
                          onClick={() => removeItem(idx)}
                          className="ml-auto text-red-500 hover:text-red-700"
                        >
                          <Trash size={18} />
                        </button>
                      </div>

                      {item.stock !== undefined &&
                        item.quantity >= item.stock && (
                          <p className="text-xs text-red-500 mt-1">
                            Maximum stock reached
                          </p>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 border-t">
            <div className="flex justify-between items-center mb-4">
              <span className="text-base font-medium">Subtotal</span>
              <span className="text-base font-bold">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <Button
              className="w-full bg-black text-white hover:bg-gray-900"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </Button>
            <Button
              variant="outline"
              className="w-full mt-2"
              onClick={handleViewCart}
            >
              View Full Cart
            </Button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
};

export default CartDrawer;
