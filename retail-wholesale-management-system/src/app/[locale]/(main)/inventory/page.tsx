import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import InventoryClient from "./inventory-client";

export default async function InventoryPage() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);
  const { data: inventory, error } = await supabase.from("inventory").select();

  if (error) {
    console.error("Error fetching inventory:", error);
    // Handle error appropriately
  }

  return <InventoryClient inventory={inventory || []} />;
}
