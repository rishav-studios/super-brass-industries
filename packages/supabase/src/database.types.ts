// Mirrors supabase/migrations. Regenerate after schema changes with:
//   supabase gen types typescript --project-id <ref> > packages/supabase/src/database.types.ts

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
      admins: {
        Row: {
          user_id: string
          created_at: string
        }
        Insert: {
          user_id: string
          created_at?: string
        }
        Update: {
          user_id?: string
          created_at?: string
        }
        Relationships: []
      }
      contact_requests: {
        Row: {
          id: string
          reference_id: string
          name: string
          email: string
          phone: string
          company_name: string | null
          subject: string
          message: string
          attachment_path: string | null
          attachment_name: string | null
          attachment_size: number | null
          attachment_type: string | null
          status: Database["public"]["Enums"]["contact_request_status"]
          priority: Database["public"]["Enums"]["contact_request_priority"]
          closed_reason: string | null
          internal_notes: string | null
          status_changed_at: string
          locale: string | null
          source_page: string | null
          ip_hash: string | null
          user_agent: string | null
          notified_at: string | null
          notify_error: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          reference_id: string
          name: string
          email: string
          phone: string
          company_name?: string | null
          subject: string
          message: string
          attachment_path?: string | null
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          status?: Database["public"]["Enums"]["contact_request_status"]
          priority?: Database["public"]["Enums"]["contact_request_priority"]
          closed_reason?: string | null
          internal_notes?: string | null
          status_changed_at?: string
          locale?: string | null
          source_page?: string | null
          ip_hash?: string | null
          user_agent?: string | null
          notified_at?: string | null
          notify_error?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          reference_id?: string
          name?: string
          email?: string
          phone?: string
          company_name?: string | null
          subject?: string
          message?: string
          attachment_path?: string | null
          attachment_name?: string | null
          attachment_size?: number | null
          attachment_type?: string | null
          status?: Database["public"]["Enums"]["contact_request_status"]
          priority?: Database["public"]["Enums"]["contact_request_priority"]
          closed_reason?: string | null
          internal_notes?: string | null
          status_changed_at?: string
          locale?: string | null
          source_page?: string | null
          ip_hash?: string | null
          user_agent?: string | null
          notified_at?: string | null
          notify_error?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      contact_request_status_history: {
        Row: {
          id: number
          request_id: string
          from_status: Database["public"]["Enums"]["contact_request_status"] | null
          to_status: Database["public"]["Enums"]["contact_request_status"]
          changed_by: string | null
          changed_at: string
        }
        Insert: {
          id?: never
          request_id: string
          from_status?: Database["public"]["Enums"]["contact_request_status"] | null
          to_status: Database["public"]["Enums"]["contact_request_status"]
          changed_by?: string | null
          changed_at?: string
        }
        Update: {
          id?: never
          request_id?: string
          from_status?: Database["public"]["Enums"]["contact_request_status"] | null
          to_status?: Database["public"]["Enums"]["contact_request_status"]
          changed_by?: string | null
          changed_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contact_request_status_history_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "contact_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      rate_limit_events: {
        Row: {
          id: number
          key: string
          created_at: string
        }
        Insert: {
          id?: never
          key: string
          created_at?: string
        }
        Update: {
          id?: never
          key?: string
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      hit_rate_limit: {
        Args: { p_key: string; p_max: number; p_window: string }
        Returns: boolean
      }
    }
    Enums: {
      contact_request_status:
        | "new"
        | "in_review"
        | "awaiting_client"
        | "quote_sent"
        | "negotiating"
        | "won"
        | "lost"
        | "rejected"
        | "spam"
      contact_request_priority: "low" | "normal" | "high" | "urgent"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type PublicSchema = Database["public"]

export type Tables<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Row"]
export type TablesInsert<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Insert"]
export type TablesUpdate<T extends keyof PublicSchema["Tables"]> = PublicSchema["Tables"][T]["Update"]
export type Enums<T extends keyof PublicSchema["Enums"]> = PublicSchema["Enums"][T]

export const Constants = {
  public: {
    Enums: {
      contact_request_status: [
        "new",
        "in_review",
        "awaiting_client",
        "quote_sent",
        "negotiating",
        "won",
        "lost",
        "rejected",
        "spam",
      ],
      contact_request_priority: ["low", "normal", "high", "urgent"],
    },
  },
} as const
