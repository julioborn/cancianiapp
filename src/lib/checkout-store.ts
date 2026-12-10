import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FulfillmentType, PaymentMethod } from "@/lib/supabase/types";

interface CheckoutState {
  fulfillmentType: FulfillmentType | null;
  addressId: string | null;
  storeLocationId: string | null;
  deliverySlotId: string | null;
  paymentMethod: PaymentMethod | null;
  setFulfillment: (type: FulfillmentType) => void;
  setAddress: (id: string) => void;
  setStoreLocation: (id: string) => void;
  setSlot: (id: string) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  reset: () => void;
}

const initial = {
  fulfillmentType: null,
  addressId: null,
  storeLocationId: null,
  deliverySlotId: null,
  paymentMethod: null,
};

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      ...initial,
      setFulfillment: (type) =>
        set({ fulfillmentType: type, addressId: null, storeLocationId: null }),
      setAddress: (id) => set({ addressId: id, storeLocationId: null }),
      setStoreLocation: (id) => set({ storeLocationId: id, addressId: null }),
      setSlot: (id) => set({ deliverySlotId: id }),
      setPaymentMethod: (method) => set({ paymentMethod: method }),
      reset: () => set(initial),
    }),
    { name: "canciani-checkout" },
  ),
);
