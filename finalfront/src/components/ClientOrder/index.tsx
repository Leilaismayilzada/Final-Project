'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import Image from 'next/image';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { OrderTracker } from './OrderTracker';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { getCookie } from 'cookies-next';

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
  const [openTrackerId, setOpenTrackerId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = getCookie('token');
    const userCookie = getCookie('user');
    const userId = userCookie ? JSON.parse(userCookie as string)?.id : 'guest';

    if (!token || !userId) {
      router.push('/login');
      return;
    }

    const fetchUserOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/orders/user/${userId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setOrders(res.data.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      }
    };

    fetchUserOrders();
  }, [router]);

  const downloadReceipt = async (orderId: string) => {
    const receiptEl = document.getElementById(`receipt-${orderId}`);
    if (!receiptEl) return;

    receiptEl.style.display = 'block';

    const canvas = await html2canvas(receiptEl, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`order-${orderId}.pdf`);

    receiptEl.style.display = 'none';
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold text-center text-[#7c5c42] mb-10">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500">You have no orders yet.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="mb-8 border border-gray-200 rounded-xl shadow-sm overflow-hidden"
          >
            <div className="bg-[#7c5c42] text-white px-6 py-4 flex justify-between items-center">
              <div>
                <h2 className="font-semibold text-lg">
                  Order #{order._id.slice(-6)}
                </h2>
                <p className="text-sm opacity-90">
                  {new Date(order.createdAt).toLocaleDateString()} –{' '}
                  {new Date(order.createdAt).toLocaleTimeString()}
                </p>
              </div>
              <div className="text-right">
                <span
                  className={`inline-block text-xs px-2 py-1 rounded-full ${
                    order.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : order.status === 'confirmed'
                        ? 'bg-amber-100 text-amber-800'
                        : order.status === 'shipped'
                          ? 'bg-orange-100 text-orange-800'
                          : order.status === 'delivered'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {order.status.toUpperCase()}
                </span>
                <p className="font-bold text-xl mt-1">${order.totalPrice}</p>
              </div>
            </div>

            <div className="bg-white px-6 py-4">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 py-3 border-b last:border-b-0"
                >
                  <Image
                    src={item.imageUrl || '/no-image.png'}
                    alt={item.name}
                    width={60}
                    height={60}
                    className="rounded-md border object-cover"
                  />
                  <div className="text-sm">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-gray-600">
                      Qty: {item.quantity} × ${item.price}
                    </p>
                    <p className="text-xs text-gray-400">
                      {item.color && `Color: ${item.color}`}{' '}
                      {item.size && `| Size: ${item.size}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#fdfaf5] px-6 py-4 flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm text-[#5c4532]">
                <div>
                  <p className="font-semibold">
                    {order.shippingAddress.fullName}
                  </p>
                  <p>{order.shippingAddress.phone}</p>
                  <p>
                    {order.shippingAddress.address},{' '}
                    {order.shippingAddress.city}
                  </p>
                </div>

                <div className="flex gap-2 mt-4 sm:mt-0 sm:self-end">
                  <button
                    className="bg-[#a47551] text-white px-4 py-2 text-xs rounded hover:bg-[#8b5e3c] transition"
                    onClick={() =>
                      setOpenTrackerId(
                        openTrackerId === order._id ? null : order._id,
                      )
                    }
                  >
                    {openTrackerId === order._id ? 'Hide ▲' : 'Track ▼'}
                  </button>
                  <button
                    className="bg-white border border-[#bfa38a] text-[#5c4532] px-3 py-1 text-xs rounded hover:bg-[#f3ede7] transition"
                    onClick={() => downloadReceipt(order._id)}
                  >
                    Download Receipt
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {openTrackerId === order._id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-[#d6c1ad] rounded-md p-4"
                  >
                    <OrderTracker currentStatus={order.status} />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Hidden receipt for PDF */}
              <div id={`receipt-${order._id}`} className="hidden">
                <h2>Order Receipt</h2>
                <p>Order ID: #{order._id}</p>
                <p>Total: ${order.totalPrice}</p>
                <p>Status: {order.status}</p>
                <p>Customer: {order.shippingAddress.fullName}</p>
                <p>
                  Address: {order.shippingAddress.address},{' '}
                  {order.shippingAddress.city}
                </p>
                {order.items.map((item, i) => (
                  <div key={i}>
                    <p>
                      {item.name} – {item.quantity} × ${item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrdersPage;
