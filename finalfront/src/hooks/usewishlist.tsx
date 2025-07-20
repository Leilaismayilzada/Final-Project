// hooks/useWishlist.ts
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getApi } from "@/http/api";

export const useWishlist = () => {
  const queryClient = useQueryClient();

  const { data = [], isLoading } = useQuery<string[]>({
    queryKey: ["wishlist-products"],
    queryFn: async () => {
      const res = await getApi("/api/wishlist");
      return res; // res: string[] of productIds
    },
  });

  const addMutation = useMutation({
    mutationFn: (id: string) =>
      fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: id }),
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-products"] }),
  });

  const removeMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/wishlist?productId=${id}`, {
        method: "DELETE",
      }),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["wishlist-products"] }),
  });

  const isInWishlist = (id: string) => data.some((p) => p === id);

  const toggleWishlist = (id: string) => {
    isInWishlist(id) ? removeMutation.mutate(id) : addMutation.mutate(id);
  };

  return { wishlist: data, isLoading, isInWishlist, toggleWishlist };
};
