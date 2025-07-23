"use client";

import Image from "next/image";
import React from "react";

const favourites = [
  {
    title: "Square necklace",
    imageUrl:
      "https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-4.jpg?v=1729675880",
    description:
      "The Flora Necklace is a symbol of serenity, and alignment with the pace of nature. As we…",
  },
  {
    title: "Classic earrings",
    imageUrl:
      "https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-5.jpg?v=1729675880",
    description:
      "Get the look of two piercings in one hoop. These double huggies combine one plain mini",
  },
  {
    title: "Star inclined ring",
    imageUrl:
      "https://wpbingo-adena.myshopify.com/cdn/shop/files/banner-6.jpg?v=1729675879",
    description:
      "Inspired by constellations of planets and stars found in the cosmos. This ring is…",
  },
];

const ShopOurFavourites = () => {
  return (
    <section className="bg-[#f8f5f0] py-20 px-5">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-[33px] md:text-[40px] font-medium tracking-tight mb-5 text-[#2c1b18]">
          Shop our favourites
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {favourites.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="relative w-full aspect-[3/4] overflow-hidden  shadow-sm">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title */}
              <h3 className="mt-6 text-[29px] font-normal text-[#2c1b18]">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-m text-[#2c1b18] leading-relaxed max-w-[60%] ">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopOurFavourites;
