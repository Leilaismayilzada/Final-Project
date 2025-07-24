'use client';
import React, { useState } from 'react';
import { X } from 'lucide-react';

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative h-[800px]  overflow-hidden mt-20">
      <img
        src="/bg-video.jpg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute inset-0 z-10" />
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-white text-center px-4">
        <button
          onClick={() => setIsVideoOpen(true)}
          className="mb-6 bg-white text-black rounded-full w-20 h-20 flex items-center justify-center text-3xl hover:bg-[#63512d] hover:text-white transition"
        >
          ▶
        </button>
        <h1 className="text-2xl md:text-5xl font-semibold mb-4">
          Egis chain bracelet
        </h1>
        <p className="text-sm md:text-lg mb-6 max-w-xl">
          An iconic chain to layer your way. With interlocking links, inspired
          by strong and stable.
        </p>
        <button className="border border-white px-6 py-3 hover:bg-[#63512d] hover:text-white transition duration-300 hover:border-[#63512d]">
          Shop Now
        </button>
      </div>
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
          <div className="relative w-full max-w-4xl aspect-video">
            <iframe
              className="w-full h-full rounded"
              src="https://www.youtube.com/embed/oMhWFb6wIzM"
              title="Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-2 right-2 text-white hover:text-[#63512d]"
            >
              <X size={30} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
