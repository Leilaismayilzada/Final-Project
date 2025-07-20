import { getApi } from "@/http/api";
import ProductDetail from "@/components/ProductDetail";

const ProductPage = async ({ params }: { params: { id: string } }) => {
  const product = await getApi(`/api/mainproducts/${params.id}`);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <ProductDetail product={product} />
    </div>
  );
};

export default ProductPage;
