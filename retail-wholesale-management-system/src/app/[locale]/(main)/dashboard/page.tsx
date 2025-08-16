import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import DashboardClient from "./dashboard-client";

async function getDashboardData() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data: inventoryData, error: inventoryError } = await supabase
    .from("inventory")
    .select("*");

  const { data: salesData, error: salesError } = await supabase
    .from("sales")
    .select("total_amount");

  const { count: customerCount } = await supabase
    .from("customers")
    .select("*", { count: "exact", head: true });

  const { data: expensesData, error: expensesError } = await supabase
    .from("expenses")
    .select("amount");

  if (inventoryError || salesError || expensesError) {
    console.error("Error fetching dashboard data:", inventoryError || salesError || expensesError);
  }

  const inventoryCount = inventoryData?.length || 0;
  const lowStockCount = inventoryData?.filter(item => item.quantity <= item.low_stock_threshold).length || 0;

  const totalSales = salesData?.reduce((acc, sale) => acc + sale.total_amount, 0) || 0;
  const totalExpenses = expensesData?.reduce((acc, expense) => acc + expense.amount, 0) || 0;

  return {
    inventoryCount,
    totalSales,
    customerCount,
    totalExpenses,
    lowStockCount,
  };
}

export default async function DashboardPage() {
  const data = await getDashboardData();
  return <DashboardClient data={data} />;
}
