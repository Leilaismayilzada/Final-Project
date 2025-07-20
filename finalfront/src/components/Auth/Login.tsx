"use client";
import { handleLoginApi } from "@/http/api";
import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { setCookie } from "cookies-next/client";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const { mutate, isPending } = useMutation({
    mutationKey: ["login"],
    mutationFn: async (data: any) => handleLoginApi("api/auth/login", data),
    onSuccess: (data) => {
      setCookie("token", data.token, {
        expires: new Date(Date.now() + 60 * 60 * 1000),
      });
      setCookie("user", JSON.stringify(data.user), {
        expires: new Date(Date.now() + 60 * 60 * 1000),
      });
      router.push("/admin");
    },
    onError: (err) => {
      console.error("Login failed:", err);
    },
    onSettled: () => {
      setForm({
        email: "",
        password: "",
      });
    },
  });

  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500">Sign in to continue</p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            mutate(form);
          }}
          className="space-y-6"
        >
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              onChange={handleChange}
              value={form.email}
              type="email"
              name="email"
              id="email"
              className="mt-1 block w-full outline-none py-2 px-4 rounded-md text-black border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Email"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              onChange={handleChange}
              value={form.password}
              className="mt-1 block w-full px-4 py-2 outline-none rounded-md text-black border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              placeholder="Password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full flex disabled:opacity-50 justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {isPending ? "Loading..." : "Sign In"}
          </button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              id="fingerprintBtn"
              type="button"
              className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
