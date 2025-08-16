"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Boxes,
  ShoppingCart,
  Users,
  Banknote,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";

const Sidebar = () => {
  const pathname = usePathname();
  const t = useTranslations("Sidebar");

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: t("Dashboard") },
    { href: "/inventory", icon: Boxes, label: t("Inventory") },
    { href: "/sales", icon: ShoppingCart, label: t("Sales") },
    { href: "/customers", icon: Users, label: t("Customers") },
    { href: "/expenses", icon: Banknote, label: t("Expenses") },
    { href: "/ai-assistant", icon: Sparkles, label: t("AI_Assistant") },
  ];

  return (
    <aside className="hidden md:block w-64 bg-gray-50 border-r h-full">
      <div className="p-4">
        <h2 className="text-lg font-semibold">{t("Navigation")}</h2>
      </div>
      <nav className="mt-8">
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span
                  className={cn(
                    "flex items-center px-4 py-2 text-gray-700 hover:bg-gray-200",
                    pathname === item.href && "bg-gray-200"
                  )}
                >
                  <item.icon className="w-5 h-5 mr-2" />
                  {item.label}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
