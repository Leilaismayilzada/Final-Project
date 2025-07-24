'use client';

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { getApi } from '@/http/api';
import { QUERY_KEYS_BRANDS } from '@/http/queryKeys';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

const BrandsSection = () => {
  const {
    data: brands,
    isLoading,
    isError,
  } = useQuery({
    queryKey: [QUERY_KEYS_BRANDS.getBrands],
    queryFn: () => getApi('/api/brands').then((res) => res?.data),
  });

  if (isLoading)
    return <div className="text-center py-10">Loading brands...</div>;
  if (isError)
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load brands.
      </div>
    );

  return (
    <section className="bg-white py-8 w-full">
      <div className="max-w-7xl mx-auto px-4">
        <div className="block md:hidden">
          <Swiper
            slidesPerView={2}
            spaceBetween={16}
            breakpoints={{
              480: { slidesPerView: 3 },
            }}
          >
            {brands?.map((brand: any) => (
              <SwiperSlide key={brand._id}>
                <div className="flex items-center justify-center h-[60px] px-4">
                  <img
                    src={brand.imageUrl}
                    alt={brand.name}
                    className="max-h-full object-contain transition duration-300 hover:scale-105"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="hidden md:grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-5 gap-4">
          {brands?.map((brand: any) => (
            <div
              key={brand._id}
              className="flex items-center justify-center h-[60px]"
            >
              <img
                src={brand.imageUrl}
                alt={brand.name}
                className="max-h-full object-contain transition duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
