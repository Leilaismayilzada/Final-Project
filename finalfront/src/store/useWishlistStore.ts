import { create } from 'zustand';

interface WishlistItem {
  productId: string;
  variantId?: string;
}

interface WishlistState {
  items: WishlistItem[];
  setItems: (items: WishlistItem[]) => void;
  clearWishlist: () => void;
  addItem: (item: WishlistItem) => void;
}

export const useWishlistStore = create<WishlistState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  clearWishlist: () => set({ items: [] }),
  addItem: (item) =>
    set((state) => {
      const exists = state.items.some(
        (i) => i.productId === item.productId && i.variantId === item.variantId,
      );
      if (!exists) {
        return { items: [...state.items, item] };
      }
      return state;
    }),
}));
