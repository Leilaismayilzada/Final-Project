'use client';

import { useEffect, useMemo, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';

const CheckoutPage = () => {
  const router = useRouter();
  const { items } = useCartStore();

  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Azerbaijan',
  });

  const [checkoutInfo, setCheckoutInfo] = useState<any>(null);

  useEffect(() => {
    const info = localStorage.getItem('checkoutInfo');
    if (info) {
      setCheckoutInfo(JSON.parse(info));
    }
  }, []);

  const subtotal = useMemo(() => {
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [items]);

  const shippingCost = checkoutInfo?.shipping === 'express' ? 9.99 : 4.99;

  const discount = parseFloat(checkoutInfo?.discount || '0');
  const total = subtotal + shippingCost - discount;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async () => {
    // Əgər form məlumatları boşdursa xəbərdarlıq et
    if (!form.firstName || !form.lastName || !form.email || !form.address) {
      alert('Please fill in all required fields.');
      return;
    }

    const fullName = `${form.firstName} ${form.lastName}`.trim();

    console.log('Form data:', form);
    console.log('Full name:', fullName);

    const payload = {
      ...checkoutInfo,
      fullName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      city: form.city,
      postalCode: form.postalCode,
      country: form.country,
      total: total.toFixed(2),
    };

    localStorage.setItem('checkoutInfo', JSON.stringify(payload));
    localStorage.setItem('orderItems', JSON.stringify(items));

    try {
      const res = await fetch('http://localhost:3000/payment/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: {
            name: fullName,
            email: form.email,
            phone: form.phone,
            address: form.address,
            city: form.city,
            postalCode: form.postalCode,
            country: form.country,
          },
          total,
          coupon: checkoutInfo?.coupon || null,
          discount: discount || 0,
          shipping: checkoutInfo?.shipping || 'standard',
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Payment link could not be generated.');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      alert('Something went wrong during checkout.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* LEFT - FORM */}
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Shipping Information</h1>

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
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="w-full border p-3 rounded-md"
        />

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

      {/* RIGHT - SUMMARY */}
      <div className="border rounded-lg p-6 bg-gray-50">
        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
        <ul className="divide-y text-sm">
          {items.map((item, idx) => (
            <li key={idx} className="py-3 flex justify-between">
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-gray-500 text-xs">
                  {item.color} / {item.size} — {item.quantity} pcs
                </p>
              </div>
              <p className="font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </li>
          ))}
        </ul>

        <div className="border-t pt-4 mt-4 text-sm space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping ({checkoutInfo?.shipping ?? 'standard'})</span>
            <span>${shippingCost.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-green-700">
              <span>Discount ({checkoutInfo?.coupon})</span>
              <span>- ${discount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold pt-2 border-t">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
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
