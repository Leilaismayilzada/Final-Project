import { FiltersState } from "@/types";

export const buildQueryString = (filters: FiltersState): string => {
  return new URLSearchParams({
    ...(filters.category && { category: filters.category }),
    ...(filters.color && { color: filters.color }),
    ...(filters.size && { size: filters.size }),
    ...(filters.available && { available: "true" }),
    ...(filters.sort && { sort: filters.sort }),
    minPrice: filters.minPrice.toString(),
    maxPrice: filters.maxPrice.toString(),
  }).toString();
};
