export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          phone: string
          role: 'shipper' | 'provider'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          phone: string
          role: 'shipper' | 'provider'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          phone?: string
          role?: 'shipper' | 'provider'
          created_at?: string
          updated_at?: string
        }
      }
      profiles: {
        Row: {
          user_id: string
          gst?: string
          location: string
          services?: string[]
          whatsapp_number: string
          company_name?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          user_id: string
          gst?: string
          location: string
          services?: string[]
          whatsapp_number: string
          company_name?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          user_id?: string
          gst?: string
          location?: string
          services?: string[]
          whatsapp_number?: string
          company_name?: string
          created_at?: string
          updated_at?: string
        }
      }
      listings: {
        Row: {
          id: string
          shipper_id: string
          origin: string
          destination: string
          cargo_type: string
          weight: number
          timeline: 'spot' | 'contract'
          description?: string
          requirements?: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          shipper_id: string
          origin: string
          destination: string
          cargo_type: string
          weight: number
          timeline: 'spot' | 'contract'
          description?: string
          requirements?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          shipper_id?: string
          origin?: string
          destination?: string
          cargo_type?: string
          weight?: number
          timeline?: 'spot' | 'contract'
          description?: string
          requirements?: string
          created_at?: string
          updated_at?: string
        }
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
  }
}
