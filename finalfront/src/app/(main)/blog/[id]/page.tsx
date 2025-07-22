import BlogDetails from "@/components/BlogDetails";
import { getApi } from "@/http/api";

const ProductPage = async ({ params }: { params: { id: string } }) => {
  const product = await getApi(`/api/mainproducts/${params.id}`);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <BlogDetails product={product} />
    </div>
  );
};

export default ProductPage;
