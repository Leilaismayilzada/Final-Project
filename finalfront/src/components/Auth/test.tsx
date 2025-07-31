'use client';

import { useRouter } from 'next/navigation';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast, { Toaster } from 'react-hot-toast';
import { useState } from 'react';

const RegisterSchema = Yup.object().shape({
  name: Yup.string().min(2, 'Too short').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
});

const RegisterPage = () => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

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

            const handleFinish = (profileImageBase64: string) => {
              const userInfo = {
                name: values.name,
                email: values.email,
                profileImage: profileImageBase64,
              };

              localStorage.setItem('registeredUser', JSON.stringify(userInfo));
              toast.success('Registration successful!');
              setTimeout(() => router.push('/profile'), 1000);
            };

            if (values.profileImage) {
              const reader = new FileReader();
              reader.readAsDataURL(values.profileImage);
              reader.onloadend = () => {
                handleFinish(reader.result as string);
              };
            } else {
              handleFinish('');
            }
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
