import { createClient } from "@/lib/supabase/server";
import type { FulfillmentType } from "@/lib/supabase/types";

export interface DeliverySlotOption {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
}

export interface StoreLocationOption {
  id: string;
  name: string;
  street: string;
  city: string;
  province: string;
  openingHours: string | null;
}

export interface AddressOption {
  id: string;
  label: string | null;
  street: string;
  city: string;
  province: string;
  isDefault: boolean;
}

export async function getDeliverySlots(
  fulfillmentType: FulfillmentType,
): Promise<DeliverySlotOption[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("delivery_slots")
    .select("id, label, start_time, end_time")
    .eq("fulfillment_type", fulfillmentType)
    .eq("is_active", true)
    .order("start_time");

  if (error) throw error;
  return data.map((d) => ({ id: d.id, label: d.label, startTime: d.start_time, endTime: d.end_time }));
}

export async function getStoreLocations(): Promise<StoreLocationOption[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("store_locations")
    .select("id, name, street, city, province, opening_hours")
    .eq("is_active", true);

  if (error) throw error;
  return data.map((s) => ({
    id: s.id,
    name: s.name,
    street: s.street,
    city: s.city,
    province: s.province,
    openingHours: s.opening_hours,
  }));
}

export async function getHeaderLocation(): Promise<{ street: string; city: string }> {
  const addresses = await getUserAddresses();
  const def = addresses.find((a) => a.isDefault) ?? addresses[0];
  if (def) return { street: def.street, city: `${def.city}, ${def.province}` };

  const stores = await getStoreLocations();
  const store = stores[0];
  if (store) return { street: store.street, city: `${store.city}, ${store.province}` };

  return { street: "Elegí tu dirección", city: "" };
}

export async function getUserAddresses(): Promise<AddressOption[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("addresses")
    .select("id, label, street, city, province, is_default")
    .order("is_default", { ascending: false });

  if (error) throw error;
  return data.map((a) => ({
    id: a.id,
    label: a.label,
    street: a.street,
    city: a.city,
    province: a.province,
    isDefault: a.is_default,
  }));
}
