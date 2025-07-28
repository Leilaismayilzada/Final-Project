// app/page.tsx

import BrandsSection from '@/components/BrandsSection';
import HeroSectionSlider from '@/components/HeroSection';
import MySlider from '@/components/ProductSliders';
import ShopOurFavourites from '@/components/ShopOurFavourites';
import ShopProductsCard from '@/components/ShopProducts/ShopProductsCard';
import TopTrending from '@/components/TopTrending';
import HeroSection from '@/components/VIdeoSection';
import { getApi } from '@/http/api';

const page = async () => {
  const response = await getApi('/api/mainproducts');
  const products = response?.data || [];

  return (
    <div className="max-w-7xl mx-auto">
      <HeroSectionSlider />
      <TopTrending />
      <ShopOurFavourites />
      <h2 className="text-3xl md:text-4xl font-extralight text-center mt-16 mb-8 tracking-wide text-[#2c1b18]">
        Best Sellers
      </h2>
      <MySlider isProduct>
        {products.map((product: any) => (
          <ShopProductsCard
            key={product._id}
            id={product._id}
            name={product.name}
            imageUrl={product.imageUrl}
            hoverImgUrl={product.hoverImgUrl}
            price={product.price}
            discountPrice={product.discountPrice}
            variants={product.variants}
          />
        ))}
      </MySlider>
      <HeroSection />
      <BrandsSection />
    </div>
  );
};

export default page;
