'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { deleteCookie } from 'cookies-next';
import toast from 'react-hot-toast';
import { HandleLogoutApi, updateProfileApi } from '@/http/api';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const { clearCart } = useCartStore();
  const { setLoggedIn } = useAuthStore();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    profileImage: null as File | null,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('registeredUser');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        console.log('✅ User from localStorage:', parsed);
        setUser(parsed);
        setForm({
          name: parsed.name || '',
          email: parsed.email || '',
          password: '',
          profileImage: null,
        });
      } catch (err) {
        console.error('❌ JSON parse error:', err);
      }
    } else {
      toast.error('User not found. Please login again.');
      router.push('/login');
    }
  }, [router]);

  const { mutate: handleUpdate, isLoading } = useMutation({
    mutationFn: (data: FormData) => {
      if (!user?._id && !user?.id) {
        toast.error('User ID missing');
        return;
      }
      const userId = user?._id || user?.id;
      return updateProfileApi(userId, data);
    },
    onSuccess: () => {
      toast.success('Profile updated. Please log in again.');
      localStorage.removeItem('registeredUser');
      deleteCookie('login_jwt_token');
      clearCart();
      setLoggedIn(false);
      setTimeout(() => router.push('/login'), 1200);
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || 'Something went wrong.');
    },
  });

  const handleSubmit = () => {
    if (!form.name || !form.email) {
      toast.error('Name and email are required');
      return;
    }

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('email', form.email);
    if (form.password) formData.append('password', form.password);
    if (form.profileImage) formData.append('profileImage', form.profileImage);

    console.log('📤 Form submitting...');
    handleUpdate(formData);
  };

  const handleLogout = () => {
    HandleLogoutApi();
    localStorage.removeItem('registeredUser');
    deleteCookie('login_jwt_token');
    clearCart();
    setLoggedIn(false);
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#f4f0eb] flex justify-center items-center px-4">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md border border-[#dbcbbb]">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#4d362b]">
          Profile Settings
        </h2>

        <label className="block text-sm text-[#4d362b] mb-1 font-semibold">
          Full Name
        </label>
        <input
          type="text"
          className="w-full border px-3 py-2 rounded-md mb-3 border-[#d4c1ae] focus:outline-none focus:ring-2 focus:ring-[#c0a483]"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Enter your full name"
        />

        <label className="block text-sm text-[#4d362b] mb-1 font-semibold">
          Email
        </label>
        <input
          type="email"
          className="w-full border px-3 py-2 rounded-md mb-3 border-[#d4c1ae] focus:outline-none focus:ring-2 focus:ring-[#c0a483]"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="Enter your email"
        />

        <label className="block text-sm text-[#4d362b] mb-1 font-semibold">
          New Password
        </label>
        <input
          type="password"
          className="w-full border px-3 py-2 rounded-md mb-3 border-[#d4c1ae] focus:outline-none focus:ring-2 focus:ring-[#c0a483]"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Enter new password"
        />
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-[#4d362b] text-white py-2 rounded-md hover:bg-[#3c2a22] mb-2 transition"
        >
          Update Profile
        </button>

        <button
          onClick={handleLogout}
          className="w-full bg-[#aa3b3b] text-white py-2 rounded-md hover:bg-[#8f2c2c] transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
