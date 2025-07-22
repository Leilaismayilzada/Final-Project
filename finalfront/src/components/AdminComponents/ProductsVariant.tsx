import React from "react";
import { FaPlus, FaTrash } from "react-icons/fa";

// Variant tipini daha dəqiq müəyyən edirik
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

type Props = {
  variants: VariantType[];
  setVariants: React.Dispatch<React.SetStateAction<VariantType[]>>;
  colors: ColorType[];
  sizes: SizeType[];
};

const ProductVariants: React.FC<Props> = ({
  variants,
  setVariants,
  colors,
  sizes,
}) => {
  // Variant məlumatını dəyişdirən funksiyanı optimallaşdırmaq
  const handleVariantChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const updatedVariants = [...variants];
    updatedVariants[index] = { ...updatedVariants[index], [name]: value };
    setVariants(updatedVariants); // Yeni state ilə yeniləmə
  };

  // Yeni variant əlavə etmək üçün funksiyanı optimallaşdırmaq
  const addVariant = () => {
    setVariants([
      ...variants,
      { colorId: "", sizeId: "", stock: "", imageUrl: "", hoverImgUrl: "" },
    ]);
  };

  // Variantı silmək üçün funksiyanı optimallaşdırmaq
  const removeVariant = (index: number) => {
    const updatedVariants = variants.filter((_, i) => i !== index);
    setVariants(updatedVariants); // Silinmiş variantı state-dən çıxarmaq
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
          {/* Color Selection */}
          <select
            name="colorId"
            value={variant.colorId}
            onChange={(e) => handleVariantChange(index, e)}
            className="input"
          >
            <option value="">Select Color</option>
            {colors?.map((color) => (
              <option key={color._id} value={color._id}>
                {color.name}
              </option>
            ))}
          </select>

          {/* Size Selection */}
          <select
            name="sizeId"
            value={variant.sizeId}
            onChange={(e) => handleVariantChange(index, e)}
            className="input"
          >
            <option value="">Select Size</option>
            {sizes?.map((size) => (
              <option key={size._id} value={size._id}>
                {size.name}
              </option>
            ))}
          </select>

          {/* Stock Input */}
          <input
            type="text"
            name="stock"
            value={variant.stock}
            onChange={(e) => handleVariantChange(index, e)}
            placeholder="Stock"
            className="input"
          />

          {/* Image URL Input */}
          <input
            type="text"
            name="imageUrl"
            value={variant.imageUrl}
            onChange={(e) => handleVariantChange(index, e)}
            placeholder="Image URL"
            className="input"
          />

          {/* Hover Image URL Input */}
          <input
            type="text"
            name="hoverImgUrl"
            value={variant.hoverImgUrl}
            onChange={(e) => handleVariantChange(index, e)}
            placeholder="Hover Image URL"
            className="input"
          />

          {/* Remove Variant Button */}
          <button
            type="button"
            onClick={() => removeVariant(index)}
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded text-sm"
            disabled={variants.length <= 1} // Disable if there's only one variant
          >
            <FaTrash />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductVariants;
