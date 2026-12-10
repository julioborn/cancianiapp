import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  pricePerKg: number;
  weightKg: number;
  isTraceable: boolean;
  imageUrl: string | null;
}

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "weightKg">, weightKg: number) => void;
  setWeight: (productId: string, weightKg: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
}

const WEIGHT_STEP = 0.1;
const MIN_WEIGHT = 0.1;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (item, weightKg) =>
        set((state) => {
          const existing = state.items.find((i) => i.productId === item.productId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === item.productId
                  ? { ...i, weightKg: Math.round((i.weightKg + weightKg) * 10) / 10 }
                  : i,
              ),
            };
          }
          return { items: [...state.items, { ...item, weightKg }] };
        }),
      setWeight: (productId, weightKg) =>
        set((state) => ({
          items:
            weightKg < MIN_WEIGHT
              ? state.items.filter((i) => i.productId !== productId)
              : state.items.map((i) =>
                  i.productId === productId
                    ? { ...i, weightKg: Math.round(weightKg * 10) / 10 }
                    : i,
                ),
        })),
      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((i) => i.productId !== productId) })),
      clear: () => set({ items: [] }),
    }),
    { name: "canciani-cart" },
  ),
);

export { WEIGHT_STEP, MIN_WEIGHT };

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.pricePerKg * i.weightKg, 0);
}
