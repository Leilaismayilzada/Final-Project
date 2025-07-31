import { getApi } from '@/http/api';
import ProductDetail from '@/components/ProductDetail';
import MySlider from '@/components/ProductSliders';
import ShopProductsCard from '@/components/ShopProducts/ShopProductsCard';

const ProductPage = async ({ params }: { params: { id: string } }) => {
  const product = await getApi(`/api/mainproducts/${params.id}`);
  const response = await getApi('/api/mainproducts');
  const products = response?.data || [];
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <ProductDetail product={product} />
      <h2 className="text-3xl md:text-4xl font-extralight text-center mt-16 mb-8 tracking-wide text-[#2c1b18]">
        Related Products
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
    </div>
  );
};

export default ProductPage;
