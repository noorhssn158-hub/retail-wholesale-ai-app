"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function addSale(formData: FormData) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.from("sales").insert([
    {
      inventory_id: formData.get("inventory_id") as string,
      customer_id: formData.get("customer_id") as string,
      quantity: parseInt(formData.get("quantity") as string, 10),
      total_amount: parseFloat(formData.get("total_amount") as string),
      payment_method: formData.get("payment_method") as "cash" | "mpesa" | "card" | "bank",
    },
  ]);

  if (error) {
    console.error("Error adding sale:", error);
    return { error: error.message };
  }

  revalidatePath("/sales");

  return { data };
}
