import 'remixicon/fonts/remixicon.css';
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white text-black mt-10 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12 flex flex-col md:flex-row justify-between gap-10">
        <div className="flex-1 max-w-md">
          <h2 className="text-xl font-bold mb-3">NEWSLETTER SIGN-UP</h2>
          <p className="text-sm text-gray-600 mb-4">
            Get insider information about exclusive offers, events and more.
          </p>
          <div className="flex border-b border-black">
            <input
              type="email"
              placeholder="Email address..."
              className="flex-1 bg-transparent outline-none py-2 text-sm"
            />
            <button className="text-sm px-4 py-2 border border-[#63512d] hover:bg-[#63512d] hover:text-white transition">
              SIGN UP
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-sm flex-1">
          <div>
            <h4 className="font-semibold mb-3">ABOUT US</h4>
            <ul className="space-y-1 text-gray-600">
              <li>Our Shops</li>
              <li>Contact</li>
              <li>Artists</li>
              <li>Local Giving</li>
              <li>Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">CATEGORIES</h4>
            <ul className="space-y-1 text-gray-600">
              <li>New In</li>
              <li>Earrings</li>
              <li>Rings</li>
              <li>Necklace</li>
              <li>Bracelets</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">INFORMATION</h4>
            <ul className="space-y-1 text-gray-600">
              <li>Faq</li>
              <li>Size guide</li>
              <li>Shipping</li>
              <li>Order status</li>
              <li>Exchanges</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t w-full px-4 md:px-10 py-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <span>Copyright © 2024. All Rights Reserved</span>
        <div className="flex space-x-4 mt-3 md:mt-0">
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-facebook-fill"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-twitter-x-fill"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-whatsapp-line"></i>
          </button>
          <button className="w-8 h-8 border rounded-full flex items-center justify-center hover:bg-[#63512d] hover:text-white">
            <i className="ri-tiktok-fill"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
