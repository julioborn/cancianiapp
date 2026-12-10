// Tipos generados a mano a partir de supabase/migrations/20261209120000_init.sql.
// Si el esquema cambia, actualizar este archivo (o regenerar con
// `supabase gen types typescript --project-id qtdcszdiixwxrlmnludx` si hay Docker disponible).

export type FulfillmentType = "delivery" | "pickup";
export type PaymentMethod = "card_on_delivery" | "online_transfer";
export type OrderStatus =
  | "received"
  | "preparing"
  | "out_for_delivery"
  | "ready_for_pickup"
  | "completed"
  | "cancelled";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      addresses: {
        Row: {
          id: string;
          user_id: string;
          label: string | null;
          street: string;
          city: string;
          province: string;
          lat: number | null;
          lng: number | null;
          is_default: boolean;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["addresses"]["Row"]> & {
          user_id: string;
          street: string;
          city: string;
          province: string;
        };
        Update: Partial<Database["public"]["Tables"]["addresses"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "addresses_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      store_locations: {
        Row: {
          id: string;
          name: string;
          street: string;
          city: string;
          province: string;
          lat: number | null;
          lng: number | null;
          opening_hours: string | null;
          is_active: boolean;
        };
        Insert: Partial<Database["public"]["Tables"]["store_locations"]["Row"]> & {
          name: string;
          street: string;
          city: string;
          province: string;
        };
        Update: Partial<Database["public"]["Tables"]["store_locations"]["Row"]>;
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          slug: string;
          name: string;
          sort_order: number;
          is_active: boolean;
        };
        Insert: Partial<Database["public"]["Tables"]["categories"]["Row"]> & {
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["categories"]["Row"]>;
        Relationships: [];
      };
      cut_tags: {
        Row: { id: string; slug: string; name: string };
        Insert: Partial<Database["public"]["Tables"]["cut_tags"]["Row"]> & {
          slug: string;
          name: string;
        };
        Update: Partial<Database["public"]["Tables"]["cut_tags"]["Row"]>;
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          category_id: string;
          slug: string;
          name: string;
          short_description: string | null;
          description: string | null;
          price_per_kg: number;
          min_weight_kg: number;
          max_weight_kg: number;
          step_weight_kg: number;
          is_traceable: boolean;
          is_featured: boolean;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["products"]["Row"]> & {
          category_id: string;
          slug: string;
          name: string;
          price_per_kg: number;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey";
            columns: ["category_id"];
            isOneToOne: false;
            referencedRelation: "categories";
            referencedColumns: ["id"];
          },
        ];
      };
      product_cut_tags: {
        Row: { product_id: string; cut_tag_id: string };
        Insert: Database["public"]["Tables"]["product_cut_tags"]["Row"];
        Update: Partial<Database["public"]["Tables"]["product_cut_tags"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "product_cut_tags_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "product_cut_tags_cut_tag_id_fkey";
            columns: ["cut_tag_id"];
            isOneToOne: false;
            referencedRelation: "cut_tags";
            referencedColumns: ["id"];
          },
        ];
      };
      product_images: {
        Row: { id: string; product_id: string; url: string; sort_order: number };
        Insert: Partial<Database["public"]["Tables"]["product_images"]["Row"]> & {
          product_id: string;
          url: string;
        };
        Update: Partial<Database["public"]["Tables"]["product_images"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
      delivery_slots: {
        Row: {
          id: string;
          label: string;
          start_time: string;
          end_time: string;
          fulfillment_type: FulfillmentType;
          is_active: boolean;
        };
        Insert: Partial<Database["public"]["Tables"]["delivery_slots"]["Row"]> & {
          label: string;
          start_time: string;
          end_time: string;
        };
        Update: Partial<Database["public"]["Tables"]["delivery_slots"]["Row"]>;
        Relationships: [];
      };
      orders: {
        Row: {
          id: string;
          order_number: string | null;
          user_id: string;
          fulfillment_type: FulfillmentType;
          address_id: string | null;
          store_location_id: string | null;
          delivery_slot_id: string | null;
          delivery_date: string;
          payment_method: PaymentMethod;
          status: OrderStatus;
          estimated_total: number;
          final_total: number | null;
          qr_code: string | null;
          created_at: string;
          confirmed_at: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["orders"]["Row"]> & {
          user_id: string;
          fulfillment_type: FulfillmentType;
          payment_method: PaymentMethod;
          estimated_total: number;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "orders_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_address_id_fkey";
            columns: ["address_id"];
            isOneToOne: false;
            referencedRelation: "addresses";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_store_location_id_fkey";
            columns: ["store_location_id"];
            isOneToOne: false;
            referencedRelation: "store_locations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_delivery_slot_id_fkey";
            columns: ["delivery_slot_id"];
            isOneToOne: false;
            referencedRelation: "delivery_slots";
            referencedColumns: ["id"];
          },
        ];
      };
      order_items: {
        Row: {
          id: string;
          order_id: string;
          product_id: string;
          estimated_weight_kg: number;
          unit_price_per_kg: number;
          estimated_subtotal: number;
          final_weight_kg: number | null;
          final_subtotal: number | null;
        };
        Insert: Partial<Database["public"]["Tables"]["order_items"]["Row"]> & {
          order_id: string;
          product_id: string;
          estimated_weight_kg: number;
          unit_price_per_kg: number;
          estimated_subtotal: number;
        };
        Update: Partial<Database["public"]["Tables"]["order_items"]["Row"]>;
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey";
            columns: ["order_id"];
            isOneToOne: false;
            referencedRelation: "orders";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "order_items_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: {
      search_products: {
        Args: { search_query: string };
        Returns: { id: string }[];
      };
    };
  };
}
