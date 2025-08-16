import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import SalesClient from "./sales-client";

export default async function SalesPage() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);
  const { data: sales, error } = await supabase.from("sales").select(`
    *,
    inventory (name),
    customers (name)
  `);

  if (error) {
    console.error("Error fetching sales:", error);
    // Handle error appropriately
  }

  const { data: inventory } = await supabase.from("inventory").select("id, name");
  const { data: customers } = await supabase.from("customers").select("id, name");

  return <SalesClient sales={sales || []} inventory={inventory || []} customers={customers || []} />;
}
