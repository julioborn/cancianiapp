"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface CreateAddressInput {
  street: string;
  city: string;
  province: string;
}

export async function createAddress(input: CreateAddressInput) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data, error } = await supabase
    .from("addresses")
    .insert({
      user_id: user.id,
      street: input.street,
      city: input.city,
      province: input.province,
      is_default: true,
    })
    .select("id")
    .single();

  if (error || !data) throw error ?? new Error("No se pudo guardar la dirección.");
  return { id: data.id as string };
}
