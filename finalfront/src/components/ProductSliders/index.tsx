'use client';

import type { ReactNode } from 'react';
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Mousewheel, Autoplay } from 'swiper/modules';
import 'swiper/css';

interface MySliderProps {
  children: ReactNode;
  isIntro?: boolean;
  isCategory?: boolean;
  isProduct?: boolean;
}

const MySlider = ({
  children,
  isIntro = false,
  isCategory = false,
  isProduct = false,
}: MySliderProps) => {
  const childrenArray = React.Children.toArray(children);
  const slidesPerView = isCategory ? 2 : isProduct ? 4 : 1;

  return (
    <div>
      <Swiper
        modules={[Keyboard, Mousewheel, Autoplay]}
        keyboard={{ enabled: true }}
        mousewheel={{ forceToAxis: true }}
        loop={true}
        autoplay={
          isIntro
            ? {
                delay: 3000,
                disableOnInteraction: false,
              }
            : false
        }
        slidesPerView={slidesPerView}
        spaceBetween={24}
        breakpoints={{
          320: { slidesPerView: 1.2, spaceBetween: 16 },
          640: { slidesPerView: 1.5, spaceBetween: 20 },
          768: { slidesPerView: isCategory ? 2 : 2.5, spaceBetween: 24 },
          1024: { slidesPerView, spaceBetween: 32 },
        }}
      >
        {childrenArray.map((child, index) => (
          <SwiperSlide key={index} className="!px-2 max-w-[420px]">
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MySlider;
