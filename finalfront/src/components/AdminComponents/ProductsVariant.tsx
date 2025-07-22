"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CustomDialog from "../Dialog";
import LaoadingApiData from "../Loading/Isloading";
import { createApiData, deleteApi, getApi } from "@/http/api";
import { QUERY_KEYS_PRODUCTS } from "@/http/queryKeys";

export type VariantType = {
  colorId: string;
  sizeId: string;
  stock: string;
  imageUrl: string;
  hoverImgUrl: string;
};

type ColorType = {
  _id: string;
  name: string;
};

type SizeType = {
  _id: string;
  name: string;
};

type ProductVariantsProps = {
  variants: VariantType[];
  setVariants: React.Dispatch<React.SetStateAction<VariantType[]>>;
  colors: ColorType[];
  sizes: SizeType[];
};

const ProductVariants: React.FC<ProductVariantsProps> = ({
  variants,
  setVariants,
  colors,
  sizes,
}) => {
  const handleVariantChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const updatedVariants = [...variants];
    updatedVariants[index] = { ...updatedVariants[index], [name]: value };
    setVariants(updatedVariants);
  };

  const addVariant = () => {
    setVariants([
      ...variants,
      { colorId: "", sizeId: "", stock: "", imageUrl: "", hoverImgUrl: "" },
    ]);
  };

  const removeVariant = (index: number) => {
    const updatedVariants = variants.filter((_, i) => i !== index);
    setVariants(updatedVariants);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex justify-between items-center">
        Product Variants
        <button
          type="button"
          onClick={addVariant}
          className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded flex items-center gap-2"
        >
          <FaPlus /> Add Variant
        </button>
      </h3>

      <div className="space-y-6">
        {variants.map((variant, index) => (
          <div
            key={index}
            className="flex flex-col gap-4 border p-4 rounded shadow-sm"
          >
            <select
              name="colorId"
              value={variant.colorId}
              onChange={(e) => handleVariantChange(index, e)}
              className="input px-4 py-2"
            >
              <option value="">Select Color</option>
              {colors?.map((color) => (
                <option key={color._id} value={color._id}>
                  {color.name}
                </option>
              ))}
            </select>

            <select
              name="sizeId"
              value={variant.sizeId}
              onChange={(e) => handleVariantChange(index, e)}
              className="input px-4 py-2"
            >
              <option value="">Select Size</option>
              {sizes?.map((size) => (
                <option key={size._id} value={size._id}>
                  {size.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              name="stock"
              value={variant.stock}
              onChange={(e) => handleVariantChange(index, e)}
              placeholder="Stock"
              className="input px-4 py-2"
            />

            <input
              type="text"
              name="imageUrl"
              value={variant.imageUrl}
              onChange={(e) => handleVariantChange(index, e)}
              placeholder="Image URL"
              className="input px-4 py-2"
            />

            <input
              type="text"
              name="hoverImgUrl"
              value={variant.hoverImgUrl}
              onChange={(e) => handleVariantChange(index, e)}
              placeholder="Hover Image URL"
              className="input px-4 py-2"
            />

            <button
              type="button"
              onClick={() => removeVariant(index)}
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded text-sm w-fit self-end"
              disabled={variants.length <= 1}
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductVariants;
