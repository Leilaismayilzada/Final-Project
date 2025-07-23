// app/page.tsx

import BrandsSection from "@/components/BrandsSection";
import MySlider from "@/components/ProductSliders";
import ShopOurFavourites from "@/components/ShopOurFavourites";
import ShopProductsCard from "@/components/ShopProducts";
import TopTrending from "@/components/TopTrending";
import HeroSection from "@/components/VIdeoSection";
import { getApi } from "@/http/api";

const page = async () => {
  const response = await getApi("/api/mainproducts");
  const products = response?.data || [];

  return (
    <div className="max-w-7xl mx-auto">
      {" "}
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
      {/* Background video section */}
      <HeroSection />
      {/* Brand logos or partners */}
      <BrandsSection />
    </div>
  );
};

export default page;
