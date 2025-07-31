'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import clsx from 'clsx';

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
  payment?: {
    customer_email: string;
    payment_status: string;
    amount_total: number;
    currency: string;
    card_brand?: string;
    card_last4?: string;
  };
}

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:3000/admin/order');
      setOrders(res.data.data);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      await axios.patch(`http://localhost:3000/admin/order/${id}/status`, {
        status: newStatus,
      });
      fetchOrders();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const statusOptions = [
    { value: 'pending', label: 'Pending' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'completed', label: 'Delivered' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 bg-[#fdfaf6] min-h-screen">
      <h1 className="text-3xl font-semibold mb-6 text-[#5c4033]">
        Orders Management
      </h1>

      <div className="overflow-x-auto rounded-md shadow-md border border-[#e4d5c7]">
        <table className="min-w-full text-sm text-[#5c4033]">
          <thead className="bg-[#e9e2d0] text-left">
            <tr>
              <th className="p-3">Customer</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Address</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Items</th>
              <th className="p-3">Change Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-t border-[#e6dbce]">
                <td className="p-3">{order.shippingAddress?.fullName}</td>
                <td className="p-3">{order.shippingAddress?.phone}</td>
                <td className="p-3">
                  {order.shippingAddress?.address},{' '}
                  {order.shippingAddress?.city}
                </td>
                <td className="p-3">${order.totalPrice.toFixed(2)}</td>
                <td className="p-3 capitalize font-medium">{order.status}</td>
                <td className="p-3">
                  {order.payment ? (
                    <div>
                      <p className="font-medium">
                        {order.payment.payment_status}
                      </p>
                      <p>
                        {(order.payment.amount_total / 100).toFixed(2)}{' '}
                        {order.payment.currency.toUpperCase()}
                      </p>
                      <p className="text-xs text-[#5c4033]">
                        💳 {order.payment.card_brand?.toUpperCase()} ••••
                        {order.payment.card_last4}
                      </p>
                    </div>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="p-3">
                  <ul className="list-disc pl-4 text-xs space-y-1">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.name} – {item.quantity} × ${item.price} –{' '}
                        {item.color || '-'} / {item.size || '-'}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="p-3 text-xs">
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                    className={clsx(
                      'w-full px-2 py-1 rounded font-semibold text-center text-white',
                      {
                        'bg-[#bfa06e]': order.status === 'pending',
                        'bg-[#8b5e3c]': order.status === 'confirmed',
                        'bg-[#a47148]': order.status === 'shipped',
                        'bg-[#6b8e23]': order.status === 'completed',
                        'bg-[#b22222]': order.status === 'cancelled',
                      },
                    )}
                  >
                    {statusOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="text-[#5c4033]"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrdersPage;
