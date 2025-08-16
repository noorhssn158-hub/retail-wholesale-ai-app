export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      customers: {
        Row: {
          address: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
        }
        Insert: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
        }
        Update: {
          address?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
        }
        Relationships: []
      }
      expenses: {
        Row: {
          amount: number
          category:
            | "rent"
            | "utilities"
            | "transport"
            | "supplies"
            | "other"
            | null
          created_at: string
          description: string
          id: string
        }
        Insert: {
          amount: number
          category?:
            | "rent"
            | "utilities"
            | "transport"
            | "supplies"
            | "other"
            | null
          created_at?: string
          description: string
          id?: string
        }
        Update: {
          amount?: number
          category?:
            | "rent"
            | "utilities"
            | "transport"
            | "supplies"
            | "other"
            | null
          created_at?: string
          description?: string
          id?: string
        }
        Relationships: []
      }
      inventory: {
        Row: {
          category: string | null
          cost_price: number
          created_at: string
          id: string
          name: string
          quantity: number
          selling_price: number
          updated_at: string
        }
        Insert: {
          category?: string | null
          cost_price: number
          created_at?: string
          id?: string
          name: string
          quantity?: number
          selling_price: number
          updated_at?: string
        }
        Update: {
          category?: string | null
          cost_price?: number
          created_at?: string
          id?: string
          name?: string
          quantity?: number
          selling_price?: number
          updated_at?: string
        }
        Relationships: []
      }
      sales: {
        Row: {
          created_at: string
          customer_id: string | null
          id: string
          inventory_id: string
          payment_method: "cash" | "mpesa" | "card" | "bank" | null
          quantity: number
          total_amount: number
        }
        Insert: {
          created_at?: string
          customer_id?: string | null
          id?: string
          inventory_id: string
          payment_method?: "cash" | "mpesa" | "card" | "bank" | null
          quantity: number
          total_amount: number
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          id?: string
          inventory_id?: string
          payment_method?: "cash" | "mpesa" | "card" | "bank" | null
          quantity?: number
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_inventory_id_fkey"
            columns: ["inventory_id"]
            referencedRelation: "inventory"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
