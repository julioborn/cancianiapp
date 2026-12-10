"use server";

import { createClient } from "@/lib/supabase/server";

export interface CheckoutSummary {
  slotTimeLabel: string;
  locationLabel: string;
}

export async function getCheckoutSummary(input: {
  deliverySlotId: string;
  addressId: string | null;
  storeLocationId: string | null;
}): Promise<CheckoutSummary> {
  const supabase = await createClient();

  const { data: slot, error: slotError } = await supabase
    .from("delivery_slots")
    .select("start_time, end_time, fulfillment_type")
    .eq("id", input.deliverySlotId)
    .single();
  if (slotError) throw slotError;

  const slotTimeLabel = `${slot.start_time.slice(0, 5)} a ${slot.end_time.slice(0, 5)}h`;

  let locationLabel = "";
  if (input.addressId) {
    const { data, error } = await supabase
      .from("addresses")
      .select("street, city, province")
      .eq("id", input.addressId)
      .single();
    if (error) throw error;
    locationLabel = `${data.street}, ${data.city}, ${data.province}`;
  } else if (input.storeLocationId) {
    const { data, error } = await supabase
      .from("store_locations")
      .select("street, city, province")
      .eq("id", input.storeLocationId)
      .single();
    if (error) throw error;
    locationLabel = `${data.street}, ${data.city}, ${data.province}`;
  }

  return { slotTimeLabel, locationLabel };
}
