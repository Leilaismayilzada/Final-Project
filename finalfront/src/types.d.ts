export interface ProductsCardsProps {
  _id: string; // ✅ Add this line
  name: string;
  imageUrl: string;
  hoverImgUrl?: string;
  description?: string;
  price: number | string;
  discountPrice?: number | string;
  variants?: ProductVariant[];
  quantity?: number;
}

export type VariantType = {
  colorId: string;
  sizeId: string;
  imageUrl: string;
  hoverImgUrl: string;
  stock: string;
};

export interface Product {
  _id: string;
  name: string;
  imageUrl: string;
  hoverImgUrl?: string;
  description?: string;
  price: number;
  discountPrice?: number;
  variants: any[];
}

export interface GetProductsResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
  message: string;
}
export interface FilterOption {
  _id: string;
  name: string;
}

export interface FiltersState {
  category: string;
  color: string;
  size: string;
  minPrice: number;
  maxPrice: number;
  available: boolean;
  sort: string;
}
export interface ProductVariant {
  _id: string;
  color?: { name: string; code: string };
  size?: { name: string };
  stock?: number;
  imageUrl: string;
  hoverImgUrl?: string;
}
