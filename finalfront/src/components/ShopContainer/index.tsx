"use client";

import React from "react";
import ShopProductsCard from "../ShopProducts/ShopProductsCard";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import { useQuery } from "@tanstack/react-query";

const ShopContainer = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
    queryFn: async () => getApi("api/mainproducts"),
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">Error: {error?.message}</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {data?.data?.map((product: any, index: number) => (
        <ShopProductsCard
          key={index}
          name={product.name}
          discountPrice={product.discountPrice}
          hoverImgUrl={product.hoverImgUrl}
          imageUrl={product.imageUrl}
          price={product.price}
          category={product?.categoryId?.name}
          color={product?.colorId?.name}
          size={product?.sizeId?.name}
          description={product.description}
        />
      ))}
    </div>
  );
};

export default ShopContainer;

{
  /* <thead className="bg-gray-50">
<tr>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Main Image
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Hover Image
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Title
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Category
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Color
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Size
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Size
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Price
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Discount Price
  </th>
  <th
    scope="col"
    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
  >
    Actions
  </th>
</tr>
</thead> */
}
