'use client';

import { useCartStore } from '@/store/useCartStore';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';

const CheckoutPage = () => {
  const { items, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    phone: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.fullName || !form.address || !form.city || !form.phone) {
      alert('Bütün xanalari doldurun');
      return;
    }

    try {
      await axios.post('http://localhost:3000/admin/order', {
        userId: 'guest',
        shippingAddress: form,
        totalPrice: subtotal,
        items: items.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          color: item.color,
          size: item.size,
          imageUrl: item.imageUrl,
        })),
      });

      clearCart();
      router.push('/thank-you');
    } catch (err) {
      alert('Sifariş göndərilmədi');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6">Checkout</h2>

      <div className="space-y-4">
        <input
          name="fullName"
          placeholder="Ad Soyad"
          value={form.fullName}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="address"
          placeholder="Ünvan"
          value={form.address}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="city"
          placeholder="Şəhər"
          value={form.city}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          name="phone"
          placeholder="Telefon"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <div className="flex justify-between mt-4">
          <span className="font-medium">Cəmi:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <Button className="w-full bg-black text-white" onClick={handleSubmit}>
          Sifarişi tamamla
        </Button>
      </div>
    </div>
  );
};

export default CheckoutPage;
