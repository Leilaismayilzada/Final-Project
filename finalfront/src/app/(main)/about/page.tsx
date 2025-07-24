'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { useBreadcrumbStore } from '@/store/breadcrumb';
import Breadcrumb from '@/components/Breadcrumbs/Breadcrumbs';
import BrandsSection from '@/components/BrandsSection';
import AboutIntro from '@/components/AboutUsComponent';
import TestimonialSection from '@/components/AboutUsComponent/TestimonialSection';

const AboutUsPage = () => {
  const setItems = useBreadcrumbStore((state) => state.setItems);

  useEffect(() => {
    setItems([
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about-us' },
    ]);
  }, [setItems]);

  return (
    <div>
      <div className="mt-10">
        <div className="relative h-[400px] overflow-hidden rounded-lg">
          <Image
            src="https://wpbingo-adena.myshopify.com/cdn/shop/files/bg-breadcrumb.jpg?v=1729845504"
            alt="About Us Banner"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/10 z-10" />

          <div className="absolute top-40 right-20 z-20 text-white">
            <Breadcrumb />
          </div>
        </div>

        <section className="mt-12 text-gray-800 space-y-6">
          <BrandsSection />

          <AboutIntro
            title="Enhancing Your Style"
            description={
              'Together with you, enhance your temperament –\naffirm your luxurious beauty with impressive designs...'
            }
            buttonText="Shop Now"
            buttonLink="/shop"
            imageUrl="https://wpbingo-adena.myshopify.com/cdn/shop/files/about-1.jpg?v=1729738000&width=1200"
          />
          <AboutIntro
            title="Ensemble with Earrings"
            description={`Genuine gold and silver jewelry for young people, elegant design,
diverse designs help you perfect and transform your daily style
`}
            buttonText="Shop Now"
            buttonLink="/shop"
            imageUrl="https://wpbingo-adena.myshopify.com/cdn/shop/files/about-2.jpg?v=1729738000&width=1200"
            reverse
          />
          <TestimonialSection />
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;
