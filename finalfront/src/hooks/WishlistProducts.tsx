import { useQuery } from "@tanstack/react-query";
import { getApi } from "@/http/api";
import { ProductsCardsProps } from "@/components/ShopProducts/ShopProductsCard";
import { useWishlist } from "./usewishlist";

export const useWishlistProducts = () => {
  const { wishlist } = useWishlist();

  const { data, isLoading } = useQuery<ProductsCardsProps[]>({
    queryKey: ["wishlist-products", wishlist],
    queryFn: async () => {
      if (wishlist.length === 0) return [];
      const res = await getApi("/api/wishlist", {
        ids: wishlist.join(","),
      });
      return res;
    },
    enabled: wishlist.length > 0,
  });

  return { products: data || [], isLoading };
};
