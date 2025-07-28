'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import { OrderTracker } from './OrderTracker';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface Order {
  _id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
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
    imageUrl?: string;
  }[];
}

const MyOrdersPage = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const userId = 'guest';

  const fetchUserOrders = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/orders/user/${userId}`,
      );
      setOrders(res.data.data);
    } catch (error) {
      console.error('Sifarişləri gətirə bilmədik:', error);
    }
  };

  const downloadReceipt = async (orderId: string) => {
    const receiptEl = document.getElementById(`receipt-${orderId}`);
    if (!receiptEl) return;

    receiptEl.style.display = 'block';

    const canvas = await html2canvas(receiptEl, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`sifaris-${orderId}.pdf`);

    receiptEl.style.display = 'none';
  };

  useEffect(() => {
    fetchUserOrders();
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-violet-700">
        Sifarişlərim
      </h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500">Sifariş siyahınız boşdur.</p>
      ) : (
        <div className="space-y-10">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-200 transition hover:shadow-2xl"
            >
              <div className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-6 py-4 flex justify-between items-center">
                <div>
                  <h2 className="font-semibold text-lg">
                    Sifariş #{order._id.slice(-6)}
                  </h2>
                  <p className="text-sm opacity-90">
                    {new Date(order.createdAt).toLocaleDateString()} –{' '}
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="text-right space-y-1">
                  <span
                    className={`inline-block text-xs px-2 py-1 rounded-full ${
                      order.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-800'
                        : order.status === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {order.status.toUpperCase()}
                  </span>
                  <p className="font-bold text-xl">${order.totalPrice}</p>
                </div>
              </div>

              <div className="p-6 bg-gray-50">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-4 border-b last:border-b-0 hover:bg-white transition rounded-md px-2"
                  >
                    <div className="flex items-center gap-4">
                      <Image
                        src={item.imageUrl || '/no-image.png'}
                        alt={item.name}
                        width={60}
                        height={60}
                        className="rounded-md border border-gray-300 object-cover"
                      />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Say: {item.quantity} × ${item.price}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.color && <>Rəng: {item.color} </>}
                          {item.size && <> | Ölçü: {item.size}</>}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t flex flex-col sm:flex-row sm:justify-between gap-4 bg-white">
                <div className="text-sm text-gray-600">
                  <p className="font-semibold">
                    {order.shippingAddress.fullName}
                  </p>
                  <p>{order.shippingAddress.phone}</p>
                  <p>
                    {order.shippingAddress.address},{' '}
                    {order.shippingAddress.city}
                  </p>
                </div>
                <div className="flex flex-col sm:items-end gap-2">
                  <OrderTracker currentStatus={order.status} />
                  <div className="flex gap-2">
                    <button className="bg-violet-600 text-white text-xs px-4 py-1 rounded hover:bg-violet-700 transition">
                      Sifarişi izləyin
                    </button>
                    <button
                      className="bg-gray-100 text-xs px-4 py-1 rounded hover:bg-gray-200 transition"
                      onClick={() => downloadReceipt(order._id)}
                    >
                      Qəbzi yüklə
                    </button>
                  </div>
                </div>
              </div>

              {/* Qəbz PDF üçün gizli hissə */}
              <div
                id={`receipt-${order._id}`}
                style={{ display: 'none' }}
                className="p-6 text-sm text-black bg-white"
              >
                <h2 className="text-lg font-semibold mb-2">Sifariş qəbzi</h2>
                <p>
                  <b>Sifariş ID:</b> {order._id}
                </p>
                <p>
                  <b>Tarix:</b> {new Date(order.createdAt).toLocaleString()}
                </p>
                <p>
                  <b>Status:</b> {order.status}
                </p>
                <hr className="my-2" />
                {order.items.map((item, idx) => (
                  <p key={idx}>
                    {item.name} – {item.quantity} × ${item.price} (
                    {item.color || '-'} / {item.size || '-'})
                  </p>
                ))}
                <hr className="my-2" />
                <p>
                  <b>Toplam:</b> ${order.totalPrice}
                </p>
                <p>
                  <b>Ad:</b> {order.shippingAddress.fullName}
                </p>
                <p>
                  <b>Ünvan:</b> {order.shippingAddress.address},{' '}
                  {order.shippingAddress.city}
                </p>
                <p>
                  <b>Telefon:</b> {order.shippingAddress.phone}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
