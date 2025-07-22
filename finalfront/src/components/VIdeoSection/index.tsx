"use client";
import React, { useState } from "react";
import { X } from "lucide-react";

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section
      className="relative bg-cover bg-center h-screen flex items-center justify-center text-white"
      style={{ backgroundImage: "url('/bg-video.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0" />

      {/* Play Button */}
      <button
        onClick={() => setIsVideoOpen(true)}
        className="z-20 absolute top-24 left-1/2 transform -translate-x-1/2 bg-white text-black rounded-full w-30 h-30 flex items-center justify-center shadow-lg hover:bg-[#63512d] hover:text-white transition text-3xl"
      >
        ▶
      </button>

      {/* Content */}
      <div className="relative z-10 text-center px-4 mt-36">
        <h1 className="text-xl md:text-6xl font-medium mb-4">
          Egis chain bracelet
        </h1>
        <p className="text-lg md:text-xl mb-8">
          An iconic chain to layer your way. With interlocking links, inspired
          by strong and stable.
        </p>
        <button className="border border-white px-9 py-3 hover:bg-[#63512d] hover:text-white transition duration-300 hover:border-[#63512d]">
          Shop Now
        </button>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
          <div className="relative w-full max-w-4xl aspect-video">
            <iframe
              className="w-full h-full rounded"
              src="https://www.youtube.com/embed/f0rG7XK25C0?autoplay=1"
              title="Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-2 right-2 text-white hover:text-red-400"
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
