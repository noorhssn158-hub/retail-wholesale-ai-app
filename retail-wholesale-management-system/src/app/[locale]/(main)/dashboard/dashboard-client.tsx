"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Boxes, Banknote, Users, CreditCard, AlertTriangle } from "lucide-react";
import { useTranslations } from "next-intl";

export default function DashboardClient({ data }: { data: any }) {
  const t = useTranslations("Dashboard");

  const dashboardCards = [
    {
      title: t("Total_Inventory_Items"),
      icon: Boxes,
      value: data.inventoryCount?.toLocaleString() || "0",
      description: "All items from all seasons",
    },
    {
      title: t("Total_Sales"),
      icon: Banknote,
      value: `KSH ${data.totalSales.toLocaleString()}`,
      description: "+20.1% from last month",
    },
    {
      title: t("Total_Customers"),
      icon: Users,
      value: data.customerCount?.toLocaleString() || "0",
      description: "+10 from last month",
    },
    {
      title: t("Total_Expenses"),
      icon: CreditCard,
      value: `KSH ${data.totalExpenses.toLocaleString()}`,
      description: "All expenses this month",
    },
    {
      title: t("Low_Stock_Items"),
      icon: AlertTriangle,
      value: data.lowStockCount?.toLocaleString() || "0",
      description: "Items that need restocking",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">{t("Title")}</h1>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
        {dashboardCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground">
                {card.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
