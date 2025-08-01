import { create } from 'zustand';

interface WishlistItem {
  productId: string;
  variantId?: string;
}

interface WishlistState {
  items: WishlistItem[];
  count: number;
  setItems: (items: WishlistItem[]) => void;
  clearWishlist: () => void;
  addItem: (item: WishlistItem) => void;
  removeItem: (productId: string, variantId?: string) => void;
  setCount: (count: number) => void;
}

export const useWishlistStore = create<WishlistState>((set) => ({
  items: [],
  count: 0,

  setItems: (items) =>
    set({
      items,
      count: items.length,
    }),

  clearWishlist: () =>
    set({
      items: [],
      count: 0,
    }),

  addItem: (item) =>
    set((state) => {
      const exists = state.items.some(
        (i) =>
          i.productId === item.productId &&
          (!item.variantId || i.variantId === item.variantId),
      );
      if (!exists) {
        return {
          items: [...state.items, item],
          count: state.count + 1,
        };
      }
      return state;
    }),

  removeItem: (productId, variantId) =>
    set((state) => {
      const filtered = state.items.filter(
        (i) =>
          i.productId !== productId || (variantId && i.variantId !== variantId),
      );
      return {
        items: filtered,
        count: Math.max(0, filtered.length),
      };
    }),

  setCount: (count) => set({ count }),
}));
