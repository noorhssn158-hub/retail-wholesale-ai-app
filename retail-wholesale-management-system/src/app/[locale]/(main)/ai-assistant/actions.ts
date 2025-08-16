"use server";

import { createClient } from "@/lib/supabase/server";
import OpenAI from "openai";
import { cookies } from "next/headers";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

function getStartDate(period: string) {
    const now = new Date();
    switch (period) {
        case "today":
            return new Date(now.getFullYear(), now.getMonth(), now.getDate());
        case "this week":
            const firstDayOfWeek = now.getDate() - now.getDay();
            return new Date(now.setDate(firstDayOfWeek));
        case "this month":
            return new Date(now.getFullYear(), now.getMonth(), 1);
        case "last 1 month":
            return new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        case "last 3 months":
            return new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
        case "last 6 months":
            return new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
        case "last 1 year":
            return new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        default:
            return new Date(0);
    }
}

async function getTotalSales(period: string) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);
  const startDate = getStartDate(period);

  const { data, error } = await supabase
    .from("sales")
    .select("total_amount")
    .gte("created_at", startDate.toISOString());

  if (error) {
    console.error("Error fetching sales:", error);
    return 0;
  }

  return data.reduce((acc, sale) => acc + sale.total_amount, 0);
}

async function getTotalExpenses(period: string) {
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    const startDate = getStartDate(period);

    const { data, error } = await supabase
      .from("expenses")
      .select("amount")
      .gte("created_at", startDate.toISOString());

    if (error) {
      console.error("Error fetching expenses:", error);
      return 0;
    }

    return data.reduce((acc, expense) => acc + expense.amount, 0);
}

async function getProfit(period: string) {
    const totalSales = await getTotalSales(period);
    const totalExpenses = await getTotalExpenses(period);
    // This is a simplified profit calculation. A more accurate one would also consider COGS.
    return totalSales - totalExpenses;
}

async function getTopSellingProducts(period: string) {
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);
    const startDate = getStartDate(period);

    const { data, error } = await supabase
        .from("sales")
        .select("quantity, inventory(name)")
        .gte("created_at", startDate.toISOString());

    if (error) {
        console.error("Error fetching sales for top products:", error);
        return "Could not fetch top selling products.";
    }

    const productSales: { [key: string]: number } = {};
    data.forEach(sale => {
        if (sale.inventory) {
            if (productSales[sale.inventory.name]) {
                productSales[sale.inventory.name] += sale.quantity;
            } else {
                productSales[sale.inventory.name] = sale.quantity;
            }
        }
    });

    const sortedProducts = Object.entries(productSales).sort((a, b) => b[1] - a[1]);
    return JSON.stringify(sortedProducts.slice(0, 5)); // Return top 5
}

async function getExpenseBreakdown(month: string) {
    const cookieStore = cookies();
    const supabase = createClient(cookieStore);

    // This is a simplified implementation. A more robust solution would parse the month string properly.
    const monthIndex = new Date(Date.parse(month +" 1, 2021")).getMonth();
    const year = new Date().getFullYear();
    const startDate = new Date(year, monthIndex, 1);
    const endDate = new Date(year, monthIndex + 1, 0);

    const { data, error } = await supabase
        .from("expenses")
        .select("description, amount, category")
        .gte("created_at", startDate.toISOString())
        .lte("created_at", endDate.toISOString());

    if (error) {
        console.error("Error fetching expense breakdown:", error);
        return "Could not fetch expense breakdown.";
    }

    return JSON.stringify(data);
}


const tools = [
  {
    type: "function",
    function: {
      name: "get_total_sales",
      description: "Get the total sales for a given period.",
      parameters: {
        type: "object",
        properties: {
          period: {
            type: "string",
            description: "The period to get the total sales for. e.g. 'today', 'this week', 'this month', 'last 1 month', 'last 3 months', 'last 6 months', 'last 1 year'",
          },
        },
        required: ["period"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_total_expenses",
      description: "Get the total expenses for a given period.",
      parameters: {
        type: "object",
        properties: {
          period: {
            type: "string",
            description: "The period to get the total expenses for. e.g. 'today', 'this week', 'this month', 'last 1 month', 'last 3 months', 'last 6 months', 'last 1 year'",
          },
        },
        required: ["period"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "get_profit",
      description: "Get the profit for a given period.",
      parameters: {
        type: "object",
        properties: {
          period: {
            type: "string",
            description: "The period to get the profit for. e.g. 'today', 'this week', 'this month', 'last 1 month', 'last 3 months', 'last 6 months', 'last 1 year'",
          },
        },
        required: ["period"],
      },
    },
  },
  {
    type: "function",
    function: {
        name: "get_top_selling_products",
        description: "Get the top selling products for a given period.",
        parameters: {
            type: "object",
            properties: {
                period: {
                    type: "string",
                    description: "The period to get the top selling products for. e.g. 'this week', 'this month'",
                },
            },
            required: ["period"],
        },
    },
  },
  {
    type: "function",
    function: {
        name: "get_expense_breakdown",
        description: "Get the expense breakdown for a given month.",
        parameters: {
            type: "object",
            properties: {
                month: {
                    type: "string",
                    description: "The month to get the expense breakdown for. e.g. 'July'",
                },
            },
            required: ["month"],
        },
    },
  }
];

export async function getFinanceBotResponse(messages: any[]) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages,
    tools,
    tool_choice: "auto",
  });

  const responseMessage = response.choices[0].message;
  const toolCalls = responseMessage.tool_calls;

  if (toolCalls) {
    const availableTools: any = {
      get_total_sales: getTotalSales,
      get_total_expenses: getTotalExpenses,
      get_profit: getProfit,
      get_top_selling_products: getTopSellingProducts,
      get_expense_breakdown: getExpenseBreakdown,
    };
    messages.push(responseMessage);

    for (const toolCall of toolCalls) {
      const functionName = toolCall.function.name;
      const functionToCall = availableTools[functionName];
      const functionArgs = JSON.parse(toolCall.function.arguments);
      const functionResponse = await functionToCall(functionArgs.period || functionArgs.month);
      messages.push({
        tool_call_id: toolCall.id,
        role: "tool",
        name: functionName,
        content: functionResponse.toString(),
      });
    }
    const secondResponse = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages,
    });
    return secondResponse.choices[0].message.content;
  } else {
    return responseMessage.content;
  }
}
