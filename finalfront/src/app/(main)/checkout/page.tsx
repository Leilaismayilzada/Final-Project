'use client';

import { useCartStore } from '@/store/useCartStore';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const CheckoutPage = () => {
  const { items, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  const [checkoutInfo, setCheckoutInfo] = useState<{
    total: string;
    discount?: string;
    coupon?: string;
    shipping?: string;
  } | null>(null);

  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Azerbaijan',
  });

  useEffect(() => {
    const data = localStorage.getItem('checkoutInfo');
    if (data) setCheckoutInfo(JSON.parse(data));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    try {
      const res = await fetch('http://localhost:3000/payment/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: {
            email: form.email,
            name: form.firstName + ' ' + form.lastName,
            address: form.address,
            city: form.city,
            postalCode: form.postalCode,
            country: form.country,
          },
          discount: checkoutInfo?.discount,
          coupon: checkoutInfo?.coupon,
          shippingMethod: checkoutInfo?.shipping,
          total: checkoutInfo?.total,
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Unable to retrieve payment link!');
      }
    } catch (err) {
      console.error('Payment error:', err);
      alert('Something went wrong during payment.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Left Side: Shipping Form */}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Contact Information</h1>
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            className="border p-3 rounded-md"
          />
          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            className="border p-3 rounded-md"
          />
        </div>
        <input
          name="address"
          placeholder="Street Address"
          value={form.address}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="border p-3 rounded-md"
          />
          <input
            name="postalCode"
            placeholder="Postal Code"
            value={form.postalCode}
            onChange={handleChange}
            className="border p-3 rounded-md"
          />
        </div>
        <input
          name="country"
          placeholder="Country"
          value={form.country}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />
      </div>

      {/* Right Side: Cart Summary */}
      <div className="border rounded-lg p-6 bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
        <ul className="divide-y">
          {items.map((item, idx) => (
            <li key={idx} className="py-4 flex gap-4 items-start">
              <div className="w-16 h-16 border overflow-hidden">
                <img
                  src={item.imageUrl || '/placeholder.png'}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-sm">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-gray-500">
                  {item.color} / {item.size} – {item.quantity} pcs
                </div>
              </div>
              <div className="text-sm font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </li>
          ))}
        </ul>

        <div className="border-t pt-4 mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>
              {checkoutInfo?.shipping === 'express' ? '$9.99' : '$4.99'}
            </span>
          </div>
          {checkoutInfo?.coupon && (
            <div className="flex justify-between text-green-700">
              <span>Coupon ({checkoutInfo.coupon})</span>
              <span>- ${checkoutInfo.discount}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-base border-t pt-2">
            <span>Total</span>
            <span>${checkoutInfo?.total || subtotal.toFixed(2)}</span>
          </div>
        </div>

        <Button
          className="w-full mt-6 bg-black text-white py-3 text-base"
          onClick={handlePayment}
        >
          Proceed to Payment
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;
