'use client';

import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const RegisterPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const { mutate, isPending } = useMutation({
    mutationFn: (data: any) =>
      axios.post('/api/auth/register', data).then((res) => res.data),
    onSuccess: () => {
      alert('Qeydiyyat uğurludur, daxil olun');
      router.push('/login');
    },
    onError: () => alert('Email artıq istifadə olunur'),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutate(form);
      }}
      className="space-y-4 max-w-md mx-auto mt-20"
    >
      <input
        type="text"
        name="name"
        placeholder="Adınız"
        required
        className="input"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        required
        className="input"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        type="password"
        name="password"
        placeholder="Şifrə"
        required
        className="input"
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button type="submit" className="btn w-full">
        {isPending ? 'Göndərilir...' : 'Qeydiyyatdan keç'}
      </button>
    </form>
  );
};

export default RegisterPage;
