'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'LUCA MORETTI - MUSICIAN',
    imageUrl:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/test-1.png?v=1729743990',
    rating: 4,
    text: 'Delighted with my recent jewelry acquisition!\nThe attention to detail and exquisite design make this piece...',
  },
  {
    name: 'LINDA - DESIGN',
    imageUrl:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/test-3.png?v=1729743990',
    rating: 5,
    text: 'Delighted with my recent jewelry acquisition!\nThe attention to detail and exquisite design make this piece...',
  },
  {
    name: 'ANN SMITH - CEO & FOUNDER',
    imageUrl:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/test-4.png?v=1729743990g',
    rating: 5,
    text: 'Delighted with my recent jewelry acquisition!\nThe attention to detail and exquisite design make this piece...',
  },
  {
    name: 'EMILY - STYLIST',
    imageUrl:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/test-1.png?v=1729743990',
    rating: 5,
    text: 'Delighted with my recent jewelry acquisition!\nThe attention to detail and exquisite design make this piece...',
  },
  {
    name: 'EMILY - STYLIST',
    imageUrl:
      'https://wpbingo-adena.myshopify.com/cdn/shop/files/test-2.png?v=1729743990',
    rating: 5,
    text: 'Delighted with my recent jewelry acquisition!\nThe attention to detail and exquisite design make this piece...',
  },
];

const TestimonialSection = () => {
  return (
    <section className="py-20 bg-white max-w-7xl mx-auto text-center">
      <h2 className="text-4xl md:text-7xl mb-12 font-extralight ">
        Testimonial
      </h2>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        breakpoints={{
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
          1280: {
            slidesPerView: 4,
          },
        }}
        className="w-full"
      >
        {testimonials.map((item, idx) => (
          <SwiperSlide key={idx}>
            <div className="flex flex-col items-center text-left px-6 mt-10">
              <Image
                src={item.imageUrl}
                alt={item.name}
                width={80}
                height={80}
                className="rounded-full mb-4"
              />
              <div className="flex mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < item.rating
                        ? 'text-black fill-black'
                        : 'text-gray-300'
                    }
                  />
                ))}
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-line mb-2">
                "{item.text}"
              </p>
              <p className="font-semibold mt-2">{item.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default TestimonialSection;
