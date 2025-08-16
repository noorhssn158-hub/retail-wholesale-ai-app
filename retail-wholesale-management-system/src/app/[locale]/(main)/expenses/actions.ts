"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function addExpense(formData: FormData) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error } = await supabase.from("expenses").insert([
    {
      description: formData.get("description") as string,
      amount: parseFloat(formData.get("amount") as string),
      category: formData.get("category") as "rent" | "utilities" | "transport" | "supplies" | "other",
    },
  ]);

  if (error) {
    console.error("Error adding expense:", error);
    return { error: error.message };
  }

  revalidatePath("/expenses");

  return { data };
}
