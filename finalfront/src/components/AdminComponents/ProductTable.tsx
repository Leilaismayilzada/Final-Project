"use client";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const ProductTable = () => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
    queryFn: async () => getApi("api/mainproducts"),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Main Image
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Hover Image
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Title
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Category
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Color
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Size
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Stock
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Discount Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data?.data?.map((product: any, index: number) =>
            product?.variants?.map((variant: any, idx: number) => (
              <tr key={`${index}-${idx}`}>
                <td className="px-6 py-4">
                  <img
                    src={
                      variant?.imageUrl || product?.imageUrl || "/fallback.jpg"
                    }
                    className="h-10 w-10 rounded-full"
                  />
                </td>
                <td className="px-6 py-4">
                  <img
                    src={
                      variant?.hoverImgUrl ||
                      product?.hoverImgUrl ||
                      "/fallback.jpg"
                    }
                    className="h-10 w-10 rounded-full"
                  />
                </td>
                <td className="px-6 py-4 text-sm">{product?.name}</td>
                <td className="px-6 py-4 text-sm">{product?.category?.name}</td>
                <td className="px-6 py-4 text-sm">
                  {variant?.color?.name || "-"}
                </td>
                <td className="px-6 py-4 text-sm">
                  {variant?.size?.name || "-"}
                </td>
                <td className="px-6 py-4 text-sm">{variant?.stock ?? "-"}</td>
                <td className="px-6 py-4 text-sm">{product?.price}</td>
                <td className="px-6 py-4 text-sm">{product?.discountPrice}</td>
                <td className="px-6 py-4 text-sm">
                  <button className="text-blue-500 hover:underline">
                    Edit
                  </button>
                  <button className="ml-2 text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
