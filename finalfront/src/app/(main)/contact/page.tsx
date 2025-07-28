'use client';

import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import { Facebook, Instagram, Twitter, X } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect } from 'react';

const Contactpage = () => {
  const setItems = useBreadcrumbStore((state) => state.setItems);

  useEffect(() => {
    setItems([
      { label: 'Home', href: '/' },
      { label: 'Contact', href: '/contact' },
    ]);
  }, [setItems]);

  return (
    <div>
      {/* Hero / Breadcrumb */}
      <div className="relative h-[300px] w-full overflow-hidden">
        <Image
          src="https://wpbingo-adena.myshopify.com/cdn/shop/files/bg-breadcrumb.jpg?v=1729845504"
          alt="Contact Banner"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/10 z-10" />
        <div className="absolute top-1/2 right-20 z-20 text-white -translate-y-1/2">
          <Breadcrumb />
        </div>
      </div>

      {/* Google Map */}
      <div className="w-full h-[500px] mt-10 px-4 md:px-10">
        <iframe
          title="Adena Store Location - San Francisco"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0193003855794!2d-122.41941568468142!3d37.77492977975939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064e7e5a3ef%3A0xf7a2d3dc93a3c6ea!2sSan%20Francisco%2C%20CA%2C%20USA!5e0!3m2!1sen!2s!4v1722018924675"
          width="100%"
          height="100%"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="border-0 rounded-md"
        ></iframe>
      </div>

      {/* Contact Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-4 md:px-10 py-16">
        {/* Contact Form */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-6">Contact Details</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Your name *"
                required
                className="border p-3 w-full text-sm"
              />
              <input
                type="email"
                placeholder="Your email *"
                required
                className="border p-3 w-full text-sm"
              />
              <input
                type="tel"
                placeholder="Phone Number *"
                required
                className="border p-3 w-full text-sm"
              />
            </div>
            <textarea
              rows={6}
              placeholder="Message"
              className="border p-3 w-full text-sm resize-none"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-[#67512c] text-white px-6 py-3 font-medium hover:bg-[#503e20] transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="bg-[#f7f4ef] p-6 rounded-md shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Get in touch</h3>

          <div className="mb-5">
            <p className="font-semibold">Address</p>
            <p className="text-sm text-gray-700">
              Tower of London, London EC3N 4AB, United Kingdom.
            </p>
          </div>

          <div className="mb-5">
            <p className="font-semibold">Phone</p>
            <p className="text-sm text-gray-700">(+84) 123 567 712</p>
          </div>

          <div className="mb-5">
            <p className="font-semibold">Email</p>
            <p className="text-sm text-gray-700">dowecoshop@gmail.com</p>
          </div>

          <div>
            <p className="font-semibold mb-2">Follow us:</p>
            <div className="flex space-x-4 text-xl">
              <span>
                <Facebook />
              </span>
              <span>
                <X />
              </span>
              <span>
                <Instagram />
              </span>
              <span>
                <Twitter />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f7f4ef] py-16 px-4 md:px-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Text Section */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-semibold mb-2">NEWSLETTER SIGN-UP</h2>
            <p className="text-sm text-gray-700">
              Get insider information about exclusive offers, events and more.
            </p>
          </div>

          {/* Input + Button */}
          <form className="flex w-full max-w-md border-b border-black">
            <input
              type="email"
              placeholder="Email address..."
              className="w-full px-3 py-2 bg-transparent outline-none text-sm"
              required
            />
            <button
              type="submit"
              className="bg-[#67512c] text-white px-6 py-2 hover:bg-[#503e20] transition text-sm"
            >
              SIGN UP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contactpage;
