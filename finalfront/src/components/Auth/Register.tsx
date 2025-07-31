'use client';

import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import { useState } from 'react';
import { createApiData } from '@/http/api';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Too short').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
});

const RegisterPage = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { mutate } = useMutation({
    mutationFn: (data: any) =>
      createApiData('/api/auth/register', data).then((res) => res.data),
    onSuccess: (_, variables) => {
      const file = variables.get('profileImage') as File;
      const name = variables.get('name') as string;
      const email = variables.get('email') as string;

      if (file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
          const base64 = reader.result as string;
          localStorage.setItem(
            'registeredUser',
            JSON.stringify({ name, email, profileImage: base64 }),
          );
          toast.success('Registration successful!');
          setTimeout(() => router.push('/login'), 1200);
        };
      } else {
        localStorage.setItem(
          'registeredUser',
          JSON.stringify({ name, email, profileImage: '' }),
        );
        toast.success('Registration successful!');
        setTimeout(() => router.push('/login'), 1200);
      }
    },
    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || 'Registration failed. Try again.',
      );
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f6f1ea] px-4">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="w-full max-w-sm bg-white shadow-lg rounded-lg p-6 border border-[#c9b9a5]">
        <h1 className="text-2xl font-semibold text-center text-[#5a4633] mb-6">
          Create Account
        </h1>

        <Formik
          initialValues={{
            name: '',
            email: '',
            password: '',
            profileImage: null,
          }}
          validationSchema={RegisterSchema}
          onSubmit={(values) => {
            setIsSubmitting(true);
            const formData = new FormData();
            formData.append('name', values.name);
            formData.append('email', values.email);
            formData.append('password', values.password);
            if (values.profileImage) {
              formData.append('profileImage', values.profileImage);
            }
            mutate(formData);
          }}
        >
          {({ setFieldValue }) => (
            <Form className="space-y-4">
              <div>
                <Field
                  name="name"
                  placeholder="Full Name"
                  className="w-full border border-[#d8c5b0] rounded px-3 py-2 focus:outline-none focus:border-[#5a4633]"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <Field
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full border border-[#d8c5b0] rounded px-3 py-2 focus:outline-none focus:border-[#5a4633]"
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
                  className="w-full border border-[#d8c5b0] rounded px-3 py-2 focus:outline-none focus:border-[#5a4633]"
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="text-red-500 text-sm mt-1"
                />
              </div>

              <div>
                <label className="text-sm text-[#5a4633] font-medium">
                  Profile Image
                </label>
                <input
                  name="profileImage"
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setFieldValue('profileImage', e.currentTarget.files?.[0])
                  }
                  className="mt-1 block w-full text-sm text-[#5a4633] file:mr-4 file:py-1 file:px-3 file:border file:rounded file:border-[#d8c5b0] file:bg-[#f3ede6] file:text-[#5a4633] hover:file:bg-[#e3d6c5]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#5a4633] text-white py-2 rounded hover:bg-[#3e2f22] transition"
              >
                {isSubmitting ? 'Registering...' : 'Register'}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default RegisterPage;
