import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import ExpensesClient from "./expenses-client";

export default async function ExpensesPage() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);
  const { data: expenses, error } = await supabase.from("expenses").select();

  if (error) {
    console.error("Error fetching expenses:", error);
    // Handle error appropriately
  }

  return <ExpensesClient expenses={expenses || []} />;
}
