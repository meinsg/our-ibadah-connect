export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      consent_records: {
        Row: {
          anonymous_id: string | null
          category: Database["public"]["Enums"]["consent_category"]
          consent_text: string
          consent_version: string
          created_at: string
          id: string
          ip_address: string | null
          region: string | null
          source: string
          status: Database["public"]["Enums"]["consent_status"]
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          anonymous_id?: string | null
          category: Database["public"]["Enums"]["consent_category"]
          consent_text: string
          consent_version: string
          created_at?: string
          id?: string
          ip_address?: string | null
          region?: string | null
          source?: string
          status: Database["public"]["Enums"]["consent_status"]
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          anonymous_id?: string | null
          category?: Database["public"]["Enums"]["consent_category"]
          consent_text?: string
          consent_version?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          region?: string | null
          source?: string
          status?: Database["public"]["Enums"]["consent_status"]
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      prayer_logs: {
        Row: {
          created_at: string
          date_iso: string
          delay_minutes: number | null
          geohash5: string
          id: string
          latitude: number
          location_type: string
          logged_at: string
          longitude: number
          planned_time: string | null
          prayer: string
          status: string
          timezone: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date_iso?: string
          delay_minutes?: number | null
          geohash5: string
          id?: string
          latitude: number
          location_type: string
          logged_at?: string
          longitude: number
          planned_time?: string | null
          prayer: string
          status: string
          timezone?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          date_iso?: string
          delay_minutes?: number | null
          geohash5?: string
          id?: string
          latitude?: number
          location_type?: string
          logged_at?: string
          longitude?: number
          planned_time?: string | null
          prayer?: string
          status?: string
          timezone?: string
          user_id?: string | null
        }
        Relationships: []
      }
      prayer_times: {
        Row: {
          asr: string
          created_at: string
          date: string
          dhuhr: string
          fajr: string
          id: string
          isha: string
          latitude: number
          longitude: number
          maghrib: string
          method: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          asr: string
          created_at?: string
          date: string
          dhuhr: string
          fajr: string
          id?: string
          isha: string
          latitude: number
          longitude: number
          maghrib: string
          method?: string
          user_id: string
        }
        Update: {
          asr?: string
          created_at?: string
          date?: string
          dhuhr?: string
          fajr?: string
          id?: string
          isha?: string
          latitude?: number
          longitude?: number
          maghrib?: string
          method?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string | null
          id: string
          is_admin: boolean
          location_city: string | null
          location_country: string | null
          notification_preferences: Json | null
          prayer_calculation_method: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_status: string
          subscription_tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string | null
          id?: string
          is_admin?: boolean
          location_city?: string | null
          location_country?: string | null
          notification_preferences?: Json | null
          prayer_calculation_method?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string
          subscription_tier?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          full_name?: string | null
          id?: string
          is_admin?: boolean
          location_city?: string | null
          location_country?: string | null
          notification_preferences?: Json | null
          prayer_calculation_method?: string | null
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_status?: string
          subscription_tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_geohash5: {
        Args: { lat: number; lng: number }
        Returns: string
      }
      get_current_consents: {
        Args: { _user_id: string }
        Returns: {
          category: Database["public"]["Enums"]["consent_category"]
          consent_version: string
          status: Database["public"]["Enums"]["consent_status"]
          updated_at: string
        }[]
      }
    }
    Enums: {
      consent_category:
        | "account_service"
        | "analytics"
        | "marketing"
        | "personalization"
        | "cookies"
        | "ad_storage"
        | "ad_user_data"
        | "ad_personalization"
      consent_status: "granted" | "denied" | "withdrawn"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      consent_category: [
        "account_service",
        "analytics",
        "marketing",
        "personalization",
        "cookies",
        "ad_storage",
        "ad_user_data",
        "ad_personalization",
      ],
      consent_status: ["granted", "denied", "withdrawn"],
    },
  },
} as const
