'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { deleteCookie } from 'cookies-next';
import toast from 'react-hot-toast';
import { HandleLogoutApi } from '@/http/api';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';

const ProfilePage = () => {
  const [user, setUser] = useState<any>(null);
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    profileImage: '',
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const router = useRouter();
  const { clearCart } = useCartStore();
  const { setLoggedIn } = useAuthStore();

  useEffect(() => {
    const storedUser = localStorage.getItem('registeredUser');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser(parsed);
      setForm({ ...parsed, password: '' });
    } else {
      router.push('/register');
    }

    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (storedTheme) {
      setTheme(storedTheme);
      document.body.className =
        storedTheme === 'dark' ? 'bg-[#1e1e1e] text-white' : '';
    }
  }, []);

  const { mutate: logout, isPending } = useMutation({
    mutationFn: () => HandleLogoutApi('/api/auth/logout', {}),
    onSuccess: () => {
      localStorage.removeItem('registeredUser');
      deleteCookie('token');
      deleteCookie('user');
      clearCart();
      setLoggedIn(false);
      setUser(null);
      toast.success('Çıxış edildi');
      router.push('/login');
    },
    onError: (error: any) => {
      console.error('Logout failed:', error);
      toast.error('Çıxış zamanı xəta baş verdi');
    },
  });

  const handleUpdate = () => {
    const updated = {
      name: form.name,
      email: form.email,
      profileImage: form.profileImage,
    };
    localStorage.setItem('registeredUser', JSON.stringify(updated));
    setUser(updated);
    setEditMode(false);
    toast.success('Məlumatlar yeniləndi');
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.body.className =
      newTheme === 'dark' ? 'bg-[#1e1e1e] text-white' : '';
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, profileImage: reader.result as string }));
    };
  };

  if (!user) return null;

  return (
    <div className="max-w-md mx-auto mt-12 bg-[#fdf7f2] p-6 rounded-xl border border-[#e7d9cc]">
      <div className="flex flex-col items-center mb-6">
        <div className="w-24 h-24 rounded-full border-4 border-[#800020] overflow-hidden mb-3">
          <img
            src={form.profileImage || '/default-avatar.jpg'}
            alt="Profile"
            className="object-cover w-full h-full"
          />
        </div>

        {editMode && (
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="mb-4"
          />
        )}

        {editMode ? (
          <>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full mb-2 border px-3 py-2 rounded"
            />
            <input
              type="email"
              value={form.email}
              onChange={(e) =>
                setForm((p) => ({ ...p, email: e.target.value }))
              }
              className="w-full mb-2 border px-3 py-2 rounded"
            />
            <input
              type="password"
              placeholder="Change Password"
              value={form.password}
              onChange={(e) =>
                setForm((p) => ({ ...p, password: e.target.value }))
              }
              className="w-full mb-4 border px-3 py-2 rounded"
            />
            <button
              onClick={handleUpdate}
              className="w-full bg-[#800020] text-white py-2 rounded-md hover:bg-[#5a0015] mb-2"
            >
              Save Changes
            </button>
            <button
              onClick={() => setEditMode(false)}
              className="w-full bg-gray-400 text-white py-2 rounded-md"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-1">{user.name}</h2>
            <p className="text-gray-600">{user.email}</p>
            <button
              onClick={() => setEditMode(true)}
              className="w-full mt-4 bg-[#5a4633] text-white py-2 rounded-md hover:bg-[#3e2f22]"
            >
              Edit Profile
            </button>
          </>
        )}

        <button
          onClick={handleThemeToggle}
          className="w-full mt-3 bg-[#3e2f22] text-white py-2 rounded-md hover:bg-[#2a1e15]"
        >
          Toggle {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <button
          onClick={() => logout()}
          className="w-full mt-3 bg-[#5a0015] text-white py-2 rounded-md hover:bg-[#33000b]"
        >
          {isPending ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
