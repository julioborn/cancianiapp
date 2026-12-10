"use server";

import QRCode from "qrcode";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import type { FulfillmentType, PaymentMethod } from "@/lib/supabase/types";

export interface CreateOrderItem {
  productId: string;
  weightKg: number;
  pricePerKg: number;
}

export interface CreateOrderInput {
  fulfillmentType: FulfillmentType;
  addressId: string | null;
  storeLocationId: string | null;
  deliverySlotId: string;
  paymentMethod: PaymentMethod;
  items: CreateOrderItem[];
}

export async function createOrder(input: CreateOrderInput) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  if (input.items.length === 0) {
    throw new Error("El carrito está vacío.");
  }

  const estimatedTotal = input.items.reduce((sum, i) => sum + i.weightKg * i.pricePerKg, 0);

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      fulfillment_type: input.fulfillmentType,
      address_id: input.addressId,
      store_location_id: input.storeLocationId,
      delivery_slot_id: input.deliverySlotId,
      payment_method: input.paymentMethod,
      estimated_total: estimatedTotal,
    })
    .select("id, order_number")
    .single();

  if (error || !order) throw error ?? new Error("No se pudo crear el pedido.");

  const { error: itemsError } = await supabase.from("order_items").insert(
    input.items.map((i) => ({
      order_id: order.id,
      product_id: i.productId,
      estimated_weight_kg: i.weightKg,
      unit_price_per_kg: i.pricePerKg,
      estimated_subtotal: i.weightKg * i.pricePerKg,
    })),
  );
  if (itemsError) throw itemsError;

  // Solid dark-on-light contrast so it actually scans — a transparent or
  // inverted background risks unreadable QR codes depending on the scanner.
  const qrCode = await QRCode.toDataURL(order.order_number ?? order.id, {
    margin: 1,
    color: { dark: "#2d071c", light: "#f8f4e9" },
  });

  // RLS intentionally has no client-facing "update own order" policy (it would
  // let a user tamper with their own status/total); the QR write is the one
  // trusted server-side mutation, so it goes through the admin client.
  const admin = createAdminClient();
  const { error: qrError } = await admin
    .from("orders")
    .update({ qr_code: qrCode })
    .eq("id", order.id);
  if (qrError) throw qrError;

  return { orderNumber: order.order_number as string };
}
