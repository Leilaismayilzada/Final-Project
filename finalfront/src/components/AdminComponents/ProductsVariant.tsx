import React from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

// Tip
export type VariantType = {
  colorId: string;
  sizeId: string;
  stock: string;
  imageUrl: string;
  hoverImgUrl: string;
};

type Props = {
  variants: VariantType[];
  setVariants: React.Dispatch<React.SetStateAction<VariantType[]>>;
  colors: any[]; // əgər tipin varsa dəyiş
  sizes: any[]; // əgər tipin varsa dəyiş
};

const ProductVariants: React.FC<Props> = ({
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
    const updated = [...variants];
    updated[index] = { ...updated[index], [name]: value };
    setVariants(updated);
  };

  const addVariant = () => {
    setVariants([
      ...variants,
      { colorId: "", sizeId: "", stock: "", imageUrl: "", hoverImgUrl: "" },
    ]);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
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

      {variants.map((variant, index) => (
        <div
          key={index}
          className="grid grid-cols-2 md:grid-cols-6 gap-4 items-end border p-4 rounded"
        >
          <select
            name="colorId"
            value={variant.colorId}
            onChange={(e) => handleVariantChange(index, e)}
            className="input"
          >
            <option value="">Color</option>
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
            className="input"
          >
            <option value="">Size</option>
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
            className="input"
          />

          <input
            type="text"
            name="imageUrl"
            value={variant.imageUrl}
            onChange={(e) => handleVariantChange(index, e)}
            placeholder="Image URL"
            className="input"
          />

          <input
            type="text"
            name="hoverImgUrl"
            value={variant.hoverImgUrl}
            onChange={(e) => handleVariantChange(index, e)}
            placeholder="Hover Image URL"
            className="input"
          />

          <button
            type="button"
            onClick={() => removeVariant(index)}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm"
          >
            <FaTrash />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductVariants;
