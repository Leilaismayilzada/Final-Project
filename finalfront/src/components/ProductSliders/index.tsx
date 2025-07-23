"use client";

import React, { ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard, Mousewheel, Autoplay } from "swiper/modules";

import "swiper/css";
import styles from "./style.module.scss";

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
  const slidesPerView = isCategory ? 5 : isProduct ? 4 : 1; // Daha iri görünüş üçün 3

  return (
    <div className={styles.mySwiper}>
      <Swiper
        className={styles.swiperContainer}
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
        spaceBetween={0} // Boşluq
        breakpoints={{
          320: { slidesPerView: 1.2, spaceBetween: 12 },
          640: { slidesPerView: 1.8, spaceBetween: 16 },
          768: { slidesPerView: isProduct ? 2.5 : 2, spaceBetween: 20 },
          1024: { slidesPerView, spaceBetween: 24 },
        }}
      >
        {childrenArray.map((child, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MySlider;
