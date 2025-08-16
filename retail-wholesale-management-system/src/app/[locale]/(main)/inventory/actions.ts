"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function addInventoryItem(formData: FormData) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.from("inventory").insert([
    {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      quantity: parseInt(formData.get("quantity") as string, 10),
      cost_price: parseFloat(formData.get("cost_price") as string),
      selling_price: parseFloat(formData.get("selling_price") as string),
      low_stock_threshold: parseInt(formData.get("low_stock_threshold") as string, 10),
    },
  ]);

  if (error) {
    console.error("Error adding inventory item:", error);
    return { error: error.message };
  }

  revalidatePath("/inventory");

  return { data };
}
