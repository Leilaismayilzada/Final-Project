"use client";
import { getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";
import { useQuery } from "@tanstack/react-query";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import React, { useState } from "react";
import LaoadingApiData from "../Loading/Isloading";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@radix-ui/react-dialog";
import { DialogHeader } from "../ui/dialog";
import CustomDialog from "../Dialog";

const ProductTable = () => {
  const [openAddProduct, setOpenAddProduct] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: [QUERY_KEYS_PRODUCTS.getProducts],
    queryFn: async () => getApi("api/mainproducts"),
  });

  if (isLoading) return <LaoadingApiData />;
  if (isError)
    return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="overflow-x-auto border rounded-xl shadow-sm bg-white dark:bg-gray-900 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700 text-sm">
        <thead className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200">
          <tr>
            {[
              "Main Image",
              "Hover Image",
              "Title",
              "Category",
              "Color",
              "Size",
              "Stock",
              "Price",
              "Discount",
              "Actions",
            ].map((heading) => (
              <th
                key={heading}
                className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
          {data?.data?.map((product: any, index: number) =>
            product?.variants?.map((variant: any, idx: number) => (
              <tr
                key={`${index}-${idx}`}
                className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
              >
                <td className="px-4 py-3">
                  <img
                    src={
                      variant?.imageUrl || product?.imageUrl || "/fallback.jpg"
                    }
                    className="w-12 h-12 rounded object-cover border"
                    alt="main"
                  />
                </td>
                <td className="px-4 py-3">
                  <img
                    src={
                      variant?.hoverImgUrl ||
                      product?.hoverImgUrl ||
                      "/fallback.jpg"
                    }
                    className="w-12 h-12 rounded object-cover border"
                    alt="hover"
                  />
                </td>
                <td className="px-4 py-3 font-medium text-gray-800 dark:text-gray-100">
                  {product?.name}
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                  {product?.category?.name || "-"}
                </td>
                <td className="px-4 py-3 flex items-center gap-2 text-gray-600 dark:text-gray-300">
                  <span
                    className="w-4 h-4 rounded-full border"
                    style={{ backgroundColor: variant?.color?.code || "#ccc" }}
                  ></span>
                  <span>{variant?.color?.code || "-"}</span>
                </td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                  {variant?.size?.name || "-"}
                </td>
                <td className="px-4 py-3 text-center text-gray-700 dark:text-gray-300">
                  {variant?.stock ?? "-"}
                </td>
                <td className="px-4 py-3 text-green-600 font-semibold">
                  ${product?.price}
                </td>
                <td className="px-4 py-3 text-red-500 font-semibold">
                  ${product?.discountPrice}
                </td>
                <td className="px-4 py-3 flex items-center gap-2">
                  <button title="Edit">
                    <FaEdit className="text-blue-500 hover:text-blue-700" />
                  </button>
                  <button title="Delete">
                    <FaTrash className="text-red-500 hover:text-red-700" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <CustomDialog
        open={openAddProduct}
        setOpen={setOpenAddProduct}
        header="Add New Product"
        showTrigger={true}
      >
        <input
          type="text"
          placeholder="Product Name"
          className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
        />
        <input
          type="number"
          placeholder="Price"
          className="w-full px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white"
        />
        <button className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-md transition">
          Save Product
        </button>
      </CustomDialog>
    </div>
  );
};

export default ProductTable;
