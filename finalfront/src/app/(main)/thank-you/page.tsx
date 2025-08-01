'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCookie } from 'cookies-next';

import { useCartStore } from '@/store/useCartStore';

const ThankYouPage = () => {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [orderCreated, setOrderCreated] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const { items, clearCart } = useCartStore(); // Zustand cart

  useEffect(() => {
    const fetchSession = async () => {
      if (!sessionId) return;

      try {
        const res = await fetch(
          `http://localhost:3000/payment/session/${sessionId}`,
        );
        const data = await res.json();
        const session = data.session;
        const card = session.payment_intent?.payment_method?.card;
        setSession(session);

        // userId localStorage/cookie-dən
        const userCookie = getCookie('user');
        const userId = userCookie
          ? JSON.parse(userCookie.toString())?.id
          : 'guest';

        const checkoutInfo = localStorage.getItem('checkoutInfo');
        const orderItems = localStorage.getItem('orderItems');

        if (!checkoutInfo || !orderItems) return;

        const parsedInfo = JSON.parse(checkoutInfo);
        const parsedItems = JSON.parse(orderItems);

        // ✅ 1. ORDER YARAT
        const orderPayload = {
          userId,
          shippingAddress: {
            fullName: parsedInfo.fullName,
            address: parsedInfo.address,
            city: parsedInfo.city,
            phone: parsedInfo.phone || '—',
          },
          items: parsedItems,
          totalPrice: session.amount_total / 100,
          status: 'confirmed',
          payment: {
            customer_email: session.customer_email,
            payment_status: session.payment_status,
            amount_total: session.amount_total,
            currency: session.currency,
            card_brand: card?.brand || '',
            card_last4: card?.last4 || '',
          },
        };

        const resOrder = await fetch('http://localhost:3000/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(orderPayload),
        });

        const createdOrder = await resOrder.json();
        if (resOrder.ok) {
          setOrderCreated(true);
          setOrderId(createdOrder?.data?._id || null);
          localStorage.removeItem('checkoutInfo');
          localStorage.removeItem('orderItems');
        }

        // ✅ 2. STOK AZALT + CART TƏMİZLƏ
        await fetch('http://localhost:3000/orders/stock-update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userId, items: parsedItems }),
        });

        clearCart(); // Zustand frontend cart sıfırlanır
      } catch (err) {
        console.error('Thank you page error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchSession();
  }, [sessionId, clearCart]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600 text-lg">Loading your order...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h1 className="text-2xl sm:text-3xl font-bold text-green-600 text-center mb-2">
          Payment Successful ✅
        </h1>
        <p className="text-center text-gray-600 mb-4">
          Thank you! Your order has been placed.
        </p>

        {orderId && (
          <p className="text-center text-sm text-gray-500 mb-6">
            <span className="font-medium">Order ID:</span> #{orderId}
          </p>
        )}

        {session && (
          <div className="space-y-4 border-t border-gray-100 pt-6">
            <h2 className="text-lg font-semibold text-gray-800">
              💳 Payment Details
            </h2>
            <div className="text-sm text-gray-700 space-y-1">
              <p>
                <strong>Email:</strong> {session.customer_email}
              </p>
              <p>
                <strong>Status:</strong> {session.payment_status}
              </p>
              <p>
                <strong>Amount:</strong>{' '}
                {(session.amount_total / 100).toFixed(2)}{' '}
                {session.currency.toUpperCase()}
              </p>
              <p>
                <strong>Card:</strong>{' '}
                {session.payment_intent?.payment_method?.card?.brand?.toUpperCase()}{' '}
                ••••{session.payment_intent?.payment_method?.card?.last4}
              </p>
            </div>
          </div>
        )}

        {orderCreated && (
          <p className="mt-6 text-sm text-center text-green-600 font-medium">
            ✅ Your order has been added to the system.
          </p>
        )}

        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
