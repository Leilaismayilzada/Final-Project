'use client';

import { useRouter } from 'next/navigation';
import { setCookie } from 'cookies-next';
import { useMutation } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { handleLoginApi } from '@/http/api';
import { useAuthStore } from '@/store/useAuthStore';
import Link from 'next/link';
import { toast } from 'react-hot-toast';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(4, 'Too short').required('Password is required'),
});

const LoginPage = () => {
  const router = useRouter();
  const { setLoggedIn } = useAuthStore();

  const { mutate, isPending } = useMutation({
    mutationFn: (values: { email: string; password: string }) =>
      handleLoginApi('/api/auth/login', values),
    onSuccess: (data) => {
      if (data?.token) setCookie('token', data.token);
      if (data?.user) {
        setCookie('user', JSON.stringify(data.user));
        localStorage.setItem('registeredUser', JSON.stringify(data.user));
      }
      setLoggedIn(true);
      toast.success('Login successful!');
      router.push(data.user.role === 'admin' ? '/admin/dashboard' : '/');
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.message || 'Login failed. Please try again.',
      );
    },
  });

  return (
    <div className="min-h-screen bg-[#f4f1ea] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-semibold text-center mb-6 text-[#5a4633]">
          Login
        </h1>

        <Formik
          initialValues={{ email: '', password: '' }}
          validationSchema={LoginSchema}
          onSubmit={(values) => mutate(values)}
        >
          <Form className="space-y-4 bg-white p-6 rounded-lg shadow-md border border-[#e2dcd3]">
            <div>
              <Field
                name="email"
                type="email"
                placeholder="Email"
                className="w-full border border-[#e2dcd3] rounded px-3 py-2 focus:outline-none focus:border-[#8b5e3c]"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <div>
              <Field
                name="password"
                type="password"
                placeholder="Password"
                className="w-full border border-[#e2dcd3] rounded px-3 py-2 focus:outline-none focus:border-[#8b5e3c]"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#5a4633] text-white py-2 rounded hover:bg-[#3e2f22] transition"
              disabled={isPending}
            >
              {isPending ? 'Logging in...' : 'Login'}
            </button>
          </Form>
        </Formik>

        <p className="text-center text-sm mt-4 text-[#5a4633]">
          Don't have an account?{' '}
          <Link href="/register" className="underline hover:opacity-80">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
