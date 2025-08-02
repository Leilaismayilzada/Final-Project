'use client';

import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import Image from 'next/image';
import { Minus, Plus, Trash } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { validateCouponApi } from '@/http/api';

const CartViewComponent = () => {
  const { items, updateQuantity, removeItem } = useCartStore();
  const { isLoggedIn } = useAuthStore();
  const router = useRouter();
  const [coupon, setCoupon] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>(
    'standard',
  );

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const shippingCost = shippingMethod === 'express' ? 9.99 : 4.99;
  const discount = subtotal * (discountPercent / 100);
  const total = subtotal + shippingCost - discount;

  const handleApplyCoupon = async () => {
    setCouponLoading(true);
    try {
      const data = await validateCouponApi(coupon);
      setAppliedCoupon(coupon);
      setDiscountPercent(data.discountPercent);
      setCouponError('');
    } catch (err) {
      setAppliedCoupon(null);
      setDiscountPercent(0);
      setCouponError('Invalid coupon code');
    } finally {
      setCouponLoading(false);
    }
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      router.push('/login');
      return;
    }

    const checkoutData = {
      total: total.toFixed(2),
      shipping: shippingMethod,
      coupon: appliedCoupon,
      discount: discount.toFixed(2),
    };

    localStorage.setItem('checkoutInfo', JSON.stringify(checkoutData));
    localStorage.setItem('orderItems', JSON.stringify(items));

    router.push('/checkout');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center text-gray-500 text-lg py-20">
          🛒 Your cart is currently empty.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b pb-6"
              >
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded overflow-hidden border shrink-0">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h2 className="text-lg font-medium">{item.name}</h2>
                      <p className="text-sm text-muted-foreground mt-1">
                        {item.color && `Color: ${item.color}`}{' '}
                        {item.size && ` | Size: ${item.size}`}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(idx)}
                      className="text-gray-400 hover:text-red-600 transition"
                    >
                      <Trash size={18} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mt-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        updateQuantity(idx, Math.max(1, item.quantity - 1))
                      }
                    >
                      <Minus size={16} />
                    </Button>
                    <span className="text-base px-2">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => updateQuantity(idx, item.quantity + 1)}
                      disabled={
                        item.stock !== undefined && item.quantity >= item.stock
                      }
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                  <div className="mt-2 text-base font-semibold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit border rounded-lg shadow-sm p-6 space-y-4 bg-white">
            <h3 className="text-xl font-semibold border-b pb-2">
              Order Summary
            </h3>
            <div className="flex justify-between text-base text-gray-700">
              <span>Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>

            <div className="pt-4">
              <label className="text-sm font-medium block mb-1">
                Coupon Code
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value.toUpperCase())}
                  className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
                  placeholder="Enter coupon code"
                />
                <Button
                  variant="outline"
                  onClick={handleApplyCoupon}
                  disabled={couponLoading}
                >
                  {couponLoading ? 'Checking...' : 'Apply'}
                </Button>
              </div>
              {appliedCoupon && (
                <p className="text-sm text-green-600 mt-1">
                  Coupon {appliedCoupon} applied: {discountPercent}% off
                </p>
              )}
              {couponError && (
                <p className="text-sm text-red-600 mt-1">{couponError}</p>
              )}
            </div>

            <div className="pt-4">
              <label className="text-sm font-medium block mb-1">
                Shipping Method
              </label>
              <select
                value={shippingMethod}
                onChange={(e) =>
                  setShippingMethod(e.target.value as 'standard' | 'express')
                }
                className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
              >
                <option value="standard">Standard - $4.99 (3–5 days)</option>
                <option value="express">Express - $9.99 (1–2 days)</option>
              </select>
            </div>

            <div className="flex justify-between text-sm text-gray-700 pt-2">
              <span>Shipping</span>
              <span>${shippingCost.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm text-green-700">
                <span>Discount</span>
                <span>- ${discount.toFixed(2)}</span>
              </div>
            )}

            <div className="flex justify-between text-lg font-semibold pt-4 border-t mt-4">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="pt-4">
              <Button
                className="w-full bg-black hover:bg-gray-900 text-white"
                onClick={handleCheckout}
              >
                Proceed to Checkout
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartViewComponent;
