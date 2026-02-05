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
        PostgrestVersion: "14.1"
    }
    public: {
        Tables: {
            baptisms: {
                Row: {
                    cell_name: string
                    created_at: string
                    date: string
                    id: string
                    name: string
                    whatsapp: string
                }
                Insert: {
                    cell_name: string
                    created_at?: string
                    date: string
                    id?: string
                    name: string
                    whatsapp: string
                }
                Update: {
                    cell_name?: string
                    created_at?: string
                    date?: string
                    id?: string
                    name?: string
                    whatsapp?: string
                }
                Relationships: []
            }
            cells: {
                Row: {
                    address: string
                    created_at: string
                    day: string
                    host: string
                    id: string
                    leader: string
                    leader_photo: string | null
                    name: string
                    phone: string
                    region: string
                    secretary: string
                    team: string[]
                    time: string
                    trainee: string
                    type: Database["public"]["Enums"]["cell_type"]
                }
                Insert: {
                    address: string
                    created_at?: string
                    day: string
                    host: string
                    id?: string
                    leader: string
                    leader_photo?: string | null
                    name: string
                    phone: string
                    region: string
                    secretary: string
                    team?: string[]
                    time: string
                    trainee: string
                    type: Database["public"]["Enums"]["cell_type"]
                }
                Update: {
                    address?: string
                    created_at?: string
                    day?: string
                    host?: string
                    id?: string
                    leader?: string
                    leader_photo?: string | null
                    name?: string
                    phone?: string
                    region?: string
                    secretary?: string
                    team?: string[]
                    time?: string
                    trainee?: string
                    type?: Database["public"]["Enums"]["cell_type"]
                }
                Relationships: []
            }
            goals: {
                Row: {
                    cell_type: string
                    created_at: string
                    end_date: string
                    id: string
                    is_completed: boolean
                    name: string
                    objective: string
                    report: string
                    start_date: string
                }
                Insert: {
                    cell_type: string
                    created_at?: string
                    end_date: string
                    id?: string
                    is_completed?: boolean
                    name: string
                    objective: string
                    report: string
                    start_date: string
                }
                Update: {
                    cell_type?: string
                    created_at?: string
                    end_date?: string
                    id?: string
                    is_completed?: boolean
                    name?: string
                    objective?: string
                    report?: string
                    start_date?: string
                }
                Relationships: []
            }
            notifications: {
                Row: {
                    cell_id: string | null
                    created_at: string
                    date: string
                    id: string
                    is_read: boolean
                    message: string
                    title: string
                    type: Database["public"]["Enums"]["notification_type"]
                    visitor_phone: string | null
                }
                Insert: {
                    cell_id?: string | null
                    created_at?: string
                    date: string
                    id?: string
                    is_read?: boolean
                    message: string
                    title: string
                    type: Database["public"]["Enums"]["notification_type"]
                    visitor_phone?: string | null
                }
                Update: {
                    cell_id?: string | null
                    created_at?: string
                    date?: string
                    id?: string
                    is_read?: boolean
                    message?: string
                    title?: string
                    type?: Database["public"]["Enums"]["notification_type"]
                    visitor_phone?: string | null
                }
                Relationships: [
                    {
                        foreignKeyName: "notifications_cell_id_fkey"
                        columns: ["cell_id"]
                        isOneToOne: false
                        referencedRelation: "cells"
                        referencedColumns: ["id"]
                    },
                ]
            }
            reports: {
                Row: {
                    attendance: number
                    cell_id: string
                    cell_name: string
                    children_count: number
                    conversions: number
                    created_at: string
                    date: string
                    first_time_visitors_count: number
                    id: string
                    is_late: boolean | null
                    kids_offering: number
                    offering: number
                    summary: string
                    visitors_count: number
                    weekly_visits: number
                }
                Insert: {
                    attendance?: number
                    cell_id: string
                    cell_name: string
                    children_count?: number
                    conversions?: number
                    created_at?: string
                    date: string
                    first_time_visitors_count?: number
                    id?: string
                    is_late?: boolean | null
                    kids_offering?: number
                    offering?: number
                    summary: string
                    visitors_count?: number
                    weekly_visits?: number
                }
                Update: {
                    attendance?: number
                    cell_id?: string
                    cell_name?: string
                    children_count?: number
                    conversions?: number
                    created_at?: string
                    date?: string
                    first_time_visitors_count?: number
                    id?: string
                    is_late?: boolean | null
                    kids_offering?: number
                    offering?: number
                    summary?: string
                    visitors_count?: number
                    weekly_visits?: number
                }
                Relationships: [
                    {
                        foreignKeyName: "reports_cell_id_fkey"
                        columns: ["cell_id"]
                        isOneToOne: false
                        referencedRelation: "cells"
                        referencedColumns: ["id"]
                    },
                ]
            }
            shares: {
                Row: {
                    created_at: string
                    date: string
                    description: string
                    file_url: string
                    id: string
                    title: string
                }
                Insert: {
                    created_at?: string
                    date: string
                    description: string
                    file_url: string
                    id?: string
                    title: string
                }
                Update: {
                    created_at?: string
                    date?: string
                    description?: string
                    file_url?: string
                    id?: string
                    title?: string
                }
                Relationships: []
            }
            visitors: {
                Row: {
                    address: string
                    created_at: string
                    has_attended_encounter: boolean
                    id: string
                    is_baptized: boolean
                    name: string
                    phone: string
                    report_id: string
                }
                Insert: {
                    address: string
                    created_at?: string
                    has_attended_encounter?: boolean
                    id?: string
                    is_baptized?: boolean
                    name: string
                    phone: string
                    report_id: string
                }
                Update: {
                    address?: string
                    created_at?: string
                    has_attended_encounter?: boolean
                    id?: string
                    is_baptized?: boolean
                    name?: string
                    phone?: string
                    report_id?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "visitors_report_id_fkey"
                        columns: ["report_id"]
                        isOneToOne: false
                        referencedRelation: "reports"
                        referencedColumns: ["id"]
                    },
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
            cell_type: "Adulto" | "Jovem" | "Juvenil"
            notification_type: "visitor" | "late" | "event" | "info" | "notice"
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
    PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
            Row: infer R
        }
    ? R
    : never
    : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
            Row: infer R
        }
    ? R
    : never
    : never

export type TablesInsert<
    PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Insert: infer I
    }
    ? I
    : never
    : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
    }
    ? I
    : never
    : never

export type TablesUpdate<
    PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
        Update: infer U
    }
    ? U
    : never
    : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
    }
    ? U
    : never
    : never

export type Enums<
    PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
    EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
    ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
    : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
    PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
    CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
        schema: keyof Database
    }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
    ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
    : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never
