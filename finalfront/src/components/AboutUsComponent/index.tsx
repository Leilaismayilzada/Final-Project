'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface AboutIntroProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  imageUrl: string;
  reverse?: boolean;
}

const AboutIntro: React.FC<AboutIntroProps> = ({
  title,
  description,
  buttonText,
  buttonLink,
  imageUrl,
  reverse = false,
}) => {
  return (
    <section
      className={`flex flex-col md:flex-row ${
        reverse ? 'md:flex-row-reverse' : ''
      } items-stretch w-full overflow-hidden`}
    >
      <div className="flex-1 h-full flex items-center justify-center p-10 bg-white">
        <div className="space-y-6 max-w-md">
          <h2 className="text-4xl md:text-5xl font-extralight leading-snug">
            {title}
          </h2>
          <p className="text-gray-700 text-lg whitespace-pre-line">
            {description}
          </p>
          <Link
            href={buttonLink}
            className="inline-block border border-black px-7 py-3 text-sm font-medium hover:bg-[#63512d] hover:text-white transition"
          >
            {buttonText}
          </Link>
        </div>
      </div>
      <div className="relative flex-1 h-[590px]">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
};

export default AboutIntro;
