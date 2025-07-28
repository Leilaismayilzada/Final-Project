// app/login/page.tsx
'use client';

import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { setCookie } from 'cookies-next';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const LoginPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const { mutate, isPending } = useMutation({
    mutationFn: (data: any) =>
      axios.post('/login', data).then((res) => res.data),
    onSuccess: (data) => {
      setCookie('token', data.token);
      setCookie('user', JSON.stringify(data.user));
      router.push('/');
    },
    onError: (err: any) => {
      setError(err.response?.data?.message || 'Email və ya şifrə yalnışdır');
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value.trim() });
    setError('');
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!form.email.includes('@') || form.password.length < 6) {
          setError('Please enter a valid email and password (min 6 chars)');
          return;
        }
        mutate(form);
      }}
      className="space-y-4 max-w-md mx-auto mt-20"
    >
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="input"
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Şifrə"
        required
        className="input"
        onChange={handleChange}
      />
      <button type="submit" className="btn w-full" disabled={isPending}>
        {isPending ? 'Giriş edilir...' : 'Daxil ol'}
      </button>
    </form>
  );
};

export default LoginPage;
