'use client';

import React from 'react';
import Header from './Header';
import Footer from './Footer';
import ScrollToTopButton from './ScrollToTopButton';
import '@/lib/i18n';

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>{children}</main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default MainLayout;
