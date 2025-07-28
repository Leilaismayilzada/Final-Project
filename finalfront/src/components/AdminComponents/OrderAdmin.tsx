// frontend/AdminOrdersPage.tsx
'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderTracker } from '../ClientOrder/OrderTracker';

interface Order {
  _id: string;
  userId: string;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    phone: string;
  };
  items: {
    name: string;
    quantity: number;
    price: number;
    color?: string;
    size?: string;
  }[];
  totalPrice: number;
  status: string;
}

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = async () => {
    const res = await axios.get('http://localhost:3000/admin/order');
    setOrders(res.data.data);
  };

  const updateStatus = async (id: string, newStatus: string) => {
    await axios.patch(`http://localhost:3000/admin/order/${id}/status`, {
      status: newStatus,
    });
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Sifarişlər</h1>
      {orders.map((order) => (
        <div
          key={order._id}
          className="border p-4 mb-6 rounded shadow-md bg-white"
        >
          <div className="mb-2">
            <p>
              <b>Ad:</b> {order.shippingAddress?.fullName || '—'}
            </p>
            <p>
              <b>Ünvan:</b> {order.shippingAddress?.address || '—'},{' '}
              {order.shippingAddress?.city || ''}
            </p>
            <p>
              <b>Telefon:</b> {order.shippingAddress?.phone || '—'}
            </p>
            <p>
              <b>Cəmi qiymət:</b> ${order.totalPrice}
            </p>
            <p>
              <b>Status:</b> {order.status}
            </p>
          </div>

          <OrderTracker currentStatus={order.status} />

          <div className="flex gap-2 mt-3">
            <button
              onClick={() => updateStatus(order._id, 'pending')}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Gözləmədə
            </button>
            <button
              onClick={() => updateStatus(order._id, 'confirmed')}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Təsdiqlə
            </button>
            <button
              onClick={() => updateStatus(order._id, 'shipped')}
              className="bg-indigo-600 text-white px-3 py-1 rounded"
            >
              Kargoya ver
            </button>
            <button
              onClick={() => updateStatus(order._id, 'completed')}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Təhvil verildi
            </button>
            <button
              onClick={() => updateStatus(order._id, 'cancelled')}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Ləğv et
            </button>
          </div>

          <div className="mt-4">
            <p>
              <b>Məhsullar:</b>
            </p>
            <ul className="list-disc pl-6">
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} — {item.quantity} ədəd × ${item.price} — Rəng:{' '}
                  {item.color || '-'} — Ölçü: {item.size || '-'}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminOrdersPage;
