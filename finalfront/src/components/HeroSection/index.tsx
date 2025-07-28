'use client';

import Image from 'next/image';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const heroData = [
  {
    id: 1,
    title: 'Sparkle and Shine with Dazzling Jewelry',
    subtitle: 'Radiant Glamour',
    image:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/slider1-3.jpg?v=1729588752',
    button: 'Shop Now',
  },
  {
    id: 2,
    title: 'Elegant & Timeless Pieces',
    subtitle: 'New Arrivals',
    image:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/slider1-1.jpg?v=1729588751',
    button: 'Explore Collection',
  },
  {
    id: 3,
    title: 'Luxury in Every Detail',
    subtitle: 'Premium Quality',
    image:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/slider1-2.jpg?v=1729588752',
    button: 'Discover More',
  },
];

const HeroSectionSlider = () => {
  return (
    <Swiper
      modules={[Autoplay, Pagination, EffectFade]}
      autoplay={{ delay: 5000 }}
      effect="fade"
      pagination={{ clickable: true }}
      loop={true}
      className="w-full"
    >
      {heroData.map((item) => (
        <SwiperSlide key={item.id}>
          <section className="relative h-[500px] md:h-[600px] lg:h-[700px] w-full">
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              priority
            />

            <div className="absolute inset-0 bg-black/10 z-10" />

            <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-12 lg:px-20 text-white max-w-[500px]">
              <p className="text-xs sm:text-sm tracking-wide mb-2">
                {item.subtitle}
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight mb-6">
                {item.title}
              </h1>
              <button className="border border-white text-white px-6 py-2 text-xs sm:text-sm hover:bg-white hover:text-black transition w-max">
                {item.button}
              </button>
            </div>
          </section>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroSectionSlider;
