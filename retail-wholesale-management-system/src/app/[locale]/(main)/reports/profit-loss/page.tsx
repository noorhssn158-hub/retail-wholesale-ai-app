import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

async function getProfitLossData() {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data: sales, error: salesError } = await supabase
    .from("sales")
    .select("*, inventory!inner(cost_price)");

  const { data: expenses, error: expensesError } = await supabase
    .from("expenses")
    .select("amount");

  if (salesError || expensesError) {
    console.error("Error fetching P&L data:", salesError || expensesError);
  }

  const totalRevenue = sales?.reduce((acc, sale) => acc + sale.total_amount, 0) || 0;

  const totalCOGS =
    sales?.reduce((acc, sale) => {
      return acc + sale.quantity * sale.inventory.cost_price;
    }, 0) || 0;

  const grossProfit = totalRevenue - totalCOGS;

  const totalExpenses = expenses?.reduce((acc, expense) => acc + expense.amount, 0) || 0;

  const netProfit = grossProfit - totalExpenses;

  return {
    totalRevenue,
    totalCOGS,
    grossProfit,
    totalExpenses,
    netProfit,
  };
}

export default async function ProfitLossPage() {
  const data = await getProfitLossData();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Profit & Loss Report</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">KSH {data.totalRevenue.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Cost of Goods Sold (COGS)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">KSH {data.totalCOGS.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Gross Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">KSH {data.grossProfit.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Expenses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">KSH {data.totalExpenses.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Net Profit</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">KSH {data.netProfit.toLocaleString()}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
