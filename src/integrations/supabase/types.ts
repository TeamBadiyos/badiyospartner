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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      account_deletion_requests: {
        Row: {
          account_type: string
          created_at: string
          email: string | null
          handled_at: string | null
          handled_by: string | null
          id: string
          phone: string
          reason: string | null
          staff_note: string | null
          status: string
          updated_at: string
        }
        Insert: {
          account_type?: string
          created_at?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          phone: string
          reason?: string | null
          staff_note?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          account_type?: string
          created_at?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          phone?: string
          reason?: string | null
          staff_note?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_deletion_requests_handled_by_fkey"
            columns: ["handled_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      addresses: {
        Row: {
          area: string | null
          city: string | null
          created_at: string | null
          full_address: string
          id: string
          is_default: boolean | null
          label: string | null
          landmark_photo_url: string | null
          latitude: number | null
          longitude: number | null
          pincode: string | null
          user_id: string | null
        }
        Insert: {
          area?: string | null
          city?: string | null
          created_at?: string | null
          full_address: string
          id?: string
          is_default?: boolean | null
          label?: string | null
          landmark_photo_url?: string | null
          latitude?: number | null
          longitude?: number | null
          pincode?: string | null
          user_id?: string | null
        }
        Update: {
          area?: string | null
          city?: string | null
          created_at?: string | null
          full_address?: string
          id?: string
          is_default?: boolean | null
          label?: string | null
          landmark_photo_url?: string | null
          latitude?: number | null
          longitude?: number | null
          pincode?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "addresses_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_alert_dispatch_state: {
        Row: {
          id: boolean
          last_dispatch_at: string
        }
        Insert: {
          id?: boolean
          last_dispatch_at?: string
        }
        Update: {
          id?: boolean
          last_dispatch_at?: string
        }
        Relationships: []
      }
      admin_alert_log: {
        Row: {
          created_at: string
          error: string | null
          id: string
          order_id: string
          order_type: string
          status: string
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          order_id: string
          order_type: string
          status: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          order_id?: string
          order_type?: string
          status?: string
        }
        Relationships: []
      }
      admin_alert_queue: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_error: string | null
          next_attempt_at: string
          order_id: string
          order_type: string
          sent_at: string | null
          status: string
          updated_at: string
          v_amount: string
          v_customer: string
          v_order: string
          v_time: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          order_id: string
          order_type: string
          sent_at?: string | null
          status?: string
          updated_at?: string
          v_amount?: string
          v_customer?: string
          v_order?: string
          v_time?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          order_id?: string
          order_type?: string
          sent_at?: string | null
          status?: string
          updated_at?: string
          v_amount?: string
          v_customer?: string
          v_order?: string
          v_time?: string
        }
        Relationships: []
      }
      agreement_templates: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          id: string
          reacceptance_required: boolean
          title: string
          type: string
          version: number
        }
        Insert: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reacceptance_required?: boolean
          title?: string
          type: string
          version: number
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reacceptance_required?: boolean
          title?: string
          type?: string
          version?: number
        }
        Relationships: []
      }
      agreements: {
        Row: {
          accepted_at: string | null
          accepted_device: string | null
          accepted_ip: string | null
          accepted_phone: string | null
          city_id: string | null
          created_at: string
          id: string
          is_reacceptance: boolean
          otp_attempts: number
          otp_expires_at: string | null
          otp_hash: string | null
          paper_path: string | null
          party_id: string
          party_type: string
          rendered_body: string
          sent_by: string | null
          signed_method: string | null
          status: string
          template_id: string
          template_type: string
          template_version: number
          title: string
          vals: Json
        }
        Insert: {
          accepted_at?: string | null
          accepted_device?: string | null
          accepted_ip?: string | null
          accepted_phone?: string | null
          city_id?: string | null
          created_at?: string
          id?: string
          is_reacceptance?: boolean
          otp_attempts?: number
          otp_expires_at?: string | null
          otp_hash?: string | null
          paper_path?: string | null
          party_id: string
          party_type: string
          rendered_body: string
          sent_by?: string | null
          signed_method?: string | null
          status?: string
          template_id: string
          template_type: string
          template_version: number
          title?: string
          vals?: Json
        }
        Update: {
          accepted_at?: string | null
          accepted_device?: string | null
          accepted_ip?: string | null
          accepted_phone?: string | null
          city_id?: string | null
          created_at?: string
          id?: string
          is_reacceptance?: boolean
          otp_attempts?: number
          otp_expires_at?: string | null
          otp_hash?: string | null
          paper_path?: string | null
          party_id?: string
          party_type?: string
          rendered_body?: string
          sent_by?: string | null
          signed_method?: string | null
          status?: string
          template_id?: string
          template_type?: string
          template_version?: number
          title?: string
          vals?: Json
        }
        Relationships: [
          {
            foreignKeyName: "agreements_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agreements_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "agreement_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      app_banners: {
        Row: {
          app_tab: string
          city_id: string | null
          created_at: string
          display_order: number
          ends_at: string | null
          id: string
          image_path: string
          is_active: boolean
          link_target: string | null
          link_type: string
          starts_at: string | null
          title: string
          updated_at: string
        }
        Insert: {
          app_tab?: string
          city_id?: string | null
          created_at?: string
          display_order?: number
          ends_at?: string | null
          id?: string
          image_path: string
          is_active?: boolean
          link_target?: string | null
          link_type?: string
          starts_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          app_tab?: string
          city_id?: string | null
          created_at?: string
          display_order?: number
          ends_at?: string | null
          id?: string
          image_path?: string
          is_active?: boolean
          link_target?: string | null
          link_type?: string
          starts_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_banners_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      app_config: {
        Row: {
          current_version: string
          expert_latest_version: string | null
          expert_latest_version_code: number | null
          expert_min_version_code: number
          expert_play_store_url: string
          id: number
          latest_version_code: number
          min_supported_version: string
          min_supported_version_code: number
          play_store_url: string | null
          updated_at: string
        }
        Insert: {
          current_version?: string
          expert_latest_version?: string | null
          expert_latest_version_code?: number | null
          expert_min_version_code?: number
          expert_play_store_url?: string
          id?: number
          latest_version_code?: number
          min_supported_version?: string
          min_supported_version_code?: number
          play_store_url?: string | null
          updated_at?: string
        }
        Update: {
          current_version?: string
          expert_latest_version?: string | null
          expert_latest_version_code?: number | null
          expert_min_version_code?: number
          expert_play_store_url?: string
          id?: number
          latest_version_code?: number
          min_supported_version?: string
          min_supported_version_code?: number
          play_store_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          actor_id: string
          after_state: Json | null
          before_state: Json | null
          created_at: string
          id: string
          target_id: string | null
          target_table: string
        }
        Insert: {
          action: string
          actor_id: string
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          id?: string
          target_id?: string | null
          target_table: string
        }
        Update: {
          action?: string
          actor_id?: string
          after_state?: Json | null
          before_state?: Json | null
          created_at?: string
          id?: string
          target_id?: string | null
          target_table?: string
        }
        Relationships: []
      }
      availability_overrides: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          is_unavailable: boolean
          reason: string | null
          target_id: string
          target_type: string
          unavailable_from: string | null
          unavailable_until: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_unavailable?: boolean
          reason?: string | null
          target_id: string
          target_type: string
          unavailable_from?: string | null
          unavailable_until?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          is_unavailable?: boolean
          reason?: string | null
          target_id?: string
          target_type?: string
          unavailable_from?: string | null
          unavailable_until?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "availability_overrides_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_broadcast_pings: {
        Row: {
          booking_id: string
          expert_id: string
          last_pinged_at: string
        }
        Insert: {
          booking_id: string
          expert_id: string
          last_pinged_at?: string
        }
        Update: {
          booking_id?: string
          expert_id?: string
          last_pinged_at?: string
        }
        Relationships: []
      }
      booking_expert_handovers: {
        Row: {
          booking_id: string
          created_at: string
          created_by: string | null
          id: string
          minutes_worked: number
          new_expert_id: string
          previous_expert_id: string
          previous_expert_payout: number
          reason: string
          total_payout: number
        }
        Insert: {
          booking_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          minutes_worked?: number
          new_expert_id: string
          previous_expert_id: string
          previous_expert_payout?: number
          reason: string
          total_payout?: number
        }
        Update: {
          booking_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          minutes_worked?: number
          new_expert_id?: string
          previous_expert_id?: string
          previous_expert_payout?: number
          reason?: string
          total_payout?: number
        }
        Relationships: [
          {
            foreignKeyName: "booking_expert_handovers_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_extensions: {
        Row: {
          approval_status: string
          booking_id: string
          created_at: string
          extra_minutes: number
          id: string
          price: number
          razorpay_payment_id: string | null
        }
        Insert: {
          approval_status?: string
          booking_id: string
          created_at?: string
          extra_minutes: number
          id?: string
          price: number
          razorpay_payment_id?: string | null
        }
        Update: {
          approval_status?: string
          booking_id?: string
          created_at?: string
          extra_minutes?: number
          id?: string
          price?: number
          razorpay_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_extensions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_photo_proofs: {
        Row: {
          booking_id: string
          created_at: string
          kind: string
          storage_path: string
          updated_at: string
        }
        Insert: {
          booking_id: string
          created_at?: string
          kind: string
          storage_path: string
          updated_at?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          kind?: string
          storage_path?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_photo_proofs_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_preferred_experts: {
        Row: {
          booking_id: string
          created_at: string
          expert_id: string
          expires_at: string
          id: string
        }
        Insert: {
          booking_id: string
          created_at?: string
          expert_id: string
          expires_at: string
          id?: string
        }
        Update: {
          booking_id?: string
          created_at?: string
          expert_id?: string
          expires_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_preferred_experts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_preferred_experts_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_price_fallback_log: {
        Row: {
          booking_id: string | null
          created_at: string
          id: string
          matched_price_option_id: string | null
          service_category_id: string | null
          service_label: string | null
        }
        Insert: {
          booking_id?: string | null
          created_at?: string
          id?: string
          matched_price_option_id?: string | null
          service_category_id?: string | null
          service_label?: string | null
        }
        Update: {
          booking_id?: string | null
          created_at?: string
          id?: string
          matched_price_option_id?: string | null
          service_category_id?: string | null
          service_label?: string | null
        }
        Relationships: []
      }
      booking_time_adjustments: {
        Row: {
          booking_id: string
          created_at: string
          created_by: string | null
          customer_amount: number
          delta_minutes: number
          expert_pay_delta: number
          extension_id: string | null
          id: string
          money_mode: string
          note: string | null
          reason: string
          refund_status: string | null
        }
        Insert: {
          booking_id: string
          created_at?: string
          created_by?: string | null
          customer_amount?: number
          delta_minutes: number
          expert_pay_delta?: number
          extension_id?: string | null
          id?: string
          money_mode: string
          note?: string | null
          reason: string
          refund_status?: string | null
        }
        Update: {
          booking_id?: string
          created_at?: string
          created_by?: string | null
          customer_amount?: number
          delta_minutes?: number
          expert_pay_delta?: number
          extension_id?: string | null
          id?: string
          money_mode?: string
          note?: string | null
          reason?: string
          refund_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "booking_time_adjustments_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      booking_tips: {
        Row: {
          amount: number
          booking_id: string
          created_at: string
          expert_id: string | null
          id: string
          razorpay_payment_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          booking_id: string
          created_at?: string
          expert_id?: string | null
          id?: string
          razorpay_payment_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          booking_id?: string
          created_at?: string
          expert_id?: string | null
          id?: string
          razorpay_payment_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "booking_tips_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "booking_tips_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
        ]
      }
      bookings: {
        Row: {
          address_id: string | null
          arrived_at: string | null
          assigned_expert_id: string | null
          booking_lat: number | null
          booking_lng: number | null
          booking_number: string | null
          broadcast_started_at: string | null
          cancellation_fee: number | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          city_id: string | null
          commission_rule_id: string | null
          coupon_code: string | null
          coupon_id: string | null
          created_at: string | null
          current_search_radius_km: number | null
          customer_note: string | null
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          discount_amount: number
          dispatch_alert_sent: boolean
          dispatch_exhausted_at: string | null
          end_otp: string | null
          expert_assigned_at: string | null
          expert_payout_batch_id: string | null
          expert_slot_reminder_sent: boolean
          gst_amount: number
          gst_percent: number
          id: string
          is_training: boolean
          last_rebroadcast_at: string | null
          no_expert_alert_sent: boolean
          on_the_way_at: string | null
          onway_alert_sent: boolean
          outside_zone: boolean
          paid_at: string | null
          partner_payout_batch_id: string | null
          price: number
          price_option_id: string | null
          rating: number | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          refund_amount: number | null
          refund_attempts: number
          refund_destination: string | null
          refund_error: string | null
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_status: string | null
          refund_wallet_amount: number | null
          reminder_sent: boolean
          review_text: string | null
          scheduled_date: string | null
          scheduled_reminder_sent: boolean
          scheduled_time_slot: string | null
          service_category_id: string | null
          service_duration_minutes: number
          service_end_at: string | null
          service_label: string
          slot_type: string
          snapshot_expert_payout: number | null
          snapshot_hourly_rate: number | null
          snapshot_hq_share: number | null
          snapshot_partner_payout: number | null
          solar_payout_percent: number | null
          solar_system_kw: number | null
          staff_note: string | null
          start_otp: string | null
          started_at: string | null
          status: string
          total_amount: number
          training_expert_ids: string[]
          travel_expert_share_pct: number | null
          travel_fee: number
          travel_fee_gst: number
          updated_at: string | null
          user_id: string | null
          zone_id: string | null
        }
        Insert: {
          address_id?: string | null
          arrived_at?: string | null
          assigned_expert_id?: string | null
          booking_lat?: number | null
          booking_lng?: number | null
          booking_number?: string | null
          broadcast_started_at?: string | null
          cancellation_fee?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city_id?: string | null
          commission_rule_id?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          created_at?: string | null
          current_search_radius_km?: number | null
          customer_note?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          discount_amount?: number
          dispatch_alert_sent?: boolean
          dispatch_exhausted_at?: string | null
          end_otp?: string | null
          expert_assigned_at?: string | null
          expert_payout_batch_id?: string | null
          expert_slot_reminder_sent?: boolean
          gst_amount?: number
          gst_percent?: number
          id?: string
          is_training?: boolean
          last_rebroadcast_at?: string | null
          no_expert_alert_sent?: boolean
          on_the_way_at?: string | null
          onway_alert_sent?: boolean
          outside_zone?: boolean
          paid_at?: string | null
          partner_payout_batch_id?: string | null
          price: number
          price_option_id?: string | null
          rating?: number | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          refund_amount?: number | null
          refund_attempts?: number
          refund_destination?: string | null
          refund_error?: string | null
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_status?: string | null
          refund_wallet_amount?: number | null
          reminder_sent?: boolean
          review_text?: string | null
          scheduled_date?: string | null
          scheduled_reminder_sent?: boolean
          scheduled_time_slot?: string | null
          service_category_id?: string | null
          service_duration_minutes: number
          service_end_at?: string | null
          service_label: string
          slot_type: string
          snapshot_expert_payout?: number | null
          snapshot_hourly_rate?: number | null
          snapshot_hq_share?: number | null
          snapshot_partner_payout?: number | null
          solar_payout_percent?: number | null
          solar_system_kw?: number | null
          staff_note?: string | null
          start_otp?: string | null
          started_at?: string | null
          status?: string
          total_amount?: number
          training_expert_ids?: string[]
          travel_expert_share_pct?: number | null
          travel_fee?: number
          travel_fee_gst?: number
          updated_at?: string | null
          user_id?: string | null
          zone_id?: string | null
        }
        Update: {
          address_id?: string | null
          arrived_at?: string | null
          assigned_expert_id?: string | null
          booking_lat?: number | null
          booking_lng?: number | null
          booking_number?: string | null
          broadcast_started_at?: string | null
          cancellation_fee?: number | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city_id?: string | null
          commission_rule_id?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          created_at?: string | null
          current_search_radius_km?: number | null
          customer_note?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          discount_amount?: number
          dispatch_alert_sent?: boolean
          dispatch_exhausted_at?: string | null
          end_otp?: string | null
          expert_assigned_at?: string | null
          expert_payout_batch_id?: string | null
          expert_slot_reminder_sent?: boolean
          gst_amount?: number
          gst_percent?: number
          id?: string
          is_training?: boolean
          last_rebroadcast_at?: string | null
          no_expert_alert_sent?: boolean
          on_the_way_at?: string | null
          onway_alert_sent?: boolean
          outside_zone?: boolean
          paid_at?: string | null
          partner_payout_batch_id?: string | null
          price?: number
          price_option_id?: string | null
          rating?: number | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          refund_amount?: number | null
          refund_attempts?: number
          refund_destination?: string | null
          refund_error?: string | null
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_status?: string | null
          refund_wallet_amount?: number | null
          reminder_sent?: boolean
          review_text?: string | null
          scheduled_date?: string | null
          scheduled_reminder_sent?: boolean
          scheduled_time_slot?: string | null
          service_category_id?: string | null
          service_duration_minutes?: number
          service_end_at?: string | null
          service_label?: string
          slot_type?: string
          snapshot_expert_payout?: number | null
          snapshot_hourly_rate?: number | null
          snapshot_hq_share?: number | null
          snapshot_partner_payout?: number | null
          solar_payout_percent?: number | null
          solar_system_kw?: number | null
          staff_note?: string | null
          start_otp?: string | null
          started_at?: string | null
          status?: string
          total_amount?: number
          training_expert_ids?: string[]
          travel_expert_share_pct?: number | null
          travel_fee?: number
          travel_fee_gst?: number
          updated_at?: string | null
          user_id?: string | null
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bookings_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_assigned_expert_id_fkey"
            columns: ["assigned_expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_commission_rule_id_fkey"
            columns: ["commission_rule_id"]
            isOneToOne: false
            referencedRelation: "commission_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_expert_payout_batch_id_fkey"
            columns: ["expert_payout_batch_id"]
            isOneToOne: false
            referencedRelation: "payout_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_partner_payout_batch_id_fkey"
            columns: ["partner_payout_batch_id"]
            isOneToOne: false
            referencedRelation: "payout_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_price_option_id_fkey"
            columns: ["price_option_id"]
            isOneToOne: false
            referencedRelation: "service_price_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_service_category_id_fkey"
            columns: ["service_category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookings_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      bulk_dispatch_plans: {
        Row: {
          cost_per_extra_trip: number | null
          created_at: string
          id: string
          is_active: boolean
          manual_enabled: boolean
          max_drops_per_batch: number
          name: string
          qty_enabled: boolean
          qty_threshold: number | null
          service_minutes_per_drop: number
          slot_times: string[]
          slots_enabled: boolean
          time_per_drop_min: number
          updated_at: string
        }
        Insert: {
          cost_per_extra_trip?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          manual_enabled?: boolean
          max_drops_per_batch?: number
          name: string
          qty_enabled?: boolean
          qty_threshold?: number | null
          service_minutes_per_drop?: number
          slot_times?: string[]
          slots_enabled?: boolean
          time_per_drop_min?: number
          updated_at?: string
        }
        Update: {
          cost_per_extra_trip?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          manual_enabled?: boolean
          max_drops_per_batch?: number
          name?: string
          qty_enabled?: boolean
          qty_threshold?: number | null
          service_minutes_per_drop?: number
          slot_times?: string[]
          slots_enabled?: boolean
          time_per_drop_min?: number
          updated_at?: string
        }
        Relationships: []
      }
      bulk_pricing_plans: {
        Row: {
          base_fare: number
          cancel_fee_type: string
          cancel_fee_value: number
          commission_pct: number
          created_at: string
          drop_count_basis: string
          extra_drop_fee: number
          id: string
          included_km: number
          is_active: boolean
          min_fare: number
          name: string
          per_km: number
          return_per_km: number
          updated_at: string
        }
        Insert: {
          base_fare?: number
          cancel_fee_type?: string
          cancel_fee_value?: number
          commission_pct?: number
          created_at?: string
          drop_count_basis?: string
          extra_drop_fee?: number
          id?: string
          included_km?: number
          is_active?: boolean
          min_fare?: number
          name: string
          per_km?: number
          return_per_km?: number
          updated_at?: string
        }
        Update: {
          base_fare?: number
          cancel_fee_type?: string
          cancel_fee_value?: number
          commission_pct?: number
          created_at?: string
          drop_count_basis?: string
          extra_drop_fee?: number
          id?: string
          included_km?: number
          is_active?: boolean
          min_fare?: number
          name?: string
          per_km?: number
          return_per_km?: number
          updated_at?: string
        }
        Relationships: []
      }
      business_batch_wake_state: {
        Row: {
          id: boolean
          last_wake_at: string
        }
        Insert: {
          id?: boolean
          last_wake_at?: string
        }
        Update: {
          id?: boolean
          last_wake_at?: string
        }
        Relationships: []
      }
      business_batches: {
        Row: {
          claimed_at: string | null
          courier_order_id: string | null
          created_at: string
          dispatch_run_id: string | null
          distance_km: number | null
          distance_source: string | null
          drop_labels: Json
          drops_count: number
          fail_reason: string | null
          fare_breakdown: Json
          id: string
          merchant_id: string
          pickup_point_id: string
          receiver_order: string[] | null
          status: string
          total_amount: number
          trigger: string
          trip_label: string | null
          trip_no: number | null
          updated_at: string
          zone_id: string | null
        }
        Insert: {
          claimed_at?: string | null
          courier_order_id?: string | null
          created_at?: string
          dispatch_run_id?: string | null
          distance_km?: number | null
          distance_source?: string | null
          drop_labels?: Json
          drops_count?: number
          fail_reason?: string | null
          fare_breakdown?: Json
          id?: string
          merchant_id: string
          pickup_point_id: string
          receiver_order?: string[] | null
          status?: string
          total_amount?: number
          trigger: string
          trip_label?: string | null
          trip_no?: number | null
          updated_at?: string
          zone_id?: string | null
        }
        Update: {
          claimed_at?: string | null
          courier_order_id?: string | null
          created_at?: string
          dispatch_run_id?: string | null
          distance_km?: number | null
          distance_source?: string | null
          drop_labels?: Json
          drops_count?: number
          fail_reason?: string | null
          fare_breakdown?: Json
          id?: string
          merchant_id?: string
          pickup_point_id?: string
          receiver_order?: string[] | null
          status?: string
          total_amount?: number
          trigger?: string
          trip_label?: string | null
          trip_no?: number | null
          updated_at?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_batches_courier_order_id_fkey"
            columns: ["courier_order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_batches_dispatch_run_id_fkey"
            columns: ["dispatch_run_id"]
            isOneToOne: false
            referencedRelation: "business_dispatch_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_batches_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_batches_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_batches_pickup_point_id_fkey"
            columns: ["pickup_point_id"]
            isOneToOne: false
            referencedRelation: "business_pickup_points"
            referencedColumns: ["id"]
          },
        ]
      }
      business_delivery_proofs: {
        Row: {
          accuracy_m: number | null
          captured_at: string | null
          courier_order_id: string
          created_at: string
          distance_from_pin_m: number | null
          expert_id: string | null
          id: string
          kind: string
          lat: number | null
          lng: number | null
          location_unverified: boolean
          merchant_id: string
          receiver_id: string | null
          seal_codes: string[]
          stop_id: string
          storage_path: string
        }
        Insert: {
          accuracy_m?: number | null
          captured_at?: string | null
          courier_order_id: string
          created_at?: string
          distance_from_pin_m?: number | null
          expert_id?: string | null
          id?: string
          kind?: string
          lat?: number | null
          lng?: number | null
          location_unverified?: boolean
          merchant_id: string
          receiver_id?: string | null
          seal_codes?: string[]
          stop_id: string
          storage_path: string
        }
        Update: {
          accuracy_m?: number | null
          captured_at?: string | null
          courier_order_id?: string
          created_at?: string
          distance_from_pin_m?: number | null
          expert_id?: string | null
          id?: string
          kind?: string
          lat?: number | null
          lng?: number | null
          location_unverified?: boolean
          merchant_id?: string
          receiver_id?: string | null
          seal_codes?: string[]
          stop_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_delivery_proofs_courier_order_id_fkey"
            columns: ["courier_order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_delivery_proofs_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_delivery_proofs_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_delivery_proofs_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "business_receivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_delivery_proofs_stop_id_fkey"
            columns: ["stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      business_dispatch_runs: {
        Row: {
          claimed_at: string | null
          created_at: string
          drops: number
          error: string | null
          held_drops: number
          id: string
          merchant_id: string
          method: string | null
          min_trip_drops: number | null
          pickup_point_id: string
          skipped: Json
          status: string
          total_km: number
          trigger: string
          trips: number
          updated_at: string
        }
        Insert: {
          claimed_at?: string | null
          created_at?: string
          drops?: number
          error?: string | null
          held_drops?: number
          id?: string
          merchant_id: string
          method?: string | null
          min_trip_drops?: number | null
          pickup_point_id: string
          skipped?: Json
          status?: string
          total_km?: number
          trigger: string
          trips?: number
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          drops?: number
          error?: string | null
          held_drops?: number
          id?: string
          merchant_id?: string
          method?: string | null
          min_trip_drops?: number | null
          pickup_point_id?: string
          skipped?: Json
          status?: string
          total_km?: number
          trigger?: string
          trips?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_dispatch_runs_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_dispatch_runs_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_dispatch_runs_pickup_point_id_fkey"
            columns: ["pickup_point_id"]
            isOneToOne: false
            referencedRelation: "business_pickup_points"
            referencedColumns: ["id"]
          },
        ]
      }
      business_dispatch_state: {
        Row: {
          last_notice_date: string | null
          last_notice_time: string | null
          last_slot_date: string | null
          last_slot_time: string | null
          merchant_id: string
        }
        Insert: {
          last_notice_date?: string | null
          last_notice_time?: string | null
          last_slot_date?: string | null
          last_slot_time?: string | null
          merchant_id: string
        }
        Update: {
          last_notice_date?: string | null
          last_notice_time?: string | null
          last_slot_date?: string | null
          last_slot_time?: string | null
          merchant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_dispatch_state_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_dispatch_state_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_interest_leads: {
        Row: {
          business_name: string | null
          category_interested: string
          city: string
          created_at: string
          id: string
          owner_name: string
          phone: string
        }
        Insert: {
          business_name?: string | null
          category_interested: string
          city?: string
          created_at?: string
          id?: string
          owner_name: string
          phone: string
        }
        Update: {
          business_name?: string | null
          category_interested?: string
          city?: string
          created_at?: string
          id?: string
          owner_name?: string
          phone?: string
        }
        Relationships: []
      }
      business_orders: {
        Row: {
          batch_id: string | null
          batched_at: string | null
          cancel_reason: string | null
          cancelled_at: string | null
          city_id: string | null
          courier_order_id: string | null
          created_at: string
          created_by_label: string | null
          delivered_at: string | null
          description: string | null
          dispatch_run_id: string | null
          drop_stop_id: string | null
          entry_method: string | null
          id: string
          merchant_id: string
          packet_count: number
          parcel_id: string | null
          pickup_point_id: string
          receiver_id: string
          reference_no: string | null
          requeued_from_id: string | null
          seal_code: string | null
          status: string
          updated_at: string
        }
        Insert: {
          batch_id?: string | null
          batched_at?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          city_id?: string | null
          courier_order_id?: string | null
          created_at?: string
          created_by_label?: string | null
          delivered_at?: string | null
          description?: string | null
          dispatch_run_id?: string | null
          drop_stop_id?: string | null
          entry_method?: string | null
          id?: string
          merchant_id: string
          packet_count?: number
          parcel_id?: string | null
          pickup_point_id: string
          receiver_id: string
          reference_no?: string | null
          requeued_from_id?: string | null
          seal_code?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          batch_id?: string | null
          batched_at?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          city_id?: string | null
          courier_order_id?: string | null
          created_at?: string
          created_by_label?: string | null
          delivered_at?: string | null
          description?: string | null
          dispatch_run_id?: string | null
          drop_stop_id?: string | null
          entry_method?: string | null
          id?: string
          merchant_id?: string
          packet_count?: number
          parcel_id?: string | null
          pickup_point_id?: string
          receiver_id?: string
          reference_no?: string | null
          requeued_from_id?: string | null
          seal_code?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_orders_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "business_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_courier_order_id_fkey"
            columns: ["courier_order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_dispatch_run_id_fkey"
            columns: ["dispatch_run_id"]
            isOneToOne: false
            referencedRelation: "business_dispatch_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_drop_stop_id_fkey"
            columns: ["drop_stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_parcel_id_fkey"
            columns: ["parcel_id"]
            isOneToOne: false
            referencedRelation: "courier_order_parcels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_pickup_point_id_fkey"
            columns: ["pickup_point_id"]
            isOneToOne: false
            referencedRelation: "business_pickup_points"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "business_receivers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_requeued_from_id_fkey"
            columns: ["requeued_from_id"]
            isOneToOne: false
            referencedRelation: "business_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_orders_seal_code_fkey"
            columns: ["seal_code"]
            isOneToOne: true
            referencedRelation: "business_seal_stickers"
            referencedColumns: ["code"]
          },
        ]
      }
      business_pickup_points: {
        Row: {
          address: string
          contact_name: string | null
          contact_phone: string | null
          created_at: string
          id: string
          is_active: boolean
          is_default: boolean
          lat: number
          lng: number
          merchant_id: string
          name: string
          updated_at: string
        }
        Insert: {
          address: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          lat: number
          lng: number
          merchant_id: string
          name: string
          updated_at?: string
        }
        Update: {
          address?: string
          contact_name?: string | null
          contact_phone?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_default?: boolean
          lat?: number
          lng?: number
          merchant_id?: string
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_pickup_points_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_pickup_points_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_profiles: {
        Row: {
          auto_qty_enabled: boolean
          auto_time_enabled: boolean
          batch_capacity: number
          business_name: string
          city: string | null
          courier_type_id: string | null
          created_at: string
          dispatch_plan_id: string | null
          drop_proof_mode: string
          gstin: string | null
          low_balance_threshold: number
          merchant_id: string
          pricing_plan_id: string | null
          proof_geofence_m: number | null
          proof_retention_days: number
          qty_threshold: number
          time_slab_minutes: number
          updated_at: string
          vehicle_type_id: string | null
        }
        Insert: {
          auto_qty_enabled?: boolean
          auto_time_enabled?: boolean
          batch_capacity?: number
          business_name: string
          city?: string | null
          courier_type_id?: string | null
          created_at?: string
          dispatch_plan_id?: string | null
          drop_proof_mode?: string
          gstin?: string | null
          low_balance_threshold?: number
          merchant_id: string
          pricing_plan_id?: string | null
          proof_geofence_m?: number | null
          proof_retention_days?: number
          qty_threshold?: number
          time_slab_minutes?: number
          updated_at?: string
          vehicle_type_id?: string | null
        }
        Update: {
          auto_qty_enabled?: boolean
          auto_time_enabled?: boolean
          batch_capacity?: number
          business_name?: string
          city?: string | null
          courier_type_id?: string | null
          created_at?: string
          dispatch_plan_id?: string | null
          drop_proof_mode?: string
          gstin?: string | null
          low_balance_threshold?: number
          merchant_id?: string
          pricing_plan_id?: string | null
          proof_geofence_m?: number | null
          proof_retention_days?: number
          qty_threshold?: number
          time_slab_minutes?: number
          updated_at?: string
          vehicle_type_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_profiles_courier_type_id_fkey"
            columns: ["courier_type_id"]
            isOneToOne: false
            referencedRelation: "courier_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_profiles_dispatch_plan_id_fkey"
            columns: ["dispatch_plan_id"]
            isOneToOne: false
            referencedRelation: "bulk_dispatch_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_profiles_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_profiles_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_profiles_pricing_plan_id_fkey"
            columns: ["pricing_plan_id"]
            isOneToOne: false
            referencedRelation: "bulk_pricing_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_profiles_vehicle_type_id_fkey"
            columns: ["vehicle_type_id"]
            isOneToOne: false
            referencedRelation: "courier_vehicle_types"
            referencedColumns: ["id"]
          },
        ]
      }
      business_qty_check_state: {
        Row: {
          last_check_at: string
          merchant_id: string
          pickup_point_id: string
        }
        Insert: {
          last_check_at?: string
          merchant_id: string
          pickup_point_id: string
        }
        Update: {
          last_check_at?: string
          merchant_id?: string
          pickup_point_id?: string
        }
        Relationships: []
      }
      business_receivers: {
        Row: {
          address: string
          contact_name: string | null
          contact_phone: string
          created_at: string
          created_by_label: string | null
          id: string
          is_active: boolean
          lat: number
          lng: number
          merchant_id: string
          name: string
          notes: string | null
          updated_at: string
          verified_at: string | null
          verified_lat: number | null
          verified_lng: number | null
        }
        Insert: {
          address: string
          contact_name?: string | null
          contact_phone: string
          created_at?: string
          created_by_label?: string | null
          id?: string
          is_active?: boolean
          lat: number
          lng: number
          merchant_id: string
          name: string
          notes?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_lat?: number | null
          verified_lng?: number | null
        }
        Update: {
          address?: string
          contact_name?: string | null
          contact_phone?: string
          created_at?: string
          created_by_label?: string | null
          id?: string
          is_active?: boolean
          lat?: number
          lng?: number
          merchant_id?: string
          name?: string
          notes?: string | null
          updated_at?: string
          verified_at?: string | null
          verified_lat?: number | null
          verified_lng?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "business_receivers_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_receivers_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_seal_batches: {
        Row: {
          assigned_at: string | null
          batch_no: number
          charge_amount: number
          created_at: string
          created_by: string | null
          id: string
          merchant_id: string | null
          notes: string | null
          serial_from: number
          serial_to: number
        }
        Insert: {
          assigned_at?: string | null
          batch_no?: number
          charge_amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          merchant_id?: string | null
          notes?: string | null
          serial_from: number
          serial_to: number
        }
        Update: {
          assigned_at?: string | null
          batch_no?: number
          charge_amount?: number
          created_at?: string
          created_by?: string | null
          id?: string
          merchant_id?: string | null
          notes?: string | null
          serial_from?: number
          serial_to?: number
        }
        Relationships: [
          {
            foreignKeyName: "business_seal_batches_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_seal_batches_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_seal_stickers: {
        Row: {
          batch_id: string
          business_order_id: string | null
          code: string
          entry_method: string | null
          merchant_id: string | null
          serial: number
          status: string
          used_at: string | null
          void_reason: string | null
          voided_at: string | null
        }
        Insert: {
          batch_id: string
          business_order_id?: string | null
          code: string
          entry_method?: string | null
          merchant_id?: string | null
          serial: number
          status?: string
          used_at?: string | null
          void_reason?: string | null
          voided_at?: string | null
        }
        Update: {
          batch_id?: string
          business_order_id?: string | null
          code?: string
          entry_method?: string | null
          merchant_id?: string | null
          serial?: number
          status?: string
          used_at?: string | null
          void_reason?: string | null
          voided_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_seal_stickers_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "business_seal_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_seal_stickers_business_order_id_fkey"
            columns: ["business_order_id"]
            isOneToOne: true
            referencedRelation: "business_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_seal_stickers_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_seal_stickers_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_slot_notice_log: {
        Row: {
          notice_date: string
          notified_at: string
          slot_time: string
        }
        Insert: {
          notice_date: string
          notified_at?: string
          slot_time: string
        }
        Update: {
          notice_date?: string
          notified_at?: string
          slot_time?: string
        }
        Relationships: []
      }
      business_trip_counters: {
        Row: {
          day: string
          last_no: number
          merchant_id: string
          updated_at: string
        }
        Insert: {
          day: string
          last_no?: number
          merchant_id: string
          updated_at?: string
        }
        Update: {
          day?: string
          last_no?: number
          merchant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_trip_counters_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_counters_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: true
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      business_trip_packets: {
        Row: {
          batch_id: string
          code: string
          courier_order_id: string
          created_at: string
          drop_entry_method: string | null
          drop_label: string
          drop_stop_id: string
          id: string
          packet_no: number
          packet_total: number
          pickup_entry_method: string | null
          scanned_drop_at: string | null
          scanned_pickup_at: string | null
        }
        Insert: {
          batch_id: string
          code: string
          courier_order_id: string
          created_at?: string
          drop_entry_method?: string | null
          drop_label: string
          drop_stop_id: string
          id?: string
          packet_no: number
          packet_total: number
          pickup_entry_method?: string | null
          scanned_drop_at?: string | null
          scanned_pickup_at?: string | null
        }
        Update: {
          batch_id?: string
          code?: string
          courier_order_id?: string
          created_at?: string
          drop_entry_method?: string | null
          drop_label?: string
          drop_stop_id?: string
          id?: string
          packet_no?: number
          packet_total?: number
          pickup_entry_method?: string | null
          scanned_drop_at?: string | null
          scanned_pickup_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_trip_packets_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "business_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_packets_courier_order_id_fkey"
            columns: ["courier_order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_packets_drop_stop_id_fkey"
            columns: ["drop_stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      business_trip_removed_packets: {
        Row: {
          batch_id: string | null
          business_order_id: string | null
          code: string | null
          courier_order_id: string | null
          drop_label: string | null
          id: string
          merchant_id: string
          notes: string | null
          reason_code: string
          receiver_id: string | null
          removal_id: string
          removed_at: string
          removed_by: string
          removed_by_id: string | null
        }
        Insert: {
          batch_id?: string | null
          business_order_id?: string | null
          code?: string | null
          courier_order_id?: string | null
          drop_label?: string | null
          id?: string
          merchant_id: string
          notes?: string | null
          reason_code: string
          receiver_id?: string | null
          removal_id: string
          removed_at?: string
          removed_by: string
          removed_by_id?: string | null
        }
        Update: {
          batch_id?: string | null
          business_order_id?: string | null
          code?: string | null
          courier_order_id?: string | null
          drop_label?: string | null
          id?: string
          merchant_id?: string
          notes?: string | null
          reason_code?: string
          receiver_id?: string | null
          removal_id?: string
          removed_at?: string
          removed_by?: string
          removed_by_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "business_trip_removed_packets_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "business_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_trip_removed_packets_business_order_id_fkey"
            columns: ["business_order_id"]
            isOneToOne: false
            referencedRelation: "business_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      business_wallet_topups: {
        Row: {
          amount: number
          created_at: string
          created_by_label: string | null
          id: string
          merchant_id: string
          paid_at: string | null
          razorpay_order_id: string
          razorpay_payment_id: string | null
          status: string
        }
        Insert: {
          amount: number
          created_at?: string
          created_by_label?: string | null
          id?: string
          merchant_id: string
          paid_at?: string | null
          razorpay_order_id: string
          razorpay_payment_id?: string | null
          status?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by_label?: string | null
          id?: string
          merchant_id?: string
          paid_at?: string | null
          razorpay_order_id?: string
          razorpay_payment_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "business_wallet_topups_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "business_wallet_topups_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_deliveries: {
        Row: {
          campaign_id: string
          error: string | null
          id: string
          sent_at: string
          status: string
          user_id: string
        }
        Insert: {
          campaign_id: string
          error?: string | null
          id?: string
          sent_at?: string
          status?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          error?: string | null
          id?: string
          sent_at?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_deliveries_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      capacity_messages: {
        Row: {
          city: string
          created_at: string
          id: string
          is_active: boolean
          message_key: string
          message_text: string
          updated_at: string
        }
        Insert: {
          city?: string
          created_at?: string
          id?: string
          is_active?: boolean
          message_key: string
          message_text: string
          updated_at?: string
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          is_active?: boolean
          message_key?: string
          message_text?: string
          updated_at?: string
        }
        Relationships: []
      }
      catalog_categories: {
        Row: {
          city_id: string | null
          created_at: string
          icon: string | null
          id: string
          image_path: string | null
          is_active: boolean
          is_other: boolean
          name: string
          name_mr: string | null
          service_type: string
          sort_order: number
        }
        Insert: {
          city_id?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          is_other?: boolean
          name: string
          name_mr?: string | null
          service_type: string
          sort_order?: number
        }
        Update: {
          city_id?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          is_other?: boolean
          name?: string
          name_mr?: string | null
          service_type?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "catalog_categories_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      category_suggestions: {
        Row: {
          category_id: string | null
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          merchant_id: string
          product_id: string | null
          reason: string | null
          service_type: string
          source: string
          status: string
          submitted_by: string | null
          suggested_name: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          merchant_id: string
          product_id?: string | null
          reason?: string | null
          service_type: string
          source?: string
          status?: string
          submitted_by?: string | null
          suggested_name: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          merchant_id?: string
          product_id?: string | null
          reason?: string | null
          service_type?: string
          source?: string
          status?: string
          submitted_by?: string | null
          suggested_name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "category_suggestions_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_suggestions_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_suggestions_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_suggestions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "category_suggestions_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
        ]
      }
      cities: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          name: string
          state: string
          state_code: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          state?: string
          state_code?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          state?: string
          state_code?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      city_boundaries: {
        Row: {
          city_id: string
          geom: unknown
          saved_by: string | null
          source: string
          updated_at: string
        }
        Insert: {
          city_id: string
          geom: unknown
          saved_by?: string | null
          source?: string
          updated_at?: string
        }
        Update: {
          city_id?: string
          geom?: unknown
          saved_by?: string | null
          source?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_boundaries_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: true
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      city_interest_leads: {
        Row: {
          city: string
          created_at: string
          id: string
          name: string
          phone: string
        }
        Insert: {
          city: string
          created_at?: string
          id?: string
          name: string
          phone: string
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          name?: string
          phone?: string
        }
        Relationships: []
      }
      city_ops_settings: {
        Row: {
          city_id: string
          key: string
          updated_at: string
          updated_by: string | null
          value: string | null
        }
        Insert: {
          city_id: string
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Update: {
          city_id?: string
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "city_ops_settings_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      city_price_options: {
        Row: {
          city_id: string
          customer_price: number
          expert_payout: number
          is_active: boolean
          offer_enabled: boolean
          offer_price: number | null
          partner_commission: number
          price_option_id: string
          strikethrough_price: number | null
          updated_at: string
        }
        Insert: {
          city_id: string
          customer_price: number
          expert_payout?: number
          is_active?: boolean
          offer_enabled?: boolean
          offer_price?: number | null
          partner_commission?: number
          price_option_id: string
          strikethrough_price?: number | null
          updated_at?: string
        }
        Update: {
          city_id?: string
          customer_price?: number
          expert_payout?: number
          is_active?: boolean
          offer_enabled?: boolean
          offer_price?: number | null
          partner_commission?: number
          price_option_id?: string
          strikethrough_price?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_price_options_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "city_price_options_price_option_id_fkey"
            columns: ["price_option_id"]
            isOneToOne: false
            referencedRelation: "service_price_options"
            referencedColumns: ["id"]
          },
        ]
      }
      city_service_settings: {
        Row: {
          city_id: string
          default_accept_timeout_minutes: number | null
          delivery_base_fare: number
          delivery_included_km: number
          delivery_min_fare: number | null
          delivery_per_km: number | null
          delivery_platform_fee: number
          launch_progress_pct: number | null
          rider_share_pct: number | null
          service_key: string
          timings: Json | null
          updated_at: string
        }
        Insert: {
          city_id: string
          default_accept_timeout_minutes?: number | null
          delivery_base_fare?: number
          delivery_included_km?: number
          delivery_min_fare?: number | null
          delivery_per_km?: number | null
          delivery_platform_fee?: number
          launch_progress_pct?: number | null
          rider_share_pct?: number | null
          service_key: string
          timings?: Json | null
          updated_at?: string
        }
        Update: {
          city_id?: string
          default_accept_timeout_minutes?: number | null
          delivery_base_fare?: number
          delivery_included_km?: number
          delivery_min_fare?: number | null
          delivery_per_km?: number | null
          delivery_platform_fee?: number
          launch_progress_pct?: number | null
          rider_share_pct?: number | null
          service_key?: string
          timings?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "city_service_settings_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      coin_redemptions: {
        Row: {
          coins: number
          created_at: string
          id: string
          razorpay_order_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          coins: number
          created_at?: string
          id?: string
          razorpay_order_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          coins?: number
          created_at?: string
          id?: string
          razorpay_order_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      commission_rules: {
        Row: {
          created_at: string
          expert_type: string
          expert_value: number
          id: string
          is_active: boolean
          min_hq_share: number
          notes: string | null
          partner_type: string
          partner_value: number
          price_option_id: string | null
          scope: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          expert_type?: string
          expert_value?: number
          id?: string
          is_active?: boolean
          min_hq_share?: number
          notes?: string | null
          partner_type?: string
          partner_value?: number
          price_option_id?: string | null
          scope?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          expert_type?: string
          expert_value?: number
          id?: string
          is_active?: boolean
          min_hq_share?: number
          notes?: string | null
          partner_type?: string
          partner_value?: number
          price_option_id?: string | null
          scope?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_rules_price_option_id_fkey"
            columns: ["price_option_id"]
            isOneToOne: false
            referencedRelation: "service_price_options"
            referencedColumns: ["id"]
          },
        ]
      }
      coupon_attempt_logs: {
        Row: {
          code_attempted: string | null
          created_at: string
          id: string
          reason: string | null
          user_id: string
        }
        Insert: {
          code_attempted?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          user_id: string
        }
        Update: {
          code_attempted?: string | null
          created_at?: string
          id?: string
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      coupon_phone_grants: {
        Row: {
          converted_at: string | null
          converted_user_id: string | null
          coupon_id: string
          created_at: string
          created_by: string | null
          id: string
          phone10: string
        }
        Insert: {
          converted_at?: string | null
          converted_user_id?: string | null
          coupon_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          phone10: string
        }
        Update: {
          converted_at?: string | null
          converted_user_id?: string | null
          coupon_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          phone10?: string
        }
        Relationships: [
          {
            foreignKeyName: "coupon_phone_grants_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
        ]
      }
      coupon_redemptions: {
        Row: {
          base_amount: number
          booking_id: string | null
          coupon_id: string
          created_at: string
          discount_amount: number
          id: string
          razorpay_order_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          base_amount?: number
          booking_id?: string | null
          coupon_id: string
          created_at?: string
          discount_amount?: number
          id?: string
          razorpay_order_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          base_amount?: number
          booking_id?: string | null
          coupon_id?: string
          created_at?: string
          discount_amount?: number
          id?: string
          razorpay_order_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "coupon_redemptions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupon_redemptions_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
        ]
      }
      coupons: {
        Row: {
          applicable_category_ids: string[] | null
          audience: string
          city_id: string | null
          code: string
          created_at: string
          created_by: string | null
          description: string | null
          discount_type: string
          discount_value: number
          free_price_option_id: string | null
          id: string
          is_active: boolean
          max_discount: number | null
          min_order_amount: number
          per_user_limit: number
          show_in_list: boolean
          title: string
          total_usage_limit: number | null
          updated_at: string
          used_count: number
          valid_from: string
          valid_until: string | null
        }
        Insert: {
          applicable_category_ids?: string[] | null
          audience?: string
          city_id?: string | null
          code: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          free_price_option_id?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order_amount?: number
          per_user_limit?: number
          show_in_list?: boolean
          title?: string
          total_usage_limit?: number | null
          updated_at?: string
          used_count?: number
          valid_from?: string
          valid_until?: string | null
        }
        Update: {
          applicable_category_ids?: string[] | null
          audience?: string
          city_id?: string | null
          code?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          discount_type?: string
          discount_value?: number
          free_price_option_id?: string | null
          id?: string
          is_active?: boolean
          max_discount?: number | null
          min_order_amount?: number
          per_user_limit?: number
          show_in_list?: boolean
          title?: string
          total_usage_limit?: number | null
          updated_at?: string
          used_count?: number
          valid_from?: string
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "coupons_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coupons_free_price_option_id_fkey"
            columns: ["free_price_option_id"]
            isOneToOne: false
            referencedRelation: "service_price_options"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_location_read_log: {
        Row: {
          created_at: string
          customer_id: string
          id: string
        }
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
        }
        Relationships: []
      }
      courier_offers: {
        Row: {
          created_at: string
          distance_km: number | null
          expert_id: string
          expires_at: string
          id: string
          order_id: string
          responded_at: string | null
          sent_at: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          distance_km?: number | null
          expert_id: string
          expires_at: string
          id?: string
          order_id: string
          responded_at?: string | null
          sent_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          distance_km?: number | null
          expert_id?: string
          expires_at?: string
          id?: string
          order_id?: string
          responded_at?: string | null
          sent_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_offers_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_offers_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_order_charges: {
        Row: {
          amount: number
          charge_type: string
          created_at: string
          distance_km: number
          gst_amount: number
          gst_percent: number
          id: string
          order_id: string
          paid_at: string | null
          parcel_id: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          status: string
          total_amount: number
          updated_at: string
        }
        Insert: {
          amount: number
          charge_type: string
          created_at?: string
          distance_km?: number
          gst_amount?: number
          gst_percent?: number
          id?: string
          order_id: string
          paid_at?: string | null
          parcel_id?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          status?: string
          total_amount: number
          updated_at?: string
        }
        Update: {
          amount?: number
          charge_type?: string
          created_at?: string
          distance_km?: number
          gst_amount?: number
          gst_percent?: number
          id?: string
          order_id?: string
          paid_at?: string | null
          parcel_id?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_order_charges_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_order_charges_parcel_id_fkey"
            columns: ["parcel_id"]
            isOneToOne: false
            referencedRelation: "courier_order_parcels"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_order_events: {
        Row: {
          actor_id: string | null
          actor_type: string | null
          created_at: string
          from_status: string | null
          id: string
          meta: Json
          order_id: string
          to_status: string
        }
        Insert: {
          actor_id?: string | null
          actor_type?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          meta?: Json
          order_id: string
          to_status: string
        }
        Update: {
          actor_id?: string | null
          actor_type?: string | null
          created_at?: string
          from_status?: string | null
          id?: string
          meta?: Json
          order_id?: string
          to_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_order_parcels: {
        Row: {
          created_at: string
          description: string | null
          drop_stop_id: string
          id: string
          order_id: string
          pickup_stop_id: string
          return_stop_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          drop_stop_id: string
          id?: string
          order_id: string
          pickup_stop_id: string
          return_stop_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          drop_stop_id?: string
          id?: string
          order_id?: string
          pickup_stop_id?: string
          return_stop_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_order_parcels_drop_stop_id_fkey"
            columns: ["drop_stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_order_parcels_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_order_parcels_pickup_stop_id_fkey"
            columns: ["pickup_stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_order_parcels_return_stop_id_fkey"
            columns: ["return_stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_order_secrets: {
        Row: {
          created_at: string
          delivery_attempts: number
          delivery_last_sent_at: string | null
          delivery_otp_expires_at: string | null
          delivery_otp_hash: string | null
          delivery_otp_issued_at: string | null
          delivery_send_count: number
          delivery_verified_at: string | null
          locked_until: string | null
          order_id: string
          pickup_attempts: number
          pickup_last_sent_at: string | null
          pickup_otp_expires_at: string | null
          pickup_otp_hash: string | null
          pickup_otp_issued_at: string | null
          pickup_send_count: number
          pickup_verified_at: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          delivery_attempts?: number
          delivery_last_sent_at?: string | null
          delivery_otp_expires_at?: string | null
          delivery_otp_hash?: string | null
          delivery_otp_issued_at?: string | null
          delivery_send_count?: number
          delivery_verified_at?: string | null
          locked_until?: string | null
          order_id: string
          pickup_attempts?: number
          pickup_last_sent_at?: string | null
          pickup_otp_expires_at?: string | null
          pickup_otp_hash?: string | null
          pickup_otp_issued_at?: string | null
          pickup_send_count?: number
          pickup_verified_at?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          delivery_attempts?: number
          delivery_last_sent_at?: string | null
          delivery_otp_expires_at?: string | null
          delivery_otp_hash?: string | null
          delivery_otp_issued_at?: string | null
          delivery_send_count?: number
          delivery_verified_at?: string | null
          locked_until?: string | null
          order_id?: string
          pickup_attempts?: number
          pickup_last_sent_at?: string | null
          pickup_otp_expires_at?: string | null
          pickup_otp_hash?: string | null
          pickup_otp_issued_at?: string | null
          pickup_send_count?: number
          pickup_verified_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_order_secrets_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_order_stops: {
        Row: {
          address: string
          arrived_at: string | null
          completed_at: string | null
          completed_via: string | null
          contact_edit_count: number
          contact_name: string
          contact_phone: string
          created_at: string
          fail_reason_code: string | null
          failed_at: string | null
          id: string
          lat: number
          lng: number
          order_id: string
          scan_skip_reason: string | null
          scan_skipped_at: string | null
          scan_skipped_by: string | null
          sequence: number
          status: string
          stop_type: string
          updated_at: string
        }
        Insert: {
          address: string
          arrived_at?: string | null
          completed_at?: string | null
          completed_via?: string | null
          contact_edit_count?: number
          contact_name: string
          contact_phone: string
          created_at?: string
          fail_reason_code?: string | null
          failed_at?: string | null
          id?: string
          lat: number
          lng: number
          order_id: string
          scan_skip_reason?: string | null
          scan_skipped_at?: string | null
          scan_skipped_by?: string | null
          sequence: number
          status?: string
          stop_type: string
          updated_at?: string
        }
        Update: {
          address?: string
          arrived_at?: string | null
          completed_at?: string | null
          completed_via?: string | null
          contact_edit_count?: number
          contact_name?: string
          contact_phone?: string
          created_at?: string
          fail_reason_code?: string | null
          failed_at?: string | null
          id?: string
          lat?: number
          lng?: number
          order_id?: string
          scan_skip_reason?: string | null
          scan_skipped_at?: string | null
          scan_skipped_by?: string | null
          sequence?: number
          status?: string
          stop_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_order_stops_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_orders: {
        Row: {
          arrived_pickup_at: string | null
          assigned_at: string | null
          assigned_expert_id: string | null
          base_amount: number
          business_merchant_id: string | null
          cancel_reason_code: string | null
          cancellation_fee: number
          cancellation_fee_base: number | null
          cancellation_fee_gst: number | null
          cancelled_at: string | null
          cancelled_by: string | null
          city: string
          city_id: string | null
          commission_pct: number
          completed_at: string | null
          coupon_code: string | null
          coupon_id: string | null
          courier_type_id: string
          created_at: string
          current_search_radius_km: number | null
          customer_id: string
          customer_phone: string | null
          delivered_at: string | null
          discount_amount: number
          distance_km: number
          distance_source: string
          drop_address: string
          drop_contact_edit_count: number
          drop_contact_name: string
          drop_contact_phone: string
          drop_count: number
          drop_lat: number
          drop_lng: number
          earnings_credited_at: string | null
          extra_fee: number
          fare_breakdown: Json
          gst_amount: number
          gst_percent: number
          id: string
          in_transit_at: string | null
          incident_code: string | null
          incident_notes: string | null
          incident_resolution: string | null
          is_training: boolean
          merchant_order_id: string | null
          needs_ops_attention: boolean
          order_code: string
          otp_attempts: number
          package_description: string | null
          payment_status: string
          picked_up_at: string | null
          pickup_address: string
          pickup_contact_edit_count: number
          pickup_contact_name: string
          pickup_contact_phone: string
          pickup_count: number
          pickup_lat: number
          pickup_lng: number
          platform_fee: number
          prohibited_items_confirmed: boolean
          proof_photo_url: string | null
          quote_expires_at: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          refund_amount: number
          refund_attempts: number
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_reason: string | null
          refund_status: string
          required_skill_id: string | null
          rider_cancel_count: number
          search_started_at: string | null
          source: string
          status: string
          stops_fee: number
          store_order_id: string | null
          total_amount: number
          training_expert_ids: string[]
          updated_at: string
          vehicle_type_id: string
          wallet_amount: number
          weight_kg: number
          zone_id: string | null
        }
        Insert: {
          arrived_pickup_at?: string | null
          assigned_at?: string | null
          assigned_expert_id?: string | null
          base_amount?: number
          business_merchant_id?: string | null
          cancel_reason_code?: string | null
          cancellation_fee?: number
          cancellation_fee_base?: number | null
          cancellation_fee_gst?: number | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city: string
          city_id?: string | null
          commission_pct?: number
          completed_at?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          courier_type_id: string
          created_at?: string
          current_search_radius_km?: number | null
          customer_id: string
          customer_phone?: string | null
          delivered_at?: string | null
          discount_amount?: number
          distance_km?: number
          distance_source?: string
          drop_address: string
          drop_contact_edit_count?: number
          drop_contact_name: string
          drop_contact_phone: string
          drop_count?: number
          drop_lat: number
          drop_lng: number
          earnings_credited_at?: string | null
          extra_fee?: number
          fare_breakdown?: Json
          gst_amount?: number
          gst_percent?: number
          id?: string
          in_transit_at?: string | null
          incident_code?: string | null
          incident_notes?: string | null
          incident_resolution?: string | null
          is_training?: boolean
          merchant_order_id?: string | null
          needs_ops_attention?: boolean
          order_code?: string
          otp_attempts?: number
          package_description?: string | null
          payment_status?: string
          picked_up_at?: string | null
          pickup_address: string
          pickup_contact_edit_count?: number
          pickup_contact_name: string
          pickup_contact_phone: string
          pickup_count?: number
          pickup_lat: number
          pickup_lng: number
          platform_fee?: number
          prohibited_items_confirmed?: boolean
          proof_photo_url?: string | null
          quote_expires_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          refund_amount?: number
          refund_attempts?: number
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_reason?: string | null
          refund_status?: string
          required_skill_id?: string | null
          rider_cancel_count?: number
          search_started_at?: string | null
          source?: string
          status?: string
          stops_fee?: number
          store_order_id?: string | null
          total_amount?: number
          training_expert_ids?: string[]
          updated_at?: string
          vehicle_type_id: string
          wallet_amount?: number
          weight_kg?: number
          zone_id?: string | null
        }
        Update: {
          arrived_pickup_at?: string | null
          assigned_at?: string | null
          assigned_expert_id?: string | null
          base_amount?: number
          business_merchant_id?: string | null
          cancel_reason_code?: string | null
          cancellation_fee?: number
          cancellation_fee_base?: number | null
          cancellation_fee_gst?: number | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          city?: string
          city_id?: string | null
          commission_pct?: number
          completed_at?: string | null
          coupon_code?: string | null
          coupon_id?: string | null
          courier_type_id?: string
          created_at?: string
          current_search_radius_km?: number | null
          customer_id?: string
          customer_phone?: string | null
          delivered_at?: string | null
          discount_amount?: number
          distance_km?: number
          distance_source?: string
          drop_address?: string
          drop_contact_edit_count?: number
          drop_contact_name?: string
          drop_contact_phone?: string
          drop_count?: number
          drop_lat?: number
          drop_lng?: number
          earnings_credited_at?: string | null
          extra_fee?: number
          fare_breakdown?: Json
          gst_amount?: number
          gst_percent?: number
          id?: string
          in_transit_at?: string | null
          incident_code?: string | null
          incident_notes?: string | null
          incident_resolution?: string | null
          is_training?: boolean
          merchant_order_id?: string | null
          needs_ops_attention?: boolean
          order_code?: string
          otp_attempts?: number
          package_description?: string | null
          payment_status?: string
          picked_up_at?: string | null
          pickup_address?: string
          pickup_contact_edit_count?: number
          pickup_contact_name?: string
          pickup_contact_phone?: string
          pickup_count?: number
          pickup_lat?: number
          pickup_lng?: number
          platform_fee?: number
          prohibited_items_confirmed?: boolean
          proof_photo_url?: string | null
          quote_expires_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          refund_amount?: number
          refund_attempts?: number
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_reason?: string | null
          refund_status?: string
          required_skill_id?: string | null
          rider_cancel_count?: number
          search_started_at?: string | null
          source?: string
          status?: string
          stops_fee?: number
          store_order_id?: string | null
          total_amount?: number
          training_expert_ids?: string[]
          updated_at?: string
          vehicle_type_id?: string
          wallet_amount?: number
          weight_kg?: number
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_orders_assigned_expert_id_fkey"
            columns: ["assigned_expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_business_merchant_id_fkey"
            columns: ["business_merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_business_merchant_id_fkey"
            columns: ["business_merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_courier_type_id_fkey"
            columns: ["courier_type_id"]
            isOneToOne: false
            referencedRelation: "courier_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_merchant_order_id_fkey"
            columns: ["merchant_order_id"]
            isOneToOne: false
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_merchant_order_id_fkey"
            columns: ["merchant_order_id"]
            isOneToOne: false
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "courier_orders_required_skill_id_fkey"
            columns: ["required_skill_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_store_order_id_fkey"
            columns: ["store_order_id"]
            isOneToOne: false
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_store_order_id_fkey"
            columns: ["store_order_id"]
            isOneToOne: false
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "courier_orders_vehicle_type_id_fkey"
            columns: ["vehicle_type_id"]
            isOneToOne: false
            referencedRelation: "courier_vehicle_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_orders_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_quote_log: {
        Row: {
          created_at: string
          customer_id: string
          id: string
        }
        Insert: {
          created_at?: string
          customer_id: string
          id?: string
        }
        Update: {
          created_at?: string
          customer_id?: string
          id?: string
        }
        Relationships: []
      }
      courier_staff_overrides: {
        Row: {
          action: string
          after_state: Json
          before_state: Json
          city_id: string | null
          created_at: string
          id: string
          note: string | null
          order_id: string
          photo_path: string | null
          reason: string
          staff_id: string
          staff_name: string
          stop_id: string | null
          undone_at: string | null
          updated_at: string
        }
        Insert: {
          action: string
          after_state: Json
          before_state: Json
          city_id?: string | null
          created_at?: string
          id?: string
          note?: string | null
          order_id: string
          photo_path?: string | null
          reason: string
          staff_id: string
          staff_name: string
          stop_id?: string | null
          undone_at?: string | null
          updated_at?: string
        }
        Update: {
          action?: string
          after_state?: Json
          before_state?: Json
          city_id?: string | null
          created_at?: string
          id?: string
          note?: string | null
          order_id?: string
          photo_path?: string | null
          reason?: string
          staff_id?: string
          staff_name?: string
          stop_id?: string | null
          undone_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_staff_overrides_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_staff_overrides_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_staff_overrides_stop_id_fkey"
            columns: ["stop_id"]
            isOneToOne: false
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_stop_secrets: {
        Row: {
          attempts: number
          created_at: string
          last_sent_at: string | null
          locked_until: string | null
          otp_expires_at: string | null
          otp_hash: string | null
          otp_issued_at: string | null
          send_count: number
          stop_id: string
          updated_at: string
          verified_at: string | null
        }
        Insert: {
          attempts?: number
          created_at?: string
          last_sent_at?: string | null
          locked_until?: string | null
          otp_expires_at?: string | null
          otp_hash?: string | null
          otp_issued_at?: string | null
          send_count?: number
          stop_id: string
          updated_at?: string
          verified_at?: string | null
        }
        Update: {
          attempts?: number
          created_at?: string
          last_sent_at?: string | null
          locked_until?: string | null
          otp_expires_at?: string | null
          otp_hash?: string | null
          otp_issued_at?: string | null
          send_count?: number
          stop_id?: string
          updated_at?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "courier_stop_secrets_stop_id_fkey"
            columns: ["stop_id"]
            isOneToOne: true
            referencedRelation: "courier_order_stops"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_types: {
        Row: {
          created_at: string
          extra_fee: number
          icon: string | null
          id: string
          instructions: string | null
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          extra_fee?: number
          icon?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          extra_fee?: number
          icon?: string | null
          id?: string
          instructions?: string | null
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      courier_vehicle_courier_types: {
        Row: {
          courier_type_id: string
          created_at: string
          id: string
          is_active: boolean
          vehicle_type_id: string
        }
        Insert: {
          courier_type_id: string
          created_at?: string
          id?: string
          is_active?: boolean
          vehicle_type_id: string
        }
        Update: {
          courier_type_id?: string
          created_at?: string
          id?: string
          is_active?: boolean
          vehicle_type_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_vehicle_courier_types_courier_type_id_fkey"
            columns: ["courier_type_id"]
            isOneToOne: false
            referencedRelation: "courier_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_vehicle_courier_types_vehicle_type_id_fkey"
            columns: ["vehicle_type_id"]
            isOneToOne: false
            referencedRelation: "courier_vehicle_types"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_vehicle_rates: {
        Row: {
          base_fare: number
          city: string
          city_id: string | null
          commission_pct: number
          created_at: string
          customer_segment: string
          extra_drop_fee: number
          extra_pickup_fee: number
          id: string
          included_km: number
          is_placeholder: boolean
          max_drops: number | null
          max_pickups: number | null
          min_fare: number
          per_km: number
          platform_fee: number
          return_per_km: number
          updated_at: string
          vehicle_type_id: string
        }
        Insert: {
          base_fare?: number
          city: string
          city_id?: string | null
          commission_pct?: number
          created_at?: string
          customer_segment?: string
          extra_drop_fee?: number
          extra_pickup_fee?: number
          id?: string
          included_km?: number
          is_placeholder?: boolean
          max_drops?: number | null
          max_pickups?: number | null
          min_fare?: number
          per_km?: number
          platform_fee?: number
          return_per_km?: number
          updated_at?: string
          vehicle_type_id: string
        }
        Update: {
          base_fare?: number
          city?: string
          city_id?: string | null
          commission_pct?: number
          created_at?: string
          customer_segment?: string
          extra_drop_fee?: number
          extra_pickup_fee?: number
          id?: string
          included_km?: number
          is_placeholder?: boolean
          max_drops?: number | null
          max_pickups?: number | null
          min_fare?: number
          per_km?: number
          platform_fee?: number
          return_per_km?: number
          updated_at?: string
          vehicle_type_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_vehicle_rates_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "courier_vehicle_rates_vehicle_type_id_fkey"
            columns: ["vehicle_type_id"]
            isOneToOne: false
            referencedRelation: "courier_vehicle_types"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_vehicle_types: {
        Row: {
          created_at: string
          exclusions: string[]
          icon: string | null
          id: string
          inclusions: string[]
          is_active: boolean
          max_weight_kg: number
          name: string
          required_documents: string[]
          required_skill: string | null
          sort_order: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          exclusions?: string[]
          icon?: string | null
          id?: string
          inclusions?: string[]
          is_active?: boolean
          max_weight_kg?: number
          name: string
          required_documents?: string[]
          required_skill?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          exclusions?: string[]
          icon?: string | null
          id?: string
          inclusions?: string[]
          is_active?: boolean
          max_weight_kg?: number
          name?: string
          required_documents?: string[]
          required_skill?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_vehicle_types_required_skill_fkey"
            columns: ["required_skill"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      courier_zones: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          updated_at: string
          zone_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          zone_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          updated_at?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "courier_zones_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: true
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_coupons: {
        Row: {
          coupon_id: string
          created_at: string
          expires_at: string | null
          id: string
          source: string
          source_ref: string | null
          status: string
          updated_at: string
          used_at: string | null
          user_id: string
        }
        Insert: {
          coupon_id: string
          created_at?: string
          expires_at?: string | null
          id?: string
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          coupon_id?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          source?: string
          source_ref?: string | null
          status?: string
          updated_at?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_coupons_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_credit_notes: {
        Row: {
          cgst: number
          city_id: string | null
          created_at: string
          credit_note_no: string
          fy: string
          id: string
          igst: number
          invoice_id: string
          note_date: string
          reason: string | null
          refund_destination: string | null
          sgst: number
          taxable_value: number
          total: number
          user_id: string | null
        }
        Insert: {
          cgst?: number
          city_id?: string | null
          created_at?: string
          credit_note_no: string
          fy: string
          id?: string
          igst?: number
          invoice_id: string
          note_date?: string
          reason?: string | null
          refund_destination?: string | null
          sgst?: number
          taxable_value?: number
          total?: number
          user_id?: string | null
        }
        Update: {
          cgst?: number
          city_id?: string | null
          created_at?: string
          credit_note_no?: string
          fy?: string
          id?: string
          igst?: number
          invoice_id?: string
          note_date?: string
          reason?: string | null
          refund_destination?: string | null
          sgst?: number
          taxable_value?: number
          total?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_credit_notes_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "customer_credit_notes_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: true
            referencedRelation: "customer_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_doc_counters: {
        Row: {
          fy: string
          last_no: number
          series: string
        }
        Insert: {
          fy: string
          last_no?: number
          series: string
        }
        Update: {
          fy?: string
          last_no?: number
          series?: string
        }
        Relationships: []
      }
      customer_invoices: {
        Row: {
          cgst: number
          city_id: string | null
          company: Json
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          discount: number
          fy: string
          id: string
          igst: number
          invoice_date: string
          invoice_no: string
          lines: Json
          merchant_goods: Json | null
          payments: Json | null
          place_of_supply: string | null
          pos_state_code: string | null
          ref_code: string | null
          ref_id: string
          ref_type: string
          service: string
          sgst: number
          status: string
          taxable_value: number
          total: number
          user_id: string | null
        }
        Insert: {
          cgst?: number
          city_id?: string | null
          company?: Json
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount?: number
          fy: string
          id?: string
          igst?: number
          invoice_date?: string
          invoice_no: string
          lines?: Json
          merchant_goods?: Json | null
          payments?: Json | null
          place_of_supply?: string | null
          pos_state_code?: string | null
          ref_code?: string | null
          ref_id: string
          ref_type: string
          service: string
          sgst?: number
          status?: string
          taxable_value?: number
          total?: number
          user_id?: string | null
        }
        Update: {
          cgst?: number
          city_id?: string | null
          company?: Json
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount?: number
          fy?: string
          id?: string
          igst?: number
          invoice_date?: string
          invoice_no?: string
          lines?: Json
          merchant_goods?: Json | null
          payments?: Json | null
          place_of_supply?: string | null
          pos_state_code?: string | null
          ref_code?: string | null
          ref_id?: string
          ref_type?: string
          service?: string
          sgst?: number
          status?: string
          taxable_value?: number
          total?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customer_invoices_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_wallet_ledger: {
        Row: {
          amount: number
          bonus_after: number
          bucket: string
          cash_after: number
          created_at: string
          created_by: string | null
          expired: boolean
          expires_at: string | null
          id: string
          reason: string | null
          ref_id: string | null
          ref_type: string | null
          type: string
          user_id: string
        }
        Insert: {
          amount: number
          bonus_after: number
          bucket: string
          cash_after: number
          created_at?: string
          created_by?: string | null
          expired?: boolean
          expires_at?: string | null
          id?: string
          reason?: string | null
          ref_id?: string | null
          ref_type?: string | null
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          bonus_after?: number
          bucket?: string
          cash_after?: number
          created_at?: string
          created_by?: string | null
          expired?: boolean
          expires_at?: string | null
          id?: string
          reason?: string | null
          ref_id?: string | null
          ref_type?: string | null
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      customer_wallets: {
        Row: {
          bonus_balance: number
          cash_balance: number
          created_at: string
          updated_at: string
          user_id: string
        }
        Insert: {
          bonus_balance?: number
          cash_balance?: number
          created_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          bonus_balance?: number
          cash_balance?: number
          created_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      deleted_accounts_registry: {
        Row: {
          deleted_at: string
          had_referred_by: string | null
          id: string
          original_user_id: string
          phone: string | null
        }
        Insert: {
          deleted_at?: string
          had_referred_by?: string | null
          id?: string
          original_user_id: string
          phone?: string | null
        }
        Update: {
          deleted_at?: string
          had_referred_by?: string | null
          id?: string
          original_user_id?: string
          phone?: string | null
        }
        Relationships: []
      }
      device_sessions: {
        Row: {
          created_at: string
          device_id: string
          device_label: string | null
          id: string
          last_active_at: string
          user_id: string
          user_type: string
        }
        Insert: {
          created_at?: string
          device_id: string
          device_label?: string | null
          id?: string
          last_active_at?: string
          user_id: string
          user_type: string
        }
        Update: {
          created_at?: string
          device_id?: string
          device_label?: string | null
          id?: string
          last_active_at?: string
          user_id?: string
          user_type?: string
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          app_version: string | null
          created_at: string
          fcm_token: string
          id: string
          last_used_at: string
          platform: string
          updated_at: string
          user_id: string
          user_type: string
          version_code: number | null
        }
        Insert: {
          app_version?: string | null
          created_at?: string
          fcm_token: string
          id?: string
          last_used_at?: string
          platform: string
          updated_at?: string
          user_id: string
          user_type: string
          version_code?: number | null
        }
        Update: {
          app_version?: string | null
          created_at?: string
          fcm_token?: string
          id?: string
          last_used_at?: string
          platform?: string
          updated_at?: string
          user_id?: string
          user_type?: string
          version_code?: number | null
        }
        Relationships: []
      }
      dispatch_alert_events: {
        Row: {
          alert_type: string
          booking_id: string
          city: string | null
          id: string
          payload: Json
          triggered_at: string
          whatsapp_sent: boolean
          zone_id: string | null
        }
        Insert: {
          alert_type: string
          booking_id: string
          city?: string | null
          id?: string
          payload?: Json
          triggered_at?: string
          whatsapp_sent?: boolean
          zone_id?: string | null
        }
        Update: {
          alert_type?: string
          booking_id?: string
          city?: string | null
          id?: string
          payload?: Json
          triggered_at?: string
          whatsapp_sent?: boolean
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_alert_events_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      dispatch_config: {
        Row: {
          aisensy_template_name: string | null
          almost_available_window_minutes: number
          broadcast_radius_km: number
          broadcast_timeout_seconds: number
          city: string
          city_id: string | null
          created_at: string
          id: string
          no_accept_alert_threshold_seconds: number
          no_accept_minutes: Json | null
          no_expert_timeout_minutes: number
          ops_alert_whatsapp_numbers: string[]
          radius_expand_after_seconds: number
          radius_expand_max_km: number
          radius_expand_step_km: number
          updated_at: string
        }
        Insert: {
          aisensy_template_name?: string | null
          almost_available_window_minutes?: number
          broadcast_radius_km?: number
          broadcast_timeout_seconds?: number
          city?: string
          city_id?: string | null
          created_at?: string
          id?: string
          no_accept_alert_threshold_seconds?: number
          no_accept_minutes?: Json | null
          no_expert_timeout_minutes?: number
          ops_alert_whatsapp_numbers?: string[]
          radius_expand_after_seconds?: number
          radius_expand_max_km?: number
          radius_expand_step_km?: number
          updated_at?: string
        }
        Update: {
          aisensy_template_name?: string | null
          almost_available_window_minutes?: number
          broadcast_radius_km?: number
          broadcast_timeout_seconds?: number
          city?: string
          city_id?: string | null
          created_at?: string
          id?: string
          no_accept_alert_threshold_seconds?: number
          no_accept_minutes?: Json | null
          no_expert_timeout_minutes?: number
          ops_alert_whatsapp_numbers?: string[]
          radius_expand_after_seconds?: number
          radius_expand_max_km?: number
          radius_expand_step_km?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dispatch_config_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      edge_runtime_config: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      emergency_alerts: {
        Row: {
          acknowledged_at: string | null
          acknowledged_by: string | null
          booking_id: string | null
          city_id: string | null
          created_at: string
          expert_id: string
          id: string
          latitude: number | null
          longitude: number | null
          notes: string | null
          status: string
        }
        Insert: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          booking_id?: string | null
          city_id?: string | null
          created_at?: string
          expert_id: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          notes?: string | null
          status?: string
        }
        Update: {
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          booking_id?: string | null
          city_id?: string | null
          created_at?: string
          expert_id?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          notes?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "emergency_alerts_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emergency_alerts_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emergency_alerts_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
        ]
      }
      event_offers: {
        Row: {
          audience: string
          button_text: string
          card_color: string | null
          city_ids: string[] | null
          created_at: string
          created_by: string | null
          description: string | null
          emoji: string | null
          ends_at: string
          id: string
          image_url: string | null
          is_active: boolean
          mrp: number | null
          new_users_since: string | null
          payment_hold_minutes: number
          per_device_limit: number | null
          per_user_limit: number
          price: number
          require_staff_pin: boolean
          rules_text: string | null
          show_as_home_banner: boolean
          show_remaining: boolean
          sort_order: number
          staff_pin_hash: string | null
          starts_at: string
          success_message: string | null
          success_title: string | null
          title: string
          total_stock: number | null
          undo_seconds: number
          unredeemed_refund_policy: string
          updated_at: string
        }
        Insert: {
          audience?: string
          button_text?: string
          card_color?: string | null
          city_ids?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          emoji?: string | null
          ends_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          mrp?: number | null
          new_users_since?: string | null
          payment_hold_minutes?: number
          per_device_limit?: number | null
          per_user_limit?: number
          price?: number
          require_staff_pin?: boolean
          rules_text?: string | null
          show_as_home_banner?: boolean
          show_remaining?: boolean
          sort_order?: number
          staff_pin_hash?: string | null
          starts_at?: string
          success_message?: string | null
          success_title?: string | null
          title: string
          total_stock?: number | null
          undo_seconds?: number
          unredeemed_refund_policy?: string
          updated_at?: string
        }
        Update: {
          audience?: string
          button_text?: string
          card_color?: string | null
          city_ids?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          emoji?: string | null
          ends_at?: string
          id?: string
          image_url?: string | null
          is_active?: boolean
          mrp?: number | null
          new_users_since?: string | null
          payment_hold_minutes?: number
          per_device_limit?: number | null
          per_user_limit?: number
          price?: number
          require_staff_pin?: boolean
          rules_text?: string | null
          show_as_home_banner?: boolean
          show_remaining?: boolean
          sort_order?: number
          staff_pin_hash?: string | null
          starts_at?: string
          success_message?: string | null
          success_title?: string | null
          title?: string
          total_stock?: number | null
          undo_seconds?: number
          unredeemed_refund_policy?: string
          updated_at?: string
        }
        Relationships: []
      }
      event_redemptions: {
        Row: {
          amount: number
          created_at: string
          device_key: string | null
          id: string
          offer_id: string
          paid_at: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          razorpay_refund_id: string | null
          redeemed_at: string | null
          refunded_at: string | null
          status: string
          undo_deadline: string | null
          undone_at: string | null
          user_id: string
        }
        Insert: {
          amount?: number
          created_at?: string
          device_key?: string | null
          id?: string
          offer_id: string
          paid_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_refund_id?: string | null
          redeemed_at?: string | null
          refunded_at?: string | null
          status: string
          undo_deadline?: string | null
          undone_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          device_key?: string | null
          id?: string
          offer_id?: string
          paid_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          razorpay_refund_id?: string | null
          redeemed_at?: string | null
          refunded_at?: string | null
          status?: string
          undo_deadline?: string | null
          undone_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_redemptions_offer_id_fkey"
            columns: ["offer_id"]
            isOneToOne: false
            referencedRelation: "event_offers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_redemptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      expense_categories: {
        Row: {
          created_at: string
          is_active: boolean
          name: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          is_active?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          is_active?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      expert_applications: {
        Row: {
          address: string | null
          auth_user_id: string
          bank_account_holder_name: string | null
          bank_account_number: string | null
          bank_ifsc: string | null
          city_id: string | null
          created_at: string
          documents: Json
          expert_id: string | null
          id: string
          name: string | null
          phone: string | null
          photo_path: string | null
          preferred_zone_id: string | null
          query_note: string | null
          query_reason: string | null
          recommend_note: string | null
          recommended_at: string | null
          recommended_by: string | null
          reject_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          step: number
          submitted_at: string | null
          updated_at: string
          upi_id: string | null
          work_types: string[]
        }
        Insert: {
          address?: string | null
          auth_user_id: string
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          city_id?: string | null
          created_at?: string
          documents?: Json
          expert_id?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          photo_path?: string | null
          preferred_zone_id?: string | null
          query_note?: string | null
          query_reason?: string | null
          recommend_note?: string | null
          recommended_at?: string | null
          recommended_by?: string | null
          reject_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          step?: number
          submitted_at?: string | null
          updated_at?: string
          upi_id?: string | null
          work_types?: string[]
        }
        Update: {
          address?: string | null
          auth_user_id?: string
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          city_id?: string | null
          created_at?: string
          documents?: Json
          expert_id?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          photo_path?: string | null
          preferred_zone_id?: string | null
          query_note?: string | null
          query_reason?: string | null
          recommend_note?: string | null
          recommended_at?: string | null
          recommended_by?: string | null
          reject_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          step?: number
          submitted_at?: string | null
          updated_at?: string
          upi_id?: string | null
          work_types?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "expert_applications_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expert_applications_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expert_applications_preferred_zone_id_fkey"
            columns: ["preferred_zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      expert_holiday_notices: {
        Row: {
          created_at: string
          holiday_id: string
          id: string
          phase: string
        }
        Insert: {
          created_at?: string
          holiday_id: string
          id?: string
          phase: string
        }
        Update: {
          created_at?: string
          holiday_id?: string
          id?: string
          phase?: string
        }
        Relationships: []
      }
      expert_leads: {
        Row: {
          area: string
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string
          status: string
        }
        Insert: {
          area: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone: string
          status?: string
        }
        Update: {
          area?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string
          status?: string
        }
        Relationships: []
      }
      expert_leave_days: {
        Row: {
          created_at: string
          expert_id: string
          leave_date: string
          marked_by: string
        }
        Insert: {
          created_at?: string
          expert_id: string
          leave_date: string
          marked_by: string
        }
        Update: {
          created_at?: string
          expert_id?: string
          leave_date?: string
          marked_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "expert_leave_days_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
        ]
      }
      expert_zones: {
        Row: {
          created_at: string
          expert_id: string
          id: string
          is_primary: boolean
          zone_id: string
        }
        Insert: {
          created_at?: string
          expert_id: string
          id?: string
          is_primary?: boolean
          zone_id: string
        }
        Update: {
          created_at?: string
          expert_id?: string
          id?: string
          is_primary?: boolean
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expert_zones_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expert_zones_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      experts: {
        Row: {
          address: string | null
          app_version: string | null
          app_version_code: number | null
          app_version_updated_at: string | null
          approved_by: string | null
          auth_user_id: string | null
          bank_account_holder_name: string | null
          bank_account_number: string | null
          bank_ifsc: string | null
          bank_name: string | null
          city_id: string | null
          created_at: string
          current_lat: number | null
          current_lng: number | null
          id: string
          is_busy: boolean
          is_online: boolean
          jacket_issued: boolean
          jacket_issued_at: string | null
          joining_date: string | null
          kyc_aadhaar_url: string | null
          kyc_address_proof_url: string | null
          kyc_bank_proof_url: string | null
          kyc_pan_url: string | null
          kyc_rejection_reason: string | null
          kyc_status: string
          level: string
          location_updated_at: string | null
          mode: string
          name: string
          offline_after_job: boolean
          onboarded_by: string | null
          onboarded_by_partner_id: string | null
          online_at: string | null
          pan_encrypted: string | null
          pan_last4: string | null
          pan_updated_at: string | null
          phone: string
          photo_url: string | null
          pin_hash: string | null
          preferred_language: string
          referred_by_expert_id: string | null
          security_deposit_status: string
          status: string
          training_completed_at: string | null
          training_orders_completed: number
          training_progress: Json
          wallet_balance: number
          zone_id: string | null
        }
        Insert: {
          address?: string | null
          app_version?: string | null
          app_version_code?: number | null
          app_version_updated_at?: string | null
          approved_by?: string | null
          auth_user_id?: string | null
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          city_id?: string | null
          created_at?: string
          current_lat?: number | null
          current_lng?: number | null
          id?: string
          is_busy?: boolean
          is_online?: boolean
          jacket_issued?: boolean
          jacket_issued_at?: string | null
          joining_date?: string | null
          kyc_aadhaar_url?: string | null
          kyc_address_proof_url?: string | null
          kyc_bank_proof_url?: string | null
          kyc_pan_url?: string | null
          kyc_rejection_reason?: string | null
          kyc_status?: string
          level?: string
          location_updated_at?: string | null
          mode?: string
          name: string
          offline_after_job?: boolean
          onboarded_by?: string | null
          onboarded_by_partner_id?: string | null
          online_at?: string | null
          pan_encrypted?: string | null
          pan_last4?: string | null
          pan_updated_at?: string | null
          phone: string
          photo_url?: string | null
          pin_hash?: string | null
          preferred_language?: string
          referred_by_expert_id?: string | null
          security_deposit_status?: string
          status?: string
          training_completed_at?: string | null
          training_orders_completed?: number
          training_progress?: Json
          wallet_balance?: number
          zone_id?: string | null
        }
        Update: {
          address?: string | null
          app_version?: string | null
          app_version_code?: number | null
          app_version_updated_at?: string | null
          approved_by?: string | null
          auth_user_id?: string | null
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          bank_name?: string | null
          city_id?: string | null
          created_at?: string
          current_lat?: number | null
          current_lng?: number | null
          id?: string
          is_busy?: boolean
          is_online?: boolean
          jacket_issued?: boolean
          jacket_issued_at?: string | null
          joining_date?: string | null
          kyc_aadhaar_url?: string | null
          kyc_address_proof_url?: string | null
          kyc_bank_proof_url?: string | null
          kyc_pan_url?: string | null
          kyc_rejection_reason?: string | null
          kyc_status?: string
          level?: string
          location_updated_at?: string | null
          mode?: string
          name?: string
          offline_after_job?: boolean
          onboarded_by?: string | null
          onboarded_by_partner_id?: string | null
          online_at?: string | null
          pan_encrypted?: string | null
          pan_last4?: string | null
          pan_updated_at?: string | null
          phone?: string
          photo_url?: string | null
          pin_hash?: string | null
          preferred_language?: string
          referred_by_expert_id?: string | null
          security_deposit_status?: string
          status?: string
          training_completed_at?: string | null
          training_orders_completed?: number
          training_progress?: Json
          wallet_balance?: number
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "experts_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experts_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experts_onboarded_by_partner_id_fkey"
            columns: ["onboarded_by_partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experts_referred_by_expert_id_fkey"
            columns: ["referred_by_expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "experts_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      fee_rules: {
        Row: {
          amount: number
          amount_type: string
          city_id: string | null
          created_at: string
          ends_at: string | null
          gst_key: string | null
          id: string
          is_active: boolean
          name: string
          service_types: string[]
          starts_at: string | null
        }
        Insert: {
          amount?: number
          amount_type?: string
          city_id?: string | null
          created_at?: string
          ends_at?: string | null
          gst_key?: string | null
          id?: string
          is_active?: boolean
          name: string
          service_types?: string[]
          starts_at?: string | null
        }
        Update: {
          amount?: number
          amount_type?: string
          city_id?: string | null
          created_at?: string
          ends_at?: string | null
          gst_key?: string | null
          id?: string
          is_active?: boolean
          name?: string
          service_types?: string[]
          starts_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fee_rules_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fee_rules_gst_key_fkey"
            columns: ["gst_key"]
            isOneToOne: false
            referencedRelation: "tax_settings"
            referencedColumns: ["key"]
          },
        ]
      }
      gateway_settlement_items: {
        Row: {
          amount: number
          created_at: string
          credit: number
          debit: number
          description: string | null
          entity_id: string | null
          fee: number
          id: string
          order_id: string | null
          settlement_id: string
          tax: number
          txn_at: string | null
          type: string | null
        }
        Insert: {
          amount?: number
          created_at?: string
          credit?: number
          debit?: number
          description?: string | null
          entity_id?: string | null
          fee?: number
          id: string
          order_id?: string | null
          settlement_id: string
          tax?: number
          txn_at?: string | null
          type?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          credit?: number
          debit?: number
          description?: string | null
          entity_id?: string | null
          fee?: number
          id?: string
          order_id?: string | null
          settlement_id?: string
          tax?: number
          txn_at?: string | null
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gateway_settlement_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "gateway_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      gateway_settlements: {
        Row: {
          amount: number
          bank_reconciled: boolean
          bank_reconciled_at: string | null
          bank_reconciled_by: string | null
          bank_reference_note: string | null
          created_at: string
          fees: number
          gross_amount: number
          id: string
          settled_at: string | null
          status: string | null
          synced_at: string
          tax: number
          utr: string | null
        }
        Insert: {
          amount?: number
          bank_reconciled?: boolean
          bank_reconciled_at?: string | null
          bank_reconciled_by?: string | null
          bank_reference_note?: string | null
          created_at?: string
          fees?: number
          gross_amount?: number
          id: string
          settled_at?: string | null
          status?: string | null
          synced_at?: string
          tax?: number
          utr?: string | null
        }
        Update: {
          amount?: number
          bank_reconciled?: boolean
          bank_reconciled_at?: string | null
          bank_reconciled_by?: string | null
          bank_reference_note?: string | null
          created_at?: string
          fees?: number
          gross_amount?: number
          id?: string
          settled_at?: string | null
          status?: string | null
          synced_at?: string
          tax?: number
          utr?: string | null
        }
        Relationships: []
      }
      gateway_sync_log: {
        Row: {
          created_at: string
          error: string | null
          id: string
          ok: boolean
          settlements_synced: number
          trigger: string
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          ok: boolean
          settlements_synced?: number
          trigger: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          ok?: boolean
          settlements_synced?: number
          trigger?: string
        }
        Relationships: []
      }
      gift_campaigns: {
        Row: {
          city_id: string | null
          created_at: string
          created_by: string | null
          id: string
          is_test: boolean
          max_drops_per_trip: number
          merchant_id: string
          name: string
          notes: string | null
          occasion: string | null
          pickup_address: string | null
          pickup_contact: string | null
          pickup_date: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          pickup_name: string | null
          pickup_point_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_test?: boolean
          max_drops_per_trip?: number
          merchant_id: string
          name: string
          notes?: string | null
          occasion?: string | null
          pickup_address?: string | null
          pickup_contact?: string | null
          pickup_date?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_name?: string | null
          pickup_point_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_test?: boolean
          max_drops_per_trip?: number
          merchant_id?: string
          name?: string
          notes?: string | null
          occasion?: string | null
          pickup_address?: string | null
          pickup_contact?: string | null
          pickup_date?: string | null
          pickup_lat?: number | null
          pickup_lng?: number | null
          pickup_name?: string | null
          pickup_point_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_campaigns_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_campaigns_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_campaigns_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_campaigns_pickup_point_id_fkey"
            columns: ["pickup_point_id"]
            isOneToOne: false
            referencedRelation: "business_pickup_points"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_client_addresses: {
        Row: {
          address: string
          client_id: string
          created_at: string
          id: string
          is_default: boolean
          label: string
          lat: number
          lng: number
          merchant_id: string
          updated_at: string
        }
        Insert: {
          address: string
          client_id: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          lat: number
          lng: number
          merchant_id: string
          updated_at?: string
        }
        Update: {
          address?: string
          client_id?: string
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          lat?: number
          lng?: number
          merchant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_client_addresses_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "gift_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_client_addresses_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_client_addresses_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_clients: {
        Row: {
          city_id: string | null
          company: string | null
          created_at: string
          id: string
          is_test: boolean
          merchant_id: string
          name: string
          notes: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          city_id?: string | null
          company?: string | null
          created_at?: string
          id?: string
          is_test?: boolean
          merchant_id: string
          name: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          city_id?: string | null
          company?: string | null
          created_at?: string
          id?: string
          is_test?: boolean
          merchant_id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_clients_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_clients_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_clients_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_drops: {
        Row: {
          address: string
          address_id: string | null
          business_order_id: string | null
          campaign_id: string
          client_id: string | null
          courier_order_id: string | null
          created_at: string
          delivered_at: string | null
          fail_reason: string | null
          gift_note: string | null
          id: string
          is_test: boolean
          lat: number | null
          lng: number | null
          merchant_id: string
          packet_count: number
          pin_status: string
          recipient_name: string
          recipient_phone: string | null
          status: string
          stop_seq: number | null
          trip_id: string | null
          updated_at: string
          zone_id: string | null
          zone_name: string | null
        }
        Insert: {
          address: string
          address_id?: string | null
          business_order_id?: string | null
          campaign_id: string
          client_id?: string | null
          courier_order_id?: string | null
          created_at?: string
          delivered_at?: string | null
          fail_reason?: string | null
          gift_note?: string | null
          id?: string
          is_test?: boolean
          lat?: number | null
          lng?: number | null
          merchant_id: string
          packet_count?: number
          pin_status?: string
          recipient_name: string
          recipient_phone?: string | null
          status?: string
          stop_seq?: number | null
          trip_id?: string | null
          updated_at?: string
          zone_id?: string | null
          zone_name?: string | null
        }
        Update: {
          address?: string
          address_id?: string | null
          business_order_id?: string | null
          campaign_id?: string
          client_id?: string | null
          courier_order_id?: string | null
          created_at?: string
          delivered_at?: string | null
          fail_reason?: string | null
          gift_note?: string | null
          id?: string
          is_test?: boolean
          lat?: number | null
          lng?: number | null
          merchant_id?: string
          packet_count?: number
          pin_status?: string
          recipient_name?: string
          recipient_phone?: string | null
          status?: string
          stop_seq?: number | null
          trip_id?: string | null
          updated_at?: string
          zone_id?: string | null
          zone_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gift_drops_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "gift_client_addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_business_order_id_fkey"
            columns: ["business_order_id"]
            isOneToOne: false
            referencedRelation: "business_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "gift_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "gift_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_drops_trip_id_fkey"
            columns: ["trip_id"]
            isOneToOne: false
            referencedRelation: "gift_trips"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_trips: {
        Row: {
          batch_id: string | null
          campaign_id: string
          courier_order_id: string | null
          created_at: string
          distance_km: number | null
          fail_reason: string | null
          id: string
          merchant_id: string
          route_source: string
          sent_at: string | null
          status: string
          trip_no: number
          updated_at: string
          zone_id: string | null
          zone_name: string | null
        }
        Insert: {
          batch_id?: string | null
          campaign_id: string
          courier_order_id?: string | null
          created_at?: string
          distance_km?: number | null
          fail_reason?: string | null
          id?: string
          merchant_id: string
          route_source?: string
          sent_at?: string | null
          status?: string
          trip_no: number
          updated_at?: string
          zone_id?: string | null
          zone_name?: string | null
        }
        Update: {
          batch_id?: string | null
          campaign_id?: string
          courier_order_id?: string | null
          created_at?: string
          distance_km?: number | null
          fail_reason?: string | null
          id?: string
          merchant_id?: string
          route_source?: string
          sent_at?: string | null
          status?: string
          trip_no?: number
          updated_at?: string
          zone_id?: string | null
          zone_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "gift_trips_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "business_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_trips_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "gift_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_trips_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gift_trips_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      homepage_sections: {
        Row: {
          city_id: string | null
          display_order: number
          is_active: boolean | null
          payload: Json
          section_id: string
          section_type: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          city_id?: string | null
          display_order?: number
          is_active?: boolean | null
          payload: Json
          section_id?: string
          section_type: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          city_id?: string | null
          display_order?: number
          is_active?: boolean | null
          payload?: Json
          section_id?: string
          section_type?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: []
      }
      internal_testers: {
        Row: {
          created_at: string
          note: string | null
          phone: string
        }
        Insert: {
          created_at?: string
          note?: string | null
          phone: string
        }
        Update: {
          created_at?: string
          note?: string | null
          phone?: string
        }
        Relationships: []
      }
      item_task_types: {
        Row: {
          created_at: string
          display_order: number
          id: string
          price_option_id: string
          task_type_id: string
        }
        Insert: {
          created_at?: string
          display_order?: number
          id?: string
          price_option_id: string
          task_type_id: string
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          price_option_id?: string
          task_type_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "item_task_types_price_option_id_fkey"
            columns: ["price_option_id"]
            isOneToOne: false
            referencedRelation: "service_price_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "item_task_types_task_type_id_fkey"
            columns: ["task_type_id"]
            isOneToOne: false
            referencedRelation: "task_types"
            referencedColumns: ["id"]
          },
        ]
      }
      legal_pages: {
        Row: {
          content: string
          effective_date: string | null
          id: string
          is_active: boolean
          last_updated_at: string
          slug: string
          title: string
          updated_by: string | null
        }
        Insert: {
          content: string
          effective_date?: string | null
          id?: string
          is_active?: boolean
          last_updated_at?: string
          slug: string
          title: string
          updated_by?: string | null
        }
        Update: {
          content?: string
          effective_date?: string | null
          id?: string
          is_active?: boolean
          last_updated_at?: string
          slug?: string
          title?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "legal_pages_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_draw_campaigns: {
        Row: {
          banner_url: string | null
          created_at: string
          created_by: string | null
          description: string | null
          draw_executed_at: string | null
          draw_seed: string | null
          end_at: string
          enrolment_target: number
          entry_counter: number
          id: string
          is_active: boolean
          leaderboard_rewards_enabled: boolean
          leaderboard_top_ranks: number
          referral_bonus_enabled: boolean
          show_enrolled_count: boolean
          show_leaderboard: boolean
          start_at: string
          title: string
          updated_at: string
          winners_published: boolean
        }
        Insert: {
          banner_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          draw_executed_at?: string | null
          draw_seed?: string | null
          end_at: string
          enrolment_target?: number
          entry_counter?: number
          id?: string
          is_active?: boolean
          leaderboard_rewards_enabled?: boolean
          leaderboard_top_ranks?: number
          referral_bonus_enabled?: boolean
          show_enrolled_count?: boolean
          show_leaderboard?: boolean
          start_at: string
          title: string
          updated_at?: string
          winners_published?: boolean
        }
        Update: {
          banner_url?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          draw_executed_at?: string | null
          draw_seed?: string | null
          end_at?: string
          enrolment_target?: number
          entry_counter?: number
          id?: string
          is_active?: boolean
          leaderboard_rewards_enabled?: boolean
          leaderboard_top_ranks?: number
          referral_bonus_enabled?: boolean
          show_enrolled_count?: boolean
          show_leaderboard?: boolean
          start_at?: string
          title?: string
          updated_at?: string
          winners_published?: boolean
        }
        Relationships: []
      }
      lucky_draw_enrolments: {
        Row: {
          campaign_id: string
          enrolled_at: string
          entry_no: string
          id: string
          user_id: string
        }
        Insert: {
          campaign_id: string
          enrolled_at?: string
          entry_no: string
          id?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          enrolled_at?: string
          entry_no?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_draw_enrolments_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_draw_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_draw_prizes: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          name: string
          photo_url: string | null
          prize_type: string
          quantity: number
          rank_from: number | null
          rank_to: number | null
          sort_no: number
          updated_at: string
          value_inr: number
        }
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          name: string
          photo_url?: string | null
          prize_type: string
          quantity?: number
          rank_from?: number | null
          rank_to?: number | null
          sort_no?: number
          updated_at?: string
          value_inr?: number
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          name?: string
          photo_url?: string | null
          prize_type?: string
          quantity?: number
          rank_from?: number | null
          rank_to?: number | null
          sort_no?: number
          updated_at?: string
          value_inr?: number
        }
        Relationships: [
          {
            foreignKeyName: "lucky_draw_prizes_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_draw_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_draw_tickets: {
        Row: {
          campaign_id: string
          created_at: string
          id: string
          referred_user_id: string | null
          ticket_no: string
          ticket_type: string
          user_id: string
        }
        Insert: {
          campaign_id: string
          created_at?: string
          id?: string
          referred_user_id?: string | null
          ticket_no: string
          ticket_type?: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          id?: string
          referred_user_id?: string | null
          ticket_no?: string
          ticket_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_draw_tickets_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_draw_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      lucky_draw_winners: {
        Row: {
          campaign_id: string
          created_at: string
          entries: number | null
          id: string
          prize_id: string | null
          prize_type: string
          rank: number | null
          referrals: number | null
          ticket_no: string | null
          user_id: string
        }
        Insert: {
          campaign_id: string
          created_at?: string
          entries?: number | null
          id?: string
          prize_id?: string | null
          prize_type: string
          rank?: number | null
          referrals?: number | null
          ticket_no?: string | null
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          entries?: number | null
          id?: string
          prize_id?: string | null
          prize_type?: string
          rank?: number | null
          referrals?: number | null
          ticket_no?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lucky_draw_winners_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "lucky_draw_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lucky_draw_winners_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "lucky_draw_prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          audience: string
          body: string
          city_id: string | null
          coupon_id: string | null
          created_at: string
          created_by: string | null
          deep_link: string | null
          ends_at: string | null
          id: string
          image_url: string | null
          recipients_count: number
          scheduled_at: string | null
          sent_at: string | null
          show_in_offers: boolean
          starts_at: string
          status: string
          target_user_ids: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          audience?: string
          body?: string
          city_id?: string | null
          coupon_id?: string | null
          created_at?: string
          created_by?: string | null
          deep_link?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          recipients_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          show_in_offers?: boolean
          starts_at?: string
          status?: string
          target_user_ids?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          audience?: string
          body?: string
          city_id?: string | null
          coupon_id?: string | null
          created_at?: string
          created_by?: string | null
          deep_link?: string | null
          ends_at?: string | null
          id?: string
          image_url?: string | null
          recipients_count?: number
          scheduled_at?: string | null
          sent_at?: string | null
          show_in_offers?: boolean
          starts_at?: string
          status?: string
          target_user_ids?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_bank_change_requests: {
        Row: {
          account_holder_name: string
          account_number: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          ifsc: string
          merchant_id: string
          proof_path: string
          rejection_reason: string | null
          status: string
          submitted_by: string | null
          updated_at: string
          verified_phone: string | null
        }
        Insert: {
          account_holder_name: string
          account_number: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          ifsc: string
          merchant_id: string
          proof_path: string
          rejection_reason?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
          verified_phone?: string | null
        }
        Update: {
          account_holder_name?: string
          account_number?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          ifsc?: string
          merchant_id?: string
          proof_path?: string
          rejection_reason?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
          verified_phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_bank_change_requests_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_bank_change_requests_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_documents: {
        Row: {
          doc_type: string
          file_url: string
          id: string
          merchant_id: string
          uploaded_at: string
        }
        Insert: {
          doc_type: string
          file_url: string
          id?: string
          merchant_id: string
          uploaded_at?: string
        }
        Update: {
          doc_type?: string
          file_url?: string
          id?: string
          merchant_id?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_documents_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_documents_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_fee_tiers: {
        Row: {
          id: string
          is_active: boolean
          monthly_fee: number
          name: string
        }
        Insert: {
          id?: string
          is_active?: boolean
          monthly_fee: number
          name: string
        }
        Update: {
          id?: string
          is_active?: boolean
          monthly_fee?: number
          name?: string
        }
        Relationships: []
      }
      merchant_invoice_counters: {
        Row: {
          fy: string
          last_no: number
        }
        Insert: {
          fy: string
          last_no?: number
        }
        Update: {
          fy?: string
          last_no?: number
        }
        Relationships: []
      }
      merchant_ledger_entries: {
        Row: {
          adjustment_id: string | null
          amount: number
          created_at: string
          dedupe_key: string
          entry_at: string
          entry_type: string
          id: string
          info_amount: number | null
          merchant_id: string
          note: string | null
          order_id: string | null
          settlement_id: string | null
        }
        Insert: {
          adjustment_id?: string | null
          amount?: number
          created_at?: string
          dedupe_key: string
          entry_at?: string
          entry_type: string
          id?: string
          info_amount?: number | null
          merchant_id: string
          note?: string | null
          order_id?: string | null
          settlement_id?: string | null
        }
        Update: {
          adjustment_id?: string | null
          amount?: number
          created_at?: string
          dedupe_key?: string
          entry_at?: string
          entry_type?: string
          id?: string
          info_amount?: number | null
          merchant_id?: string
          note?: string | null
          order_id?: string | null
          settlement_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_ledger_entries_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlement_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_ledger_entries_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_ledger_entries_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_ledger_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_ledger_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "merchant_ledger_entries_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_location_change_requests: {
        Row: {
          address: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          id: string
          latitude: number
          longitude: number
          merchant_id: string
          old_address: string | null
          old_latitude: number | null
          old_longitude: number | null
          rejection_reason: string | null
          status: string
          submitted_by: string | null
          updated_at: string
        }
        Insert: {
          address: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          latitude: number
          longitude: number
          merchant_id: string
          old_address?: string | null
          old_latitude?: number | null
          old_longitude?: number | null
          rejection_reason?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          id?: string
          latitude?: number
          longitude?: number
          merchant_id?: string
          old_address?: string | null
          old_latitude?: number | null
          old_longitude?: number | null
          rejection_reason?: string | null
          status?: string
          submitted_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_location_change_requests_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_location_change_requests_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_onboarding_settings: {
        Row: {
          id: boolean
          require_signed_agreement: boolean
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          id?: boolean
          require_signed_agreement?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: boolean
          require_signed_agreement?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      merchant_order_items: {
        Row: {
          addons: Json | null
          id: string
          is_mrp_snapshot: boolean
          line_total: number | null
          order_id: string
          price_snapshot: number
          product_id: string
          product_name_snapshot: string
          quantity: number
          unit_price: number | null
          variant_id: string | null
          variant_name: string | null
        }
        Insert: {
          addons?: Json | null
          id?: string
          is_mrp_snapshot?: boolean
          line_total?: number | null
          order_id: string
          price_snapshot: number
          product_id: string
          product_name_snapshot: string
          quantity?: number
          unit_price?: number | null
          variant_id?: string | null
          variant_name?: string | null
        }
        Update: {
          addons?: Json | null
          id?: string
          is_mrp_snapshot?: boolean
          line_total?: number | null
          order_id?: string
          price_snapshot?: number
          product_id?: string
          product_name_snapshot?: string
          quantity?: number
          unit_price?: number | null
          variant_id?: string | null
          variant_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "merchant_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_orders: {
        Row: {
          accepted_at: string | null
          address_id: string | null
          cancel_reason: string | null
          cancelled_at: string | null
          city_id: string | null
          commission_amount: number | null
          commission_breakdown: Json | null
          commission_gst: number
          commission_gst_amount: number
          commission_gst_pct: number
          commission_pct: number
          commission_pct_applied: number | null
          coupon_code: string | null
          coupon_discount: number
          courier_order_id: string | null
          created_at: string
          customer_name: string | null
          customer_note: string | null
          customer_phone: string | null
          delivered_at: string | null
          delivery_address: string | null
          delivery_fee: number
          delivery_lat: number | null
          delivery_lng: number | null
          delivery_quote: Json | null
          failure_cause: string | null
          gst_delivery: number
          gst_items: number
          gst_platform: number
          id: string
          is_training: boolean
          item_total: number | null
          items_total: number
          merchant_id: string
          merchant_net: number
          merchant_pay_off_reason: string | null
          merchant_pay_on_failure: boolean
          needs_attention: boolean
          order_number: string
          paid_at: string | null
          payment_mode: string
          payment_status: string
          picked_up_at: string | null
          placed_at: string | null
          platform_fee: number
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          ready_at: string | null
          refund_amount: number | null
          refund_attempts: number
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_reason: string | null
          refund_status: string | null
          refunded_at: string | null
          reject_reason: string | null
          rider_share_amount: number
          source: string
          status: string
          stock_deducted: boolean
          tax_rates_snapshot: Json
          tcs_amount: number
          tds_amount: number
          total_amount: number
          total_payable: number | null
          training_expert_ids: string[]
          updated_at: string
          user_id: string | null
          wallet_used: number
        }
        Insert: {
          accepted_at?: string | null
          address_id?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          city_id?: string | null
          commission_amount?: number | null
          commission_breakdown?: Json | null
          commission_gst?: number
          commission_gst_amount?: number
          commission_gst_pct?: number
          commission_pct?: number
          commission_pct_applied?: number | null
          coupon_code?: string | null
          coupon_discount?: number
          courier_order_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_note?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_fee?: number
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_quote?: Json | null
          failure_cause?: string | null
          gst_delivery?: number
          gst_items?: number
          gst_platform?: number
          id?: string
          is_training?: boolean
          item_total?: number | null
          items_total?: number
          merchant_id: string
          merchant_net?: number
          merchant_pay_off_reason?: string | null
          merchant_pay_on_failure?: boolean
          needs_attention?: boolean
          order_number: string
          paid_at?: string | null
          payment_mode?: string
          payment_status?: string
          picked_up_at?: string | null
          placed_at?: string | null
          platform_fee?: number
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          ready_at?: string | null
          refund_amount?: number | null
          refund_attempts?: number
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_reason?: string | null
          refund_status?: string | null
          refunded_at?: string | null
          reject_reason?: string | null
          rider_share_amount?: number
          source?: string
          status?: string
          stock_deducted?: boolean
          tax_rates_snapshot?: Json
          tcs_amount?: number
          tds_amount?: number
          total_amount?: number
          total_payable?: number | null
          training_expert_ids?: string[]
          updated_at?: string
          user_id?: string | null
          wallet_used?: number
        }
        Update: {
          accepted_at?: string | null
          address_id?: string | null
          cancel_reason?: string | null
          cancelled_at?: string | null
          city_id?: string | null
          commission_amount?: number | null
          commission_breakdown?: Json | null
          commission_gst?: number
          commission_gst_amount?: number
          commission_gst_pct?: number
          commission_pct?: number
          commission_pct_applied?: number | null
          coupon_code?: string | null
          coupon_discount?: number
          courier_order_id?: string | null
          created_at?: string
          customer_name?: string | null
          customer_note?: string | null
          customer_phone?: string | null
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_fee?: number
          delivery_lat?: number | null
          delivery_lng?: number | null
          delivery_quote?: Json | null
          failure_cause?: string | null
          gst_delivery?: number
          gst_items?: number
          gst_platform?: number
          id?: string
          is_training?: boolean
          item_total?: number | null
          items_total?: number
          merchant_id?: string
          merchant_net?: number
          merchant_pay_off_reason?: string | null
          merchant_pay_on_failure?: boolean
          needs_attention?: boolean
          order_number?: string
          paid_at?: string | null
          payment_mode?: string
          payment_status?: string
          picked_up_at?: string | null
          placed_at?: string | null
          platform_fee?: number
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          ready_at?: string | null
          refund_amount?: number | null
          refund_attempts?: number
          refund_id?: string | null
          refund_next_attempt_at?: string | null
          refund_reason?: string | null
          refund_status?: string | null
          refunded_at?: string | null
          reject_reason?: string | null
          rider_share_amount?: number
          source?: string
          status?: string
          stock_deducted?: boolean
          tax_rates_snapshot?: Json
          tcs_amount?: number
          tds_amount?: number
          total_amount?: number
          total_payable?: number | null
          training_expert_ids?: string[]
          updated_at?: string
          user_id?: string | null
          wallet_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "merchant_orders_address_id_fkey"
            columns: ["address_id"]
            isOneToOne: false
            referencedRelation: "addresses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_courier_order_id_fkey"
            columns: ["courier_order_id"]
            isOneToOne: false
            referencedRelation: "courier_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_referral_config: {
        Row: {
          id: number
          is_active: boolean
          reward_amount: number
          rules: string | null
          target_orders: number
          updated_at: string
          updated_by: string | null
          window_days: number
        }
        Insert: {
          id?: number
          is_active?: boolean
          reward_amount?: number
          rules?: string | null
          target_orders?: number
          updated_at?: string
          updated_by?: string | null
          window_days?: number
        }
        Update: {
          id?: number
          is_active?: boolean
          reward_amount?: number
          rules?: string | null
          target_orders?: number
          updated_at?: string
          updated_by?: string | null
          window_days?: number
        }
        Relationships: []
      }
      merchant_referral_invites: {
        Row: {
          created_at: string
          id: string
          merchant_id: string
          name: string | null
          phone: string
          reward_amount: number | null
          reward_earned_at: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          merchant_id: string
          name?: string | null
          phone: string
          reward_amount?: number | null
          reward_earned_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          merchant_id?: string
          name?: string | null
          phone?: string
          reward_amount?: number | null
          reward_earned_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_referral_invites_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referral_invites_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_referrals: {
        Row: {
          adjustment_id: string | null
          created_at: string
          delivered_count: number
          earned_at: string | null
          earned_by: string | null
          id: string
          live_at: string | null
          referred_store_id: string
          referrer_id: string
          reversal_adjustment_id: string | null
          reversal_reason: string | null
          reversed_at: string | null
          reversed_by: string | null
          reward_amount: number
          status: string
          target_orders: number
          updated_at: string
          window_days: number
          window_expires_at: string | null
        }
        Insert: {
          adjustment_id?: string | null
          created_at?: string
          delivered_count?: number
          earned_at?: string | null
          earned_by?: string | null
          id?: string
          live_at?: string | null
          referred_store_id: string
          referrer_id: string
          reversal_adjustment_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reversed_by?: string | null
          reward_amount?: number
          status?: string
          target_orders?: number
          updated_at?: string
          window_days?: number
          window_expires_at?: string | null
        }
        Update: {
          adjustment_id?: string | null
          created_at?: string
          delivered_count?: number
          earned_at?: string | null
          earned_by?: string | null
          id?: string
          live_at?: string | null
          referred_store_id?: string
          referrer_id?: string
          reversal_adjustment_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reversed_by?: string | null
          reward_amount?: number
          status?: string
          target_orders?: number
          updated_at?: string
          window_days?: number
          window_expires_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_referrals_adjustment_id_fkey"
            columns: ["adjustment_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlement_adjustments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referrals_referred_store_id_fkey"
            columns: ["referred_store_id"]
            isOneToOne: true
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referrals_referred_store_id_fkey"
            columns: ["referred_store_id"]
            isOneToOne: true
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referrals_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_referrals_reversal_adjustment_id_fkey"
            columns: ["reversal_adjustment_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlement_adjustments"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_roles: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          merchant_id: string
          name: string
          permissions: Json
        }
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          merchant_id: string
          name: string
          permissions?: Json
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          merchant_id?: string
          name?: string
          permissions?: Json
        }
        Relationships: [
          {
            foreignKeyName: "merchant_roles_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_roles_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_schedule_overrides: {
        Row: {
          id: string
          is_closed: boolean
          merchant_id: string
          note: string | null
          override_date: string
        }
        Insert: {
          id?: string
          is_closed?: boolean
          merchant_id: string
          note?: string | null
          override_date: string
        }
        Update: {
          id?: string
          is_closed?: boolean
          merchant_id?: string
          note?: string | null
          override_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_schedule_overrides_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_schedule_overrides_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_settlement_adjustments: {
        Row: {
          amount: number
          created_at: string
          id: string
          order_id: string | null
          reason: string
          settlement_id: string | null
          store_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          order_id?: string | null
          reason?: string
          settlement_id?: string | null
          store_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          order_id?: string | null
          reason?: string
          settlement_id?: string | null
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_settlement_adjustments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlement_adjustments_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "merchant_settlement_adjustments_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlement_adjustments_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlement_adjustments_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_settlement_items: {
        Row: {
          created_at: string
          order_id: string
          settlement_id: string
        }
        Insert: {
          created_at?: string
          order_id: string
          settlement_id: string
        }
        Update: {
          created_at?: string
          order_id?: string
          settlement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_settlement_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlement_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "merchant_settlement_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "merchant_settlements"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_settlements: {
        Row: {
          adjustment_total: number
          city_id: string | null
          commission_gst_total: number
          commission_total: number
          created_at: string
          gross_amount: number
          id: string
          instant_fee: number
          instant_fee_gst: number
          invoice_fy: string | null
          invoice_no: string | null
          net_amount: number
          paid_at: string | null
          period_from: string | null
          period_to: string | null
          reference: string | null
          run_date: string | null
          status: string
          store_id: string
          tcs_total: number
          tds_total: number
          type: string
          updated_at: string
        }
        Insert: {
          adjustment_total?: number
          city_id?: string | null
          commission_gst_total?: number
          commission_total?: number
          created_at?: string
          gross_amount?: number
          id?: string
          instant_fee?: number
          instant_fee_gst?: number
          invoice_fy?: string | null
          invoice_no?: string | null
          net_amount?: number
          paid_at?: string | null
          period_from?: string | null
          period_to?: string | null
          reference?: string | null
          run_date?: string | null
          status?: string
          store_id: string
          tcs_total?: number
          tds_total?: number
          type?: string
          updated_at?: string
        }
        Update: {
          adjustment_total?: number
          city_id?: string | null
          commission_gst_total?: number
          commission_total?: number
          created_at?: string
          gross_amount?: number
          id?: string
          instant_fee?: number
          instant_fee_gst?: number
          invoice_fy?: string | null
          invoice_no?: string | null
          net_amount?: number
          paid_at?: string | null
          period_from?: string | null
          period_to?: string | null
          reference?: string | null
          run_date?: string | null
          status?: string
          store_id?: string
          tcs_total?: number
          tds_total?: number
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_settlements_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlements_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_settlements_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_staff: {
        Row: {
          auth_user_id: string | null
          created_at: string
          id: string
          merchant_id: string
          name: string | null
          phone: string
          role_id: string | null
          status: string
        }
        Insert: {
          auth_user_id?: string | null
          created_at?: string
          id?: string
          merchant_id: string
          name?: string | null
          phone: string
          role_id?: string | null
          status?: string
        }
        Update: {
          auth_user_id?: string | null
          created_at?: string
          id?: string
          merchant_id?: string
          name?: string | null
          phone?: string
          role_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_staff_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_staff_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_staff_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "merchant_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_store_hours: {
        Row: {
          close_time: string | null
          day_of_week: number
          id: string
          is_closed: boolean
          merchant_id: string
          open_time: string | null
        }
        Insert: {
          close_time?: string | null
          day_of_week: number
          id?: string
          is_closed?: boolean
          merchant_id: string
          open_time?: string | null
        }
        Update: {
          close_time?: string | null
          day_of_week?: number
          id?: string
          is_closed?: boolean
          merchant_id?: string
          open_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchant_store_hours_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_store_hours_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_store_visits: {
        Row: {
          id: string
          merchant_id: string
          session_id: string | null
          source: string
          user_id: string | null
          visited_at: string
        }
        Insert: {
          id?: string
          merchant_id: string
          session_id?: string | null
          source?: string
          user_id?: string | null
          visited_at?: string
        }
        Update: {
          id?: string
          merchant_id?: string
          session_id?: string | null
          source?: string
          user_id?: string | null
          visited_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_store_visits_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_store_visits_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchant_subscription_invoices: {
        Row: {
          amount: number
          billing_month: string
          created_at: string
          fee_tier_id: string | null
          id: string
          merchant_id: string
          paid_at: string | null
          status: string
        }
        Insert: {
          amount: number
          billing_month: string
          created_at?: string
          fee_tier_id?: string | null
          id?: string
          merchant_id: string
          paid_at?: string | null
          status?: string
        }
        Update: {
          amount?: number
          billing_month?: string
          created_at?: string
          fee_tier_id?: string | null
          id?: string
          merchant_id?: string
          paid_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "merchant_subscription_invoices_fee_tier_id_fkey"
            columns: ["fee_tier_id"]
            isOneToOne: false
            referencedRelation: "merchant_fee_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_subscription_invoices_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_subscription_invoices_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      merchants: {
        Row: {
          accept_timeout_minutes: number | null
          address: string | null
          agreement_deposit_amount: number
          agreement_fee_amount: number
          agreement_required: boolean
          approved_at: string | null
          approved_by: string | null
          auth_user_id: string | null
          awaiting_reupload: boolean
          bank_account_holder_name: string | null
          bank_account_number: string | null
          bank_ifsc: string | null
          busy_until: string | null
          city: string | null
          city_id: string | null
          commission_mode: string
          commission_pct: number
          commission_type: string
          commission_value: number
          country: string | null
          created_at: string
          delete_reason: string | null
          deleted_at: string | null
          delivery_enabled: boolean
          delivery_fee_payer: string
          delivery_status: string
          delivery_wallet_balance: number
          email: string | null
          fee_tier_id: string | null
          fssai_expiry: string | null
          fssai_number: string | null
          fulfillment_mode: string
          gst_legal_name: string | null
          gst_status: string | null
          gstin: string | null
          id: string
          instant_settlement_fee_pct: number
          is_accepting_orders: boolean
          is_gst_registered: boolean | null
          is_open: boolean
          latitude: number | null
          longitude: number | null
          merchant_referral_code: string | null
          mrp_commission_pct: number
          offer_text: string | null
          onboarded_by: string | null
          onboarding_step: number
          other_commission_pct: number
          owner_name: string | null
          pan: string | null
          phone: string
          pin_hash: string | null
          pincode: string | null
          queried_at: string | null
          queried_by: string | null
          query_doc_types: string[] | null
          query_notes: string | null
          rating_avg: number
          rating_count: number
          referred_by_merchant_id: string | null
          rejection_reason: string | null
          reuploaded_at: string | null
          segment_id: string | null
          service_type: string
          shop_photo_url: string | null
          state: string | null
          status: string
          store_category_id: string | null
          store_enabled: boolean
          store_hours: Json | null
          store_name: string | null
          store_slug: string | null
          udyam_number: string | null
          updated_at: string
          upi_id: string | null
          zone_id: string | null
        }
        Insert: {
          accept_timeout_minutes?: number | null
          address?: string | null
          agreement_deposit_amount?: number
          agreement_fee_amount?: number
          agreement_required?: boolean
          approved_at?: string | null
          approved_by?: string | null
          auth_user_id?: string | null
          awaiting_reupload?: boolean
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          busy_until?: string | null
          city?: string | null
          city_id?: string | null
          commission_mode?: string
          commission_pct?: number
          commission_type?: string
          commission_value?: number
          country?: string | null
          created_at?: string
          delete_reason?: string | null
          deleted_at?: string | null
          delivery_enabled?: boolean
          delivery_fee_payer?: string
          delivery_status?: string
          delivery_wallet_balance?: number
          email?: string | null
          fee_tier_id?: string | null
          fssai_expiry?: string | null
          fssai_number?: string | null
          fulfillment_mode?: string
          gst_legal_name?: string | null
          gst_status?: string | null
          gstin?: string | null
          id?: string
          instant_settlement_fee_pct?: number
          is_accepting_orders?: boolean
          is_gst_registered?: boolean | null
          is_open?: boolean
          latitude?: number | null
          longitude?: number | null
          merchant_referral_code?: string | null
          mrp_commission_pct?: number
          offer_text?: string | null
          onboarded_by?: string | null
          onboarding_step?: number
          other_commission_pct?: number
          owner_name?: string | null
          pan?: string | null
          phone: string
          pin_hash?: string | null
          pincode?: string | null
          queried_at?: string | null
          queried_by?: string | null
          query_doc_types?: string[] | null
          query_notes?: string | null
          rating_avg?: number
          rating_count?: number
          referred_by_merchant_id?: string | null
          rejection_reason?: string | null
          reuploaded_at?: string | null
          segment_id?: string | null
          service_type?: string
          shop_photo_url?: string | null
          state?: string | null
          status?: string
          store_category_id?: string | null
          store_enabled?: boolean
          store_hours?: Json | null
          store_name?: string | null
          store_slug?: string | null
          udyam_number?: string | null
          updated_at?: string
          upi_id?: string | null
          zone_id?: string | null
        }
        Update: {
          accept_timeout_minutes?: number | null
          address?: string | null
          agreement_deposit_amount?: number
          agreement_fee_amount?: number
          agreement_required?: boolean
          approved_at?: string | null
          approved_by?: string | null
          auth_user_id?: string | null
          awaiting_reupload?: boolean
          bank_account_holder_name?: string | null
          bank_account_number?: string | null
          bank_ifsc?: string | null
          busy_until?: string | null
          city?: string | null
          city_id?: string | null
          commission_mode?: string
          commission_pct?: number
          commission_type?: string
          commission_value?: number
          country?: string | null
          created_at?: string
          delete_reason?: string | null
          deleted_at?: string | null
          delivery_enabled?: boolean
          delivery_fee_payer?: string
          delivery_status?: string
          delivery_wallet_balance?: number
          email?: string | null
          fee_tier_id?: string | null
          fssai_expiry?: string | null
          fssai_number?: string | null
          fulfillment_mode?: string
          gst_legal_name?: string | null
          gst_status?: string | null
          gstin?: string | null
          id?: string
          instant_settlement_fee_pct?: number
          is_accepting_orders?: boolean
          is_gst_registered?: boolean | null
          is_open?: boolean
          latitude?: number | null
          longitude?: number | null
          merchant_referral_code?: string | null
          mrp_commission_pct?: number
          offer_text?: string | null
          onboarded_by?: string | null
          onboarding_step?: number
          other_commission_pct?: number
          owner_name?: string | null
          pan?: string | null
          phone?: string
          pin_hash?: string | null
          pincode?: string | null
          queried_at?: string | null
          queried_by?: string | null
          query_doc_types?: string[] | null
          query_notes?: string | null
          rating_avg?: number
          rating_count?: number
          referred_by_merchant_id?: string | null
          rejection_reason?: string | null
          reuploaded_at?: string | null
          segment_id?: string | null
          service_type?: string
          shop_photo_url?: string | null
          state?: string | null
          status?: string
          store_category_id?: string | null
          store_enabled?: boolean
          store_hours?: Json | null
          store_name?: string | null
          store_slug?: string | null
          udyam_number?: string | null
          updated_at?: string
          upi_id?: string | null
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchants_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_fee_tier_id_fkey"
            columns: ["fee_tier_id"]
            isOneToOne: false
            referencedRelation: "merchant_fee_tiers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_referred_by_merchant_id_fkey"
            columns: ["referred_by_merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_referred_by_merchant_id_fkey"
            columns: ["referred_by_merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_store_category_id_fkey"
            columns: ["store_category_id"]
            isOneToOne: false
            referencedRelation: "store_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_sounds: {
        Row: {
          applies_to: string[]
          audio_url: string | null
          event_key: string
          id: string
          is_active: boolean
          label: string
          updated_at: string
        }
        Insert: {
          applies_to: string[]
          audio_url?: string | null
          event_key: string
          id?: string
          is_active?: boolean
          label: string
          updated_at?: string
        }
        Update: {
          applies_to?: string[]
          audio_url?: string | null
          event_key?: string
          id?: string
          is_active?: boolean
          label?: string
          updated_at?: string
        }
        Relationships: []
      }
      notify_requests: {
        Row: {
          converted_order_id: string | null
          created_at: string
          customer_id: string
          id: string
          notified_at: string | null
          reason: string
          service_type: string
          status: string
          store_id: string | null
        }
        Insert: {
          converted_order_id?: string | null
          created_at?: string
          customer_id: string
          id?: string
          notified_at?: string | null
          reason: string
          service_type: string
          status?: string
          store_id?: string | null
        }
        Update: {
          converted_order_id?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          notified_at?: string | null
          reason?: string
          service_type?: string
          status?: string
          store_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notify_requests_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notify_requests_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      offline_sale_items: {
        Row: {
          gst_rate: number
          hsn_sac_snapshot: string | null
          id: string
          price_snapshot: number
          product_id: string
          product_name_snapshot: string
          quantity: number
          sale_id: string
        }
        Insert: {
          gst_rate?: number
          hsn_sac_snapshot?: string | null
          id?: string
          price_snapshot: number
          product_id: string
          product_name_snapshot: string
          quantity: number
          sale_id: string
        }
        Update: {
          gst_rate?: number
          hsn_sac_snapshot?: string | null
          id?: string
          price_snapshot?: number
          product_id?: string
          product_name_snapshot?: string
          quantity?: number
          sale_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "offline_sale_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offline_sale_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offline_sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "offline_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      offline_sales: {
        Row: {
          amount_due: number
          cgst_amount: number
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          discount_amount: number
          id: string
          invoice_number: string
          merchant_id: string
          payment_mode_id: string
          payment_status: string
          sgst_amount: number
          subtotal: number
          total_amount: number
        }
        Insert: {
          amount_due?: number
          cgst_amount?: number
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount_amount?: number
          id?: string
          invoice_number: string
          merchant_id: string
          payment_mode_id: string
          payment_status?: string
          sgst_amount?: number
          subtotal: number
          total_amount: number
        }
        Update: {
          amount_due?: number
          cgst_amount?: number
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount_amount?: number
          id?: string
          invoice_number?: string
          merchant_id?: string
          payment_mode_id?: string
          payment_status?: string
          sgst_amount?: number
          subtotal?: number
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "offline_sales_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offline_sales_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "offline_sales_payment_mode_id_fkey"
            columns: ["payment_mode_id"]
            isOneToOne: false
            referencedRelation: "payment_modes"
            referencedColumns: ["id"]
          },
        ]
      }
      operating_expenses: {
        Row: {
          amount: number
          bill_path: string | null
          category: string
          created_at: string
          created_by: string | null
          expense_date: string
          gst_paid: number
          id: string
          is_system: boolean
          note: string | null
          paid_via: string
          subscription_id: string | null
          updated_at: string
          vendor: string | null
        }
        Insert: {
          amount?: number
          bill_path?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          expense_date?: string
          gst_paid?: number
          id?: string
          is_system?: boolean
          note?: string | null
          paid_via?: string
          subscription_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          bill_path?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          expense_date?: string
          gst_paid?: number
          id?: string
          is_system?: boolean
          note?: string | null
          paid_via?: string
          subscription_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      ops_settings: {
        Row: {
          key: string
          label: string
          updated_at: string
          value: string
        }
        Insert: {
          key: string
          label: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          label?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      otp_codes: {
        Row: {
          code: string
          created_at: string | null
          expires_at: string
          id: string
          is_verified: boolean | null
          phone: string
        }
        Insert: {
          code: string
          created_at?: string | null
          expires_at: string
          id?: string
          is_verified?: boolean | null
          phone: string
        }
        Update: {
          code?: string
          created_at?: string | null
          expires_at?: string
          id?: string
          is_verified?: boolean | null
          phone?: string
        }
        Relationships: []
      }
      otp_rate_limits: {
        Row: {
          created_at: string
          id: string
          ip: string | null
          phone: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          ip?: string | null
          phone?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip?: string | null
          phone?: string | null
        }
        Relationships: []
      }
      partner_activities: {
        Row: {
          activity_date: string
          added_by: string | null
          created_at: string
          id: string
          notes: string | null
          partner_id: string
          photo_paths: string[]
          type: string
        }
        Insert: {
          activity_date: string
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          partner_id: string
          photo_paths?: string[]
          type: string
        }
        Update: {
          activity_date?: string
          added_by?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          partner_id?: string
          photo_paths?: string[]
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_activities_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_business_lines: {
        Row: {
          created_at: string
          key: string
          label: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          key: string
          label: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          key?: string
          label?: string
          sort_order?: number
        }
        Relationships: []
      }
      partner_commission_plans: {
        Row: {
          created_at: string
          description: string | null
          id: string
          kpi: Json
          name: string
          partner_type: string
          rules: Json
          sort_order: number
          status: string
          suggested_fee: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          kpi?: Json
          name: string
          partner_type: string
          rules?: Json
          sort_order?: number
          status?: string
          suggested_fee?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          kpi?: Json
          name?: string
          partner_type?: string
          rules?: Json
          sort_order?: number
          status?: string
          suggested_fee?: number
          updated_at?: string
        }
        Relationships: []
      }
      partner_kpi_results: {
        Row: {
          active_experts: number | null
          counters_before: Json | null
          created_at: string
          evaluated_at: string | null
          evaluated_by: string | null
          id: string
          kpi_met: boolean | null
          month: string
          new_customers: number | null
          new_experts: number | null
          partner_id: string
          plan_id: string | null
          promo_activities: number | null
          review_meeting_done: boolean
          skipped_reason: string | null
          status_after: string | null
          status_before: string | null
          targets: Json
        }
        Insert: {
          active_experts?: number | null
          counters_before?: Json | null
          created_at?: string
          evaluated_at?: string | null
          evaluated_by?: string | null
          id?: string
          kpi_met?: boolean | null
          month: string
          new_customers?: number | null
          new_experts?: number | null
          partner_id: string
          plan_id?: string | null
          promo_activities?: number | null
          review_meeting_done?: boolean
          skipped_reason?: string | null
          status_after?: string | null
          status_before?: string | null
          targets?: Json
        }
        Update: {
          active_experts?: number | null
          counters_before?: Json | null
          created_at?: string
          evaluated_at?: string | null
          evaluated_by?: string | null
          id?: string
          kpi_met?: boolean | null
          month?: string
          new_customers?: number | null
          new_experts?: number | null
          partner_id?: string
          plan_id?: string | null
          promo_activities?: number | null
          review_meeting_done?: boolean
          skipped_reason?: string | null
          status_after?: string | null
          status_before?: string | null
          targets?: Json
        }
        Relationships: [
          {
            foreignKeyName: "partner_kpi_results_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_payments: {
        Row: {
          amount: number
          city_id: string | null
          created_at: string
          created_by: string | null
          gst_amount: number
          gst_pct: number
          id: string
          mode: string
          note: string | null
          paid_on: string
          partner_id: string
          receipt_path: string | null
          reference: string | null
          type: string
        }
        Insert: {
          amount: number
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          gst_amount?: number
          gst_pct?: number
          id?: string
          mode: string
          note?: string | null
          paid_on?: string
          partner_id: string
          receipt_path?: string | null
          reference?: string | null
          type: string
        }
        Update: {
          amount?: number
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          gst_amount?: number
          gst_pct?: number
          id?: string
          mode?: string
          note?: string | null
          paid_on?: string
          partner_id?: string
          receipt_path?: string | null
          reference?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_payments_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payments_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_payout_batches: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          created_by: string | null
          delete_reason: string | null
          deleted_at: string | null
          id: string
          notes: string | null
          paid_at: string | null
          paid_by: string | null
          paid_on: string | null
          paid_reference: string | null
          period_end: string
          period_start: string
          status: string
          total_gross: number
          total_net: number
          total_tds: number
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          paid_on?: string | null
          paid_reference?: string | null
          period_end: string
          period_start: string
          status?: string
          total_gross?: number
          total_net?: number
          total_tds?: number
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          created_by?: string | null
          delete_reason?: string | null
          deleted_at?: string | null
          id?: string
          notes?: string | null
          paid_at?: string | null
          paid_by?: string | null
          paid_on?: string | null
          paid_reference?: string | null
          period_end?: string
          period_start?: string
          status?: string
          total_gross?: number
          total_net?: number
          total_tds?: number
        }
        Relationships: []
      }
      partner_payout_items: {
        Row: {
          batch_id: string
          delete_reason: string | null
          gross_amount: number
          id: string
          is_deleted: boolean
          net_amount: number
          partner_id: string
          tds_amount: number
          tds_rate: number
        }
        Insert: {
          batch_id: string
          delete_reason?: string | null
          gross_amount?: number
          id?: string
          is_deleted?: boolean
          net_amount?: number
          partner_id: string
          tds_amount?: number
          tds_rate?: number
        }
        Update: {
          batch_id?: string
          delete_reason?: string | null
          gross_amount?: number
          id?: string
          is_deleted?: boolean
          net_amount?: number
          partner_id?: string
          tds_amount?: number
          tds_rate?: number
        }
        Relationships: [
          {
            foreignKeyName: "partner_payout_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "partner_payout_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payout_items_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_payout_lines: {
        Row: {
          amount: number
          base_amount: number
          batch_id: string
          business_line: string | null
          calculated_amount: number
          city_id: string | null
          commission_pct: number
          delete_reason: string | null
          edit_reason: string | null
          expert_id: string | null
          id: string
          is_deleted: boolean
          item_id: string
          order_completed_at: string
          order_id: string
          order_type: string
          partner_id: string
          plan_id: string | null
          plan_name: string | null
          program: string
          service_name: string | null
        }
        Insert: {
          amount: number
          base_amount: number
          batch_id: string
          business_line?: string | null
          calculated_amount: number
          city_id?: string | null
          commission_pct: number
          delete_reason?: string | null
          edit_reason?: string | null
          expert_id?: string | null
          id?: string
          is_deleted?: boolean
          item_id: string
          order_completed_at: string
          order_id: string
          order_type: string
          partner_id: string
          plan_id?: string | null
          plan_name?: string | null
          program: string
          service_name?: string | null
        }
        Update: {
          amount?: number
          base_amount?: number
          batch_id?: string
          business_line?: string | null
          calculated_amount?: number
          city_id?: string | null
          commission_pct?: number
          delete_reason?: string | null
          edit_reason?: string | null
          expert_id?: string | null
          id?: string
          is_deleted?: boolean
          item_id?: string
          order_completed_at?: string
          order_id?: string
          order_type?: string
          partner_id?: string
          plan_id?: string | null
          plan_name?: string | null
          program?: string
          service_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_payout_lines_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "partner_payout_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payout_lines_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payout_lines_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "partner_payout_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payout_lines_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_payout_skips: {
        Row: {
          amount: number
          batch_id: string
          created_at: string
          id: string
          order_completed_at: string | null
          order_id: string
          order_type: string
          partner_id: string
          reason: string
        }
        Insert: {
          amount?: number
          batch_id: string
          created_at?: string
          id?: string
          order_completed_at?: string | null
          order_id: string
          order_type: string
          partner_id: string
          reason: string
        }
        Update: {
          amount?: number
          batch_id?: string
          created_at?: string
          id?: string
          order_completed_at?: string | null
          order_id?: string
          order_type?: string
          partner_id?: string
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_payout_skips_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "partner_payout_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_payout_skips_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_plan_lines: {
        Row: {
          enabled: boolean
          line_key: string
          pct: number
          plan_id: string
        }
        Insert: {
          enabled?: boolean
          line_key: string
          pct?: number
          plan_id: string
        }
        Update: {
          enabled?: boolean
          line_key?: string
          pct?: number
          plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_plan_lines_line_key_fkey"
            columns: ["line_key"]
            isOneToOne: false
            referencedRelation: "partner_business_lines"
            referencedColumns: ["key"]
          },
          {
            foreignKeyName: "partner_plan_lines_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "partner_commission_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_program_settings: {
        Row: {
          city_enabled: boolean
          city_fee: number
          city_pct: number
          gold_fee: number
          gold_pct: number
          growth_enabled: boolean
          id: number
          master_enabled: boolean
          platinum_fee: number
          platinum_pct: number
          silver_fee: number
          silver_pct: number
          updated_at: string
          updated_by: string | null
          zone_enabled: boolean
          zone_fee: number
          zone_pct: number
        }
        Insert: {
          city_enabled?: boolean
          city_fee?: number
          city_pct?: number
          gold_fee?: number
          gold_pct?: number
          growth_enabled?: boolean
          id?: number
          master_enabled?: boolean
          platinum_fee?: number
          platinum_pct?: number
          silver_fee?: number
          silver_pct?: number
          updated_at?: string
          updated_by?: string | null
          zone_enabled?: boolean
          zone_fee?: number
          zone_pct?: number
        }
        Update: {
          city_enabled?: boolean
          city_fee?: number
          city_pct?: number
          gold_fee?: number
          gold_pct?: number
          growth_enabled?: boolean
          id?: number
          master_enabled?: boolean
          platinum_fee?: number
          platinum_pct?: number
          silver_fee?: number
          silver_pct?: number
          updated_at?: string
          updated_by?: string | null
          zone_enabled?: boolean
          zone_fee?: number
          zone_pct?: number
        }
        Relationships: []
      }
      partner_program_toggle_log: {
        Row: {
          changed_at: string
          changed_by: string | null
          enabled: boolean
          id: string
          program: string
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          enabled: boolean
          id?: string
          program: string
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          enabled?: boolean
          id?: string
          program?: string
        }
        Relationships: []
      }
      partner_skills: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          created_at: string
          expert_id: string
          id: string
          service_category_id: string
          status: string
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          expert_id: string
          id?: string
          service_category_id: string
          status?: string
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          expert_id?: string
          id?: string
          service_category_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "partner_skills_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_skills_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partner_skills_service_category_id_fkey"
            columns: ["service_category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_status_history: {
        Row: {
          action: string
          action_by: string | null
          created_at: string
          details: Json
          from_status: string | null
          id: string
          notice_status: string | null
          partner_id: string
          reason: string | null
          to_status: string | null
        }
        Insert: {
          action: string
          action_by?: string | null
          created_at?: string
          details?: Json
          from_status?: string | null
          id?: string
          notice_status?: string | null
          partner_id: string
          reason?: string | null
          to_status?: string | null
        }
        Update: {
          action?: string
          action_by?: string | null
          created_at?: string
          details?: Json
          from_status?: string | null
          id?: string
          notice_status?: string | null
          partner_id?: string
          reason?: string | null
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partner_status_history_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partners"
            referencedColumns: ["id"]
          },
        ]
      }
      partners: {
        Row: {
          active_months_count: number
          agreement_end: string
          agreement_start: string
          auth_user_id: string | null
          bank_verified: boolean
          city: string
          city_id: string | null
          commission_hold: string | null
          commission_payable_until: string | null
          consecutive_inactive_months: number
          consecutive_kpi_misses: number
          created_at: string
          deposit_amount: number | null
          exit_effective_date: string | null
          exit_requested_at: string | null
          fee_collected_at: string | null
          fee_paid: number
          freed_zone_id: string | null
          growth_plan_id: string | null
          id: string
          last_activity_at: string | null
          level: string | null
          login_email: string | null
          name: string
          notes: string | null
          pan_number: string | null
          pending_plan_from: string | null
          pending_plan_id: string | null
          phone: string
          plan_id: string | null
          program: string
          status: string
          status_changed_at: string | null
          status_changed_by: string | null
          status_reason: string | null
          suspension_end: string | null
          suspensions_this_year: number
          termination_recommended: boolean
          updated_at: string
          zone_id: string | null
        }
        Insert: {
          active_months_count?: number
          agreement_end: string
          agreement_start: string
          auth_user_id?: string | null
          bank_verified?: boolean
          city: string
          city_id?: string | null
          commission_hold?: string | null
          commission_payable_until?: string | null
          consecutive_inactive_months?: number
          consecutive_kpi_misses?: number
          created_at?: string
          deposit_amount?: number | null
          exit_effective_date?: string | null
          exit_requested_at?: string | null
          fee_collected_at?: string | null
          fee_paid?: number
          freed_zone_id?: string | null
          growth_plan_id?: string | null
          id?: string
          last_activity_at?: string | null
          level?: string | null
          login_email?: string | null
          name: string
          notes?: string | null
          pan_number?: string | null
          pending_plan_from?: string | null
          pending_plan_id?: string | null
          phone: string
          plan_id?: string | null
          program: string
          status?: string
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_reason?: string | null
          suspension_end?: string | null
          suspensions_this_year?: number
          termination_recommended?: boolean
          updated_at?: string
          zone_id?: string | null
        }
        Update: {
          active_months_count?: number
          agreement_end?: string
          agreement_start?: string
          auth_user_id?: string | null
          bank_verified?: boolean
          city?: string
          city_id?: string | null
          commission_hold?: string | null
          commission_payable_until?: string | null
          consecutive_inactive_months?: number
          consecutive_kpi_misses?: number
          created_at?: string
          deposit_amount?: number | null
          exit_effective_date?: string | null
          exit_requested_at?: string | null
          fee_collected_at?: string | null
          fee_paid?: number
          freed_zone_id?: string | null
          growth_plan_id?: string | null
          id?: string
          last_activity_at?: string | null
          level?: string | null
          login_email?: string | null
          name?: string
          notes?: string | null
          pan_number?: string | null
          pending_plan_from?: string | null
          pending_plan_id?: string | null
          phone?: string
          plan_id?: string | null
          program?: string
          status?: string
          status_changed_at?: string | null
          status_changed_by?: string | null
          status_reason?: string | null
          suspension_end?: string | null
          suspensions_this_year?: number
          termination_recommended?: boolean
          updated_at?: string
          zone_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "partners_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partners_growth_plan_id_fkey"
            columns: ["growth_plan_id"]
            isOneToOne: false
            referencedRelation: "partner_commission_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partners_pending_plan_id_fkey"
            columns: ["pending_plan_id"]
            isOneToOne: false
            referencedRelation: "partner_commission_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partners_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "partner_commission_plans"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "partners_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      party_notifications: {
        Row: {
          auth_user_id: string | null
          body: string
          created_at: string
          data: Json
          id: string
          kind: string
          party_id: string
          party_type: string
          read_at: string | null
          title: string
        }
        Insert: {
          auth_user_id?: string | null
          body?: string
          created_at?: string
          data?: Json
          id?: string
          kind: string
          party_id: string
          party_type: string
          read_at?: string | null
          title: string
        }
        Update: {
          auth_user_id?: string | null
          body?: string
          created_at?: string
          data?: Json
          id?: string
          kind?: string
          party_id?: string
          party_type?: string
          read_at?: string | null
          title?: string
        }
        Relationships: []
      }
      payment_intents: {
        Row: {
          alerted_at: string | null
          amount: number
          attempts: number
          booking_id: string | null
          created_at: string
          currency: string
          id: string
          last_error: string | null
          payload: Json
          razorpay_order_id: string
          razorpay_payment_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          alerted_at?: string | null
          amount: number
          attempts?: number
          booking_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          last_error?: string | null
          payload: Json
          razorpay_order_id: string
          razorpay_payment_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          alerted_at?: string | null
          amount?: number
          attempts?: number
          booking_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          last_error?: string | null
          payload?: Json
          razorpay_order_id?: string
          razorpay_payment_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_intents_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_modes: {
        Row: {
          id: string
          is_active: boolean
          is_credit_type: boolean
          name: string
        }
        Insert: {
          id?: string
          is_active?: boolean
          is_credit_type?: boolean
          name: string
        }
        Update: {
          id?: string
          is_active?: boolean
          is_credit_type?: boolean
          name?: string
        }
        Relationships: []
      }
      payout_batch_items: {
        Row: {
          amount: number
          batch_id: string
          bonus_amount: number
          booking_ids: string[]
          created_at: string
          gross_amount: number | null
          id: string
          ledger_ids: string[]
          net_amount: number | null
          owner_id: string
          owner_type: string
          paid: boolean
          paid_at: string | null
          paid_on: string | null
          pan_last4: string | null
          payment_mode: string | null
          payment_notes: string | null
          removed: boolean
          removed_reason: string | null
          tds_amount: number
          tds_deposited_at: string | null
          tds_rate: number
          tds_status: string
          utr: string | null
          wallet_debited: boolean
        }
        Insert: {
          amount?: number
          batch_id: string
          bonus_amount?: number
          booking_ids?: string[]
          created_at?: string
          gross_amount?: number | null
          id?: string
          ledger_ids?: string[]
          net_amount?: number | null
          owner_id: string
          owner_type: string
          paid?: boolean
          paid_at?: string | null
          paid_on?: string | null
          pan_last4?: string | null
          payment_mode?: string | null
          payment_notes?: string | null
          removed?: boolean
          removed_reason?: string | null
          tds_amount?: number
          tds_deposited_at?: string | null
          tds_rate?: number
          tds_status?: string
          utr?: string | null
          wallet_debited?: boolean
        }
        Update: {
          amount?: number
          batch_id?: string
          bonus_amount?: number
          booking_ids?: string[]
          created_at?: string
          gross_amount?: number | null
          id?: string
          ledger_ids?: string[]
          net_amount?: number | null
          owner_id?: string
          owner_type?: string
          paid?: boolean
          paid_at?: string | null
          paid_on?: string | null
          pan_last4?: string | null
          payment_mode?: string | null
          payment_notes?: string | null
          removed?: boolean
          removed_reason?: string | null
          tds_amount?: number
          tds_deposited_at?: string | null
          tds_rate?: number
          tds_status?: string
          utr?: string | null
          wallet_debited?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "payout_batch_items_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "payout_batches"
            referencedColumns: ["id"]
          },
        ]
      }
      payout_batches: {
        Row: {
          batch_type: string
          created_at: string
          id: string
          notes: string | null
          paid_at: string | null
          status: string
          total_amount: number
          week_end: string
          week_start: string
        }
        Insert: {
          batch_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          status?: string
          total_amount?: number
          week_end: string
          week_start: string
        }
        Update: {
          batch_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          paid_at?: string | null
          status?: string
          total_amount?: number
          week_end?: string
          week_start?: string
        }
        Relationships: []
      }
      pin_login_lockouts: {
        Row: {
          failed_attempts: number
          locked_until: string | null
          phone: string
          updated_at: string
        }
        Insert: {
          failed_attempts?: number
          locked_until?: string | null
          phone: string
          updated_at?: string
        }
        Update: {
          failed_attempts?: number
          locked_until?: string | null
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_addons: {
        Row: {
          created_at: string
          group_name: string | null
          id: string
          is_active: boolean
          max_select: number
          min_select: number
          name: string
          price: number
          product_id: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          group_name?: string | null
          id?: string
          is_active?: boolean
          max_select?: number
          min_select?: number
          name: string
          price?: number
          product_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          group_name?: string | null
          id?: string
          is_active?: boolean
          max_select?: number
          min_select?: number
          name?: string
          price?: number
          product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_addons_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_addons_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          created_at: string
          id: string
          is_default: boolean
          name: string
          price: number
          product_id: string
          sort_order: number
        }
        Insert: {
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          price: number
          product_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          price?: number
          product_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "public_products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          admin_hidden: boolean
          admin_hidden_reason: string | null
          approval_note: string | null
          approval_reason: string | null
          approval_reviewed_at: string | null
          approval_reviewed_by: string | null
          approval_status: string
          category_id: string | null
          category_label: string | null
          created_at: string
          description: string | null
          gst_rate: number | null
          hsn_sac_code: string | null
          id: string
          image_path: string | null
          image_url: string | null
          image_url_2: string | null
          is_active: boolean
          is_available: boolean
          is_mrp: boolean
          is_recommended: boolean
          low_stock_threshold: number
          merchant_id: string
          name: string
          original_price: number | null
          pending_changes: Json | null
          pending_submitted_at: string | null
          price: number
          recommended_order: number | null
          sort_order: number
          stock_quantity: number
          unit: string | null
        }
        Insert: {
          admin_hidden?: boolean
          admin_hidden_reason?: string | null
          approval_note?: string | null
          approval_reason?: string | null
          approval_reviewed_at?: string | null
          approval_reviewed_by?: string | null
          approval_status?: string
          category_id?: string | null
          category_label?: string | null
          created_at?: string
          description?: string | null
          gst_rate?: number | null
          hsn_sac_code?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          image_url_2?: string | null
          is_active?: boolean
          is_available?: boolean
          is_mrp?: boolean
          is_recommended?: boolean
          low_stock_threshold?: number
          merchant_id: string
          name: string
          original_price?: number | null
          pending_changes?: Json | null
          pending_submitted_at?: string | null
          price: number
          recommended_order?: number | null
          sort_order?: number
          stock_quantity?: number
          unit?: string | null
        }
        Update: {
          admin_hidden?: boolean
          admin_hidden_reason?: string | null
          approval_note?: string | null
          approval_reason?: string | null
          approval_reviewed_at?: string | null
          approval_reviewed_by?: string | null
          approval_status?: string
          category_id?: string | null
          category_label?: string | null
          created_at?: string
          description?: string | null
          gst_rate?: number | null
          hsn_sac_code?: string | null
          id?: string
          image_path?: string | null
          image_url?: string | null
          image_url_2?: string | null
          is_active?: boolean
          is_available?: boolean
          is_mrp?: boolean
          is_recommended?: boolean
          low_stock_threshold?: number
          merchant_id?: string
          name?: string
          original_price?: number | null
          pending_changes?: Json | null
          pending_submitted_at?: string | null
          price?: number
          recommended_order?: number | null
          sort_order?: number
          stock_quantity?: number
          unit?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_config: {
        Row: {
          booking_reward_coins: number
          id: string
          is_active: boolean
          milestone_referrals: number | null
          milestone_reward_coins: number | null
          reward_coins: number
          signup_reward_coins: number
          updated_at: string | null
        }
        Insert: {
          booking_reward_coins?: number
          id?: string
          is_active?: boolean
          milestone_referrals?: number | null
          milestone_reward_coins?: number | null
          reward_coins?: number
          signup_reward_coins?: number
          updated_at?: string | null
        }
        Update: {
          booking_reward_coins?: number
          id?: string
          is_active?: boolean
          milestone_referrals?: number | null
          milestone_reward_coins?: number | null
          reward_coins?: number
          signup_reward_coins?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      referral_milestone_awards: {
        Row: {
          coupon_id: string | null
          created_at: string
          id: string
          program_id: string
          referrals_at_award: number
          user_id: string
        }
        Insert: {
          coupon_id?: string | null
          created_at?: string
          id?: string
          program_id: string
          referrals_at_award?: number
          user_id: string
        }
        Update: {
          coupon_id?: string | null
          created_at?: string
          id?: string
          program_id?: string
          referrals_at_award?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_milestone_awards_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_milestone_awards_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "referral_milestone_programs"
            referencedColumns: ["id"]
          },
        ]
      }
      referral_milestone_programs: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          required_referrals: number
          reward_discount_type: string
          reward_discount_value: number
          reward_max_discount: number | null
          reward_min_order_amount: number
          reward_validity_days: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          required_referrals?: number
          reward_discount_type?: string
          reward_discount_value?: number
          reward_max_discount?: number | null
          reward_min_order_amount?: number
          reward_validity_days?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          required_referrals?: number
          reward_discount_type?: string
          reward_discount_value?: number
          reward_max_discount?: number | null
          reward_min_order_amount?: number
          reward_validity_days?: number
          updated_at?: string
        }
        Relationships: []
      }
      referral_phone_registry: {
        Row: {
          created_at: string
          first_user_id: string | null
          is_deleted_account: boolean
          last_user_id: string | null
          phone: string
          referral_used: boolean
          referred_by_code: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          first_user_id?: string | null
          is_deleted_account?: boolean
          last_user_id?: string | null
          phone: string
          referral_used?: boolean
          referred_by_code?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          first_user_id?: string | null
          is_deleted_account?: boolean
          last_user_id?: string | null
          phone?: string
          referral_used?: boolean
          referred_by_code?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      referral_transactions: {
        Row: {
          booking_id: string | null
          booking_reward_amount: number | null
          booking_reward_date: string | null
          created_at: string | null
          id: string
          referred_user_id: string | null
          referrer_id: string | null
          reversal_reason: string | null
          reversed_at: string | null
          reward_amount: number | null
          reward_date: string | null
          signup_reward_amount: number | null
          signup_reward_date: string | null
          status: string
        }
        Insert: {
          booking_id?: string | null
          booking_reward_amount?: number | null
          booking_reward_date?: string | null
          created_at?: string | null
          id?: string
          referred_user_id?: string | null
          referrer_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reward_amount?: number | null
          reward_date?: string | null
          signup_reward_amount?: number | null
          signup_reward_date?: string | null
          status?: string
        }
        Update: {
          booking_id?: string | null
          booking_reward_amount?: number | null
          booking_reward_date?: string | null
          created_at?: string | null
          id?: string
          referred_user_id?: string | null
          referrer_id?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reward_amount?: number | null
          reward_date?: string | null
          signup_reward_amount?: number | null
          signup_reward_date?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "referral_transactions_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_transactions_referred_user_id_fkey"
            columns: ["referred_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referral_transactions_referrer_id_fkey"
            columns: ["referrer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_ledger: {
        Row: {
          actor_id: string
          actor_type: string
          credited_at: string
          id: string
          notes: string | null
          program_id: string | null
          program_name: string | null
          reversal_reason: string | null
          reversed_at: string | null
          reversed_by: string | null
          reward_type: string
          reward_value: number
          status: string
          trigger_event_ref: string
        }
        Insert: {
          actor_id: string
          actor_type: string
          credited_at?: string
          id?: string
          notes?: string | null
          program_id?: string | null
          program_name?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reversed_by?: string | null
          reward_type: string
          reward_value?: number
          status?: string
          trigger_event_ref: string
        }
        Update: {
          actor_id?: string
          actor_type?: string
          credited_at?: string
          id?: string
          notes?: string | null
          program_id?: string | null
          program_name?: string | null
          reversal_reason?: string | null
          reversed_at?: string | null
          reversed_by?: string | null
          reward_type?: string
          reward_value?: number
          status?: string
          trigger_event_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "reward_ledger_program_id_fkey"
            columns: ["program_id"]
            isOneToOne: false
            referencedRelation: "reward_programs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_ledger_reversed_by_fkey"
            columns: ["reversed_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_programs: {
        Row: {
          actor_type: string
          archived_at: string | null
          condition: Json
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          recurrence: string
          reward_type: string
          reward_value: number
          trigger_type: string
          updated_at: string
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          actor_type: string
          archived_at?: string | null
          condition?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          recurrence?: string
          reward_type: string
          reward_value?: number
          trigger_type: string
          updated_at?: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          actor_type?: string
          archived_at?: string | null
          condition?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          recurrence?: string
          reward_type?: string
          reward_value?: number
          trigger_type?: string
          updated_at?: string
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reward_programs_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reward_programs_trigger_type_fkey"
            columns: ["trigger_type"]
            isOneToOne: false
            referencedRelation: "reward_trigger_types"
            referencedColumns: ["key"]
          },
        ]
      }
      reward_trigger_types: {
        Row: {
          actor_types: string[]
          condition_schema: Json
          description: string | null
          display_order: number
          is_active: boolean
          is_time_based: boolean
          key: string
          label: string
        }
        Insert: {
          actor_types?: string[]
          condition_schema?: Json
          description?: string | null
          display_order?: number
          is_active?: boolean
          is_time_based?: boolean
          key: string
          label: string
        }
        Update: {
          actor_types?: string[]
          condition_schema?: Json
          description?: string | null
          display_order?: number
          is_active?: boolean
          is_time_based?: boolean
          key?: string
          label?: string
        }
        Relationships: []
      }
      segments: {
        Row: {
          created_at: string
          display_template: string
          icon_url: string | null
          id: string
          is_active: boolean
          name: string
          rank: number
          short_name: string | null
          slug: string
          updated_at: string
          vertical_type: string
        }
        Insert: {
          created_at?: string
          display_template: string
          icon_url?: string | null
          id?: string
          is_active?: boolean
          name: string
          rank?: number
          short_name?: string | null
          slug: string
          updated_at?: string
          vertical_type: string
        }
        Update: {
          created_at?: string
          display_template?: string
          icon_url?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rank?: number
          short_name?: string | null
          slug?: string
          updated_at?: string
          vertical_type?: string
        }
        Relationships: []
      }
      service_catalogue_config: {
        Row: {
          area_partner_payout: number | null
          created_at: string | null
          display_order: number | null
          duration_label: string
          duration_minutes: number
          expert_payout: number | null
          hq_revenue: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          price: number
          service_category_id: string | null
          subtitle: string | null
        }
        Insert: {
          area_partner_payout?: number | null
          created_at?: string | null
          display_order?: number | null
          duration_label: string
          duration_minutes: number
          expert_payout?: number | null
          hq_revenue?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          price: number
          service_category_id?: string | null
          subtitle?: string | null
        }
        Update: {
          area_partner_payout?: number | null
          created_at?: string | null
          display_order?: number | null
          duration_label?: string
          duration_minutes?: number
          expert_payout?: number | null
          hq_revenue?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          price?: number
          service_category_id?: string | null
          subtitle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_catalogue_config_service_category_id_fkey"
            columns: ["service_category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      service_categories: {
        Row: {
          icon_url: string | null
          id: string
          is_active: boolean
          name: string
          rank: number
          segment_id: string
          slug: string
        }
        Insert: {
          icon_url?: string | null
          id?: string
          is_active?: boolean
          name: string
          rank?: number
          segment_id: string
          slug: string
        }
        Update: {
          icon_url?: string | null
          id?: string
          is_active?: boolean
          name?: string
          rank?: number
          segment_id?: string
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_categories_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      service_daily_capacity: {
        Row: {
          cap_date: string
          capacity: number
          city_id: string
          created_at: string
          day_cap: number | null
          evening_cap: number | null
          id: string
          morning_cap: number | null
          service_key: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          cap_date: string
          capacity: number
          city_id?: string
          created_at?: string
          day_cap?: number | null
          evening_cap?: number | null
          id?: string
          morning_cap?: number | null
          service_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          cap_date?: string
          capacity?: number
          city_id?: string
          created_at?: string
          day_cap?: number | null
          evening_cap?: number | null
          id?: string
          morning_cap?: number | null
          service_key?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_daily_capacity_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      service_flags: {
        Row: {
          city: string
          city_id: string | null
          closed_today_date: string | null
          closed_today_reason: string | null
          closed_until: string | null
          created_at: string
          hours_enabled: boolean
          id: string
          is_active: boolean
          label: string
          last_order_buffer_minutes: number
          resume_at: string | null
          service_key: string
          sort_order: number
          status: string
          status_message_en: string | null
          status_message_mr: string | null
          status_updated_at: string | null
          status_updated_by: string | null
          updated_at: string
        }
        Insert: {
          city: string
          city_id?: string | null
          closed_today_date?: string | null
          closed_today_reason?: string | null
          closed_until?: string | null
          created_at?: string
          hours_enabled?: boolean
          id?: string
          is_active?: boolean
          label: string
          last_order_buffer_minutes?: number
          resume_at?: string | null
          service_key: string
          sort_order?: number
          status?: string
          status_message_en?: string | null
          status_message_mr?: string | null
          status_updated_at?: string | null
          status_updated_by?: string | null
          updated_at?: string
        }
        Update: {
          city?: string
          city_id?: string | null
          closed_today_date?: string | null
          closed_today_reason?: string | null
          closed_until?: string | null
          created_at?: string
          hours_enabled?: boolean
          id?: string
          is_active?: boolean
          label?: string
          last_order_buffer_minutes?: number
          resume_at?: string | null
          service_key?: string
          sort_order?: number
          status?: string
          status_message_en?: string | null
          status_message_mr?: string | null
          status_updated_at?: string | null
          status_updated_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_flags_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      service_focus_snapshots: {
        Row: {
          active_orders: Json
          after: Json
          before: Json
          created_at: string
          created_by: string
          expires_at: string
          undo_token: string
          used_at: string | null
        }
        Insert: {
          active_orders?: Json
          after: Json
          before: Json
          created_at?: string
          created_by: string
          expires_at: string
          undo_token?: string
          used_at?: string | null
        }
        Update: {
          active_orders?: Json
          after?: Json
          before?: Json
          created_at?: string
          created_by?: string
          expires_at?: string
          undo_token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      service_holidays: {
        Row: {
          created_at: string
          end_date: string | null
          id: string
          reason: string | null
          reason_mr: string | null
          service_flag_id: string | null
          start_date: string
        }
        Insert: {
          created_at?: string
          end_date?: string | null
          id?: string
          reason?: string | null
          reason_mr?: string | null
          service_flag_id?: string | null
          start_date: string
        }
        Update: {
          created_at?: string
          end_date?: string | null
          id?: string
          reason?: string | null
          reason_mr?: string | null
          service_flag_id?: string | null
          start_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_holidays_service_flag_id_fkey"
            columns: ["service_flag_id"]
            isOneToOne: false
            referencedRelation: "service_flags"
            referencedColumns: ["id"]
          },
        ]
      }
      service_hours: {
        Row: {
          close_time: string
          created_at: string
          id: string
          is_closed: boolean
          open_time: string
          service_flag_id: string
          updated_at: string
          weekday: number
        }
        Insert: {
          close_time?: string
          created_at?: string
          id?: string
          is_closed?: boolean
          open_time?: string
          service_flag_id: string
          updated_at?: string
          weekday: number
        }
        Update: {
          close_time?: string
          created_at?: string
          id?: string
          is_closed?: boolean
          open_time?: string
          service_flag_id?: string
          updated_at?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_hours_service_flag_id_fkey"
            columns: ["service_flag_id"]
            isOneToOne: false
            referencedRelation: "service_flags"
            referencedColumns: ["id"]
          },
        ]
      }
      service_hours_bypass_users: {
        Row: {
          created_at: string
          note: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          note?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          note?: string | null
          user_id?: string
        }
        Relationships: []
      }
      service_notify_requests: {
        Row: {
          created_at: string
          id: string
          notified_at: string | null
          service_key: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          notified_at?: string | null
          service_key: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notified_at?: string | null
          service_key?: string
          user_id?: string
        }
        Relationships: []
      }
      service_price_options: {
        Row: {
          created_at: string
          customer_price: number
          description: string | null
          display_order: number
          duration_minutes: number | null
          estimated_minutes: number | null
          exclusions: string[]
          expert_payout: number | null
          gallery_urls: string[]
          hq_share: number | null
          id: string
          image_url: string | null
          inclusions: string[]
          is_active: boolean
          label: string
          offer_enabled: boolean
          offer_price: number | null
          partner_commission: number | null
          service_id: string
          strikethrough_price: number | null
          unit_label: string | null
          video_url: string | null
        }
        Insert: {
          created_at?: string
          customer_price?: number
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          estimated_minutes?: number | null
          exclusions?: string[]
          expert_payout?: number | null
          gallery_urls?: string[]
          hq_share?: number | null
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          label: string
          offer_enabled?: boolean
          offer_price?: number | null
          partner_commission?: number | null
          service_id: string
          strikethrough_price?: number | null
          unit_label?: string | null
          video_url?: string | null
        }
        Update: {
          created_at?: string
          customer_price?: number
          description?: string | null
          display_order?: number
          duration_minutes?: number | null
          estimated_minutes?: number | null
          exclusions?: string[]
          expert_payout?: number | null
          gallery_urls?: string[]
          hq_share?: number | null
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          label?: string
          offer_enabled?: boolean
          offer_price?: number | null
          partner_commission?: number | null
          service_id?: string
          strikethrough_price?: number | null
          unit_label?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_price_options_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      service_settings: {
        Row: {
          default_accept_timeout_minutes: number
          delivery_min_fare: number
          delivery_per_km: number
          hide_low_item_sections: boolean
          is_live: boolean
          rider_share_pct: number
          service_key: string
          timings: Json
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          default_accept_timeout_minutes?: number
          delivery_min_fare?: number
          delivery_per_km?: number
          hide_low_item_sections?: boolean
          is_live?: boolean
          rider_share_pct?: number
          service_key: string
          timings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          default_accept_timeout_minutes?: number
          delivery_min_fare?: number
          delivery_per_km?: number
          hide_low_item_sections?: boolean
          is_live?: boolean
          rider_share_pct?: number
          service_key?: string
          timings?: Json
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      service_slot_overrides: {
        Row: {
          city_id: string
          created_at: string
          created_by: string | null
          id: string
          reason: string | null
          service_key: string
          slot_date: string
          start_hour: number
          start_minute: number
          status: string
        }
        Insert: {
          city_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason?: string | null
          service_key?: string
          slot_date: string
          start_hour: number
          start_minute?: number
          status?: string
        }
        Update: {
          city_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          reason?: string | null
          service_key?: string
          slot_date?: string
          start_hour?: number
          start_minute?: number
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_slot_overrides_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          category_id: string
          created_at: string
          description: string | null
          display_order: number
          exclusions: string[]
          gallery_urls: string[]
          id: string
          image_url: string | null
          inclusions: string[]
          is_active: boolean
          name: string
          pricing_type: string
          video_url: string | null
        }
        Insert: {
          category_id: string
          created_at?: string
          description?: string | null
          display_order?: number
          exclusions?: string[]
          gallery_urls?: string[]
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          name: string
          pricing_type?: string
          video_url?: string | null
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string | null
          display_order?: number
          exclusions?: string[]
          gallery_urls?: string[]
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          name?: string
          pricing_type?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "services_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "service_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_draws: {
        Row: {
          created_at: string
          device_id: string
          event_id: string
          gate_label: string | null
          id: string
          phone: string
          prize_id: string
          prize_type: string
          redeem_method: string | null
          redeem_reason: string | null
          redeemed_at: string | null
          redeemed_by: string | null
          redemption_code: string | null
          ref_id: string | null
          request_id: string
          slice_index: number
          undo_deadline: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          device_id: string
          event_id: string
          gate_label?: string | null
          id?: string
          phone: string
          prize_id: string
          prize_type: string
          redeem_method?: string | null
          redeem_reason?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          redemption_code?: string | null
          ref_id?: string | null
          request_id: string
          slice_index: number
          undo_deadline?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          device_id?: string
          event_id?: string
          gate_label?: string | null
          id?: string
          phone?: string
          prize_id?: string
          prize_type?: string
          redeem_method?: string | null
          redeem_reason?: string | null
          redeemed_at?: string | null
          redeemed_by?: string | null
          redemption_code?: string | null
          ref_id?: string | null
          request_id?: string
          slice_index?: number
          undo_deadline?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_draws_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "spin_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_draws_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "spin_prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_events: {
        Row: {
          city_id: string | null
          created_at: string
          created_by: string | null
          eligibility: string
          ends_at: string
          id: string
          is_active: boolean
          name: string
          name_mr: string | null
          starts_at: string
          updated_at: string
        }
        Insert: {
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          eligibility?: string
          ends_at: string
          id?: string
          is_active?: boolean
          name: string
          name_mr?: string | null
          starts_at: string
          updated_at?: string
        }
        Update: {
          city_id?: string | null
          created_at?: string
          created_by?: string | null
          eligibility?: string
          ends_at?: string
          id?: string
          is_active?: boolean
          name?: string
          name_mr?: string | null
          starts_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_events_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_prize_reminders: {
        Row: {
          draw_id: string
          kind: string
          sent_at: string
        }
        Insert: {
          draw_id: string
          kind: string
          sent_at?: string
        }
        Update: {
          draw_id?: string
          kind?: string
          sent_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_prize_reminders_draw_id_fkey"
            columns: ["draw_id"]
            isOneToOne: false
            referencedRelation: "spin_draws"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_prize_tokens: {
        Row: {
          claimed_at: string | null
          draw_id: string | null
          event_id: string
          id: number
          prize_id: string
        }
        Insert: {
          claimed_at?: string | null
          draw_id?: string | null
          event_id: string
          id?: number
          prize_id: string
        }
        Update: {
          claimed_at?: string | null
          draw_id?: string | null
          event_id?: string
          id?: number
          prize_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "spin_prize_tokens_prize_id_fkey"
            columns: ["prize_id"]
            isOneToOne: false
            referencedRelation: "spin_prizes"
            referencedColumns: ["id"]
          },
        ]
      }
      spin_prizes: {
        Row: {
          color: string
          coupon_id: string | null
          created_at: string
          event_id: string
          expires_at: string | null
          given: number
          icon: string | null
          id: string
          is_deleted: boolean
          is_fallback: boolean
          label: string
          label_mr: string | null
          max_discount: number | null
          min_order: number
          prize_type: string
          services: string[]
          sort_order: number
          stock_limit: number | null
          valid_days: number
          value: number
          weight: number
        }
        Insert: {
          color?: string
          coupon_id?: string | null
          created_at?: string
          event_id: string
          expires_at?: string | null
          given?: number
          icon?: string | null
          id?: string
          is_deleted?: boolean
          is_fallback?: boolean
          label: string
          label_mr?: string | null
          max_discount?: number | null
          min_order?: number
          prize_type: string
          services?: string[]
          sort_order?: number
          stock_limit?: number | null
          valid_days?: number
          value?: number
          weight?: number
        }
        Update: {
          color?: string
          coupon_id?: string | null
          created_at?: string
          event_id?: string
          expires_at?: string | null
          given?: number
          icon?: string | null
          id?: string
          is_deleted?: boolean
          is_fallback?: boolean
          label?: string
          label_mr?: string | null
          max_discount?: number | null
          min_order?: number
          prize_type?: string
          services?: string[]
          sort_order?: number
          stock_limit?: number | null
          valid_days?: number
          value?: number
          weight?: number
        }
        Relationships: [
          {
            foreignKeyName: "spin_prizes_coupon_id_fkey"
            columns: ["coupon_id"]
            isOneToOne: false
            referencedRelation: "coupons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spin_prizes_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "spin_events"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsored_slots: {
        Row: {
          category_id: string | null
          city_id: string | null
          created_at: string
          ends_at: string | null
          id: string
          is_active: boolean
          position: number
          service_type: string
          starts_at: string | null
          store_category_id: string | null
          store_id: string
        }
        Insert: {
          category_id?: string | null
          city_id?: string | null
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          position: number
          service_type: string
          starts_at?: string | null
          store_category_id?: string | null
          store_id: string
        }
        Update: {
          category_id?: string | null
          city_id?: string | null
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          position?: number
          service_type?: string
          starts_at?: string | null
          store_category_id?: string | null
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsored_slots_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sponsored_slots_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sponsored_slots_store_category_id_fkey"
            columns: ["store_category_id"]
            isOneToOne: false
            referencedRelation: "store_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sponsored_slots_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sponsored_slots_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_city_access: {
        Row: {
          city_id: string
          created_at: string
          created_by: string | null
          staff_user_id: string
        }
        Insert: {
          city_id: string
          created_at?: string
          created_by?: string | null
          staff_user_id: string
        }
        Update: {
          city_id?: string
          created_at?: string
          created_by?: string | null
          staff_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_city_access_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_city_access_staff_user_id_fkey"
            columns: ["staff_user_id"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_login_otps: {
        Row: {
          attempts: number
          code_hash: string
          created_at: string
          expires_at: string
          phone: string
          sent_count: number
          window_start: string
        }
        Insert: {
          attempts?: number
          code_hash: string
          created_at?: string
          expires_at: string
          phone: string
          sent_count?: number
          window_start?: string
        }
        Update: {
          attempts?: number
          code_hash?: string
          created_at?: string
          expires_at?: string
          phone?: string
          sent_count?: number
          window_start?: string
        }
        Relationships: []
      }
      staff_notification_state: {
        Row: {
          auth_user_id: string
          created_at: string
          dismissed_at: string | null
          notification_id: string
          read_at: string | null
          updated_at: string
        }
        Insert: {
          auth_user_id: string
          created_at?: string
          dismissed_at?: string | null
          notification_id: string
          read_at?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string
          created_at?: string
          dismissed_at?: string | null
          notification_id?: string
          read_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_notification_state_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "staff_notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_notifications: {
        Row: {
          created_at: string
          detail: string | null
          dismissed_at: string | null
          event_at: string
          id: string
          kind: string
          notif_key: string
          read_at: string | null
          target: string
          target_id: string | null
          title: string
        }
        Insert: {
          created_at?: string
          detail?: string | null
          dismissed_at?: string | null
          event_at?: string
          id?: string
          kind: string
          notif_key: string
          read_at?: string | null
          target?: string
          target_id?: string | null
          title: string
        }
        Update: {
          created_at?: string
          detail?: string | null
          dismissed_at?: string | null
          event_at?: string
          id?: string
          kind?: string
          notif_key?: string
          read_at?: string | null
          target?: string
          target_id?: string | null
          title?: string
        }
        Relationships: []
      }
      staff_user_zones: {
        Row: {
          created_at: string
          id: string
          staff_user_id: string
          zone_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          staff_user_id: string
          zone_id: string
        }
        Update: {
          created_at?: string
          id?: string
          staff_user_id?: string
          zone_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_user_zones_staff_user_id_fkey"
            columns: ["staff_user_id"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staff_user_zones_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      staff_users: {
        Row: {
          auth_user_id: string
          created_at: string
          email: string
          id: string
          last_login_at: string | null
          name: string
          phone: string | null
          role: string
          status: string
          zone_id: string | null
        }
        Insert: {
          auth_user_id: string
          created_at?: string
          email: string
          id?: string
          last_login_at?: string | null
          name: string
          phone?: string | null
          role: string
          status?: string
          zone_id?: string | null
        }
        Update: {
          auth_user_id?: string
          created_at?: string
          email?: string
          id?: string
          last_login_at?: string | null
          name?: string
          phone?: string | null
          role?: string
          status?: string
          zone_id?: string | null
        }
        Relationships: []
      }
      staff_view_city: {
        Row: {
          auth_user_id: string
          city_id: string | null
          updated_at: string
        }
        Insert: {
          auth_user_id: string
          city_id?: string | null
          updated_at?: string
        }
        Update: {
          auth_user_id?: string
          city_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "staff_view_city_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      store_categories: {
        Row: {
          city_id: string | null
          icon: string | null
          icon_url: string | null
          id: string
          image_path: string | null
          is_active: boolean
          is_other: boolean
          name: string
          name_mr: string | null
          rank: number
          segment_id: string
          slug: string
          sort_order: number
          updated_at: string
        }
        Insert: {
          city_id?: string | null
          icon?: string | null
          icon_url?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          is_other?: boolean
          name: string
          name_mr?: string | null
          rank?: number
          segment_id: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          city_id?: string | null
          icon?: string | null
          icon_url?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          is_other?: boolean
          name?: string
          name_mr?: string | null
          rank?: number
          segment_id?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_categories_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_categories_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
      store_category_order: {
        Row: {
          category_id: string
          sort_order: number
          store_id: string
        }
        Insert: {
          category_id: string
          sort_order?: number
          store_id: string
        }
        Update: {
          category_id?: string
          sort_order?: number
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_category_order_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "catalog_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_category_order_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_category_order_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_ratings: {
        Row: {
          comment: string | null
          created_at: string
          customer_id: string
          id: string
          order_id: string
          rating: number
          store_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          customer_id: string
          id?: string
          order_id: string
          rating: number
          store_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          order_id?: string
          rating?: number
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_ratings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "merchant_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_ratings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "store_revenue_report"
            referencedColumns: ["order_id"]
          },
          {
            foreignKeyName: "store_ratings_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "store_ratings_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      suggestion_remarks: {
        Row: {
          created_at: string
          id: string
          new_status_id: string | null
          old_status_id: string | null
          remark: string
          staff_id: string | null
          suggestion_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          new_status_id?: string | null
          old_status_id?: string | null
          remark: string
          staff_id?: string | null
          suggestion_id: string
        }
        Update: {
          created_at?: string
          id?: string
          new_status_id?: string | null
          old_status_id?: string | null
          remark?: string
          staff_id?: string | null
          suggestion_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "suggestion_remarks_new_status_id_fkey"
            columns: ["new_status_id"]
            isOneToOne: false
            referencedRelation: "suggestion_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suggestion_remarks_old_status_id_fkey"
            columns: ["old_status_id"]
            isOneToOne: false
            referencedRelation: "suggestion_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suggestion_remarks_staff_id_fkey"
            columns: ["staff_id"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suggestion_remarks_suggestion_id_fkey"
            columns: ["suggestion_id"]
            isOneToOne: false
            referencedRelation: "suggestions"
            referencedColumns: ["id"]
          },
        ]
      }
      suggestion_statuses: {
        Row: {
          active: boolean
          color: string
          created_at: string
          customer_label_en: string
          customer_label_mr: string
          id: string
          is_final: boolean
          key: string
          label: string
          notify_customer: boolean
          notify_message: string | null
          sort_order: number
          updated_at: string
        }
        Insert: {
          active?: boolean
          color?: string
          created_at?: string
          customer_label_en: string
          customer_label_mr?: string
          id?: string
          is_final?: boolean
          key: string
          label: string
          notify_customer?: boolean
          notify_message?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          color?: string
          created_at?: string
          customer_label_en?: string
          customer_label_mr?: string
          id?: string
          is_final?: boolean
          key?: string
          label?: string
          notify_customer?: boolean
          notify_message?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      suggestions: {
        Row: {
          archived: boolean
          assigned_to: string | null
          category: string
          created_at: string
          created_by: string | null
          final_at: string | null
          id: string
          name: string | null
          phone: string | null
          photo_path: string | null
          priority: string
          source: string
          status_id: string | null
          text: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          archived?: boolean
          assigned_to?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          final_at?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          photo_path?: string | null
          priority?: string
          source?: string
          status_id?: string | null
          text: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          archived?: boolean
          assigned_to?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          final_at?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          photo_path?: string | null
          priority?: string
          source?: string
          status_id?: string | null
          text?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "suggestions_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "suggestions_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "suggestion_statuses"
            referencedColumns: ["id"]
          },
        ]
      }
      support_inquiries: {
        Row: {
          contact: string
          created_at: string
          id: string
          message: string
          name: string
          status: string
        }
        Insert: {
          contact: string
          created_at?: string
          id?: string
          message: string
          name: string
          status?: string
        }
        Update: {
          contact?: string
          created_at?: string
          id?: string
          message?: string
          name?: string
          status?: string
        }
        Relationships: []
      }
      support_quick_replies: {
        Row: {
          body: string
          created_at: string
          id: string
          sort_order: number
          title: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          sort_order?: number
          title: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      support_ticket_messages: {
        Row: {
          attachment_url: string | null
          body: string
          created_at: string
          id: string
          is_internal: boolean
          seen_at: string | null
          sender_id: string | null
          sender_type: string
          ticket_id: string
        }
        Insert: {
          attachment_url?: string | null
          body: string
          created_at?: string
          id?: string
          is_internal?: boolean
          seen_at?: string | null
          sender_id?: string | null
          sender_type: string
          ticket_id: string
        }
        Update: {
          attachment_url?: string | null
          body?: string
          created_at?: string
          id?: string
          is_internal?: boolean
          seen_at?: string | null
          sender_id?: string | null
          sender_type?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assigned_staff_id: string | null
          booking_id: string | null
          category: string
          city_id: string | null
          created_at: string
          id: string
          internal_note: string | null
          last_message_at: string
          message: string
          resolution_outcome: string | null
          resolution_summary: string | null
          resolved_at: string | null
          resolved_by: string | null
          source: string
          status: string
          subject: string | null
          unread_for_customer: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          assigned_staff_id?: string | null
          booking_id?: string | null
          category?: string
          city_id?: string | null
          created_at?: string
          id?: string
          internal_note?: string | null
          last_message_at?: string
          message: string
          resolution_outcome?: string | null
          resolution_summary?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          source?: string
          status?: string
          subject?: string | null
          unread_for_customer?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_staff_id?: string | null
          booking_id?: string | null
          category?: string
          city_id?: string | null
          created_at?: string
          id?: string
          internal_note?: string | null
          last_message_at?: string
          message?: string
          resolution_outcome?: string | null
          resolution_summary?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          source?: string
          status?: string
          subject?: string | null
          unread_for_customer?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_tickets_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_tickets_resolved_by_fkey"
            columns: ["resolved_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      task_types: {
        Row: {
          created_at: string
          description: string | null
          exclusions: string[]
          id: string
          image_url: string | null
          inclusions: string[]
          is_active: boolean
          name: string
          rank: number
          slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          exclusions?: string[]
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          name: string
          rank?: number
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          exclusions?: string[]
          id?: string
          image_url?: string | null
          inclusions?: string[]
          is_active?: boolean
          name?: string
          rank?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      tax_settings: {
        Row: {
          is_active: boolean
          key: string
          label: string
          rate_pct: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          is_active?: boolean
          key: string
          label: string
          rate_pct?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          is_active?: boolean
          key?: string
          label?: string
          rate_pct?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      users: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          deleted_at: string | null
          email: string | null
          full_name: string | null
          id: string
          notification_preferences: Json
          offer_notifications: boolean
          phone: string | null
          pin_hash: string | null
          preferred_language: string
          referral_code: string | null
          referral_count: number | null
          referred_by: string | null
          successful_referrals: number | null
          total_coins_earned: number | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          notification_preferences?: Json
          offer_notifications?: boolean
          phone?: string | null
          pin_hash?: string | null
          preferred_language?: string
          referral_code?: string | null
          referral_count?: number | null
          referred_by?: string | null
          successful_referrals?: number | null
          total_coins_earned?: number | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          deleted_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          notification_preferences?: Json
          offer_notifications?: boolean
          phone?: string | null
          pin_hash?: string | null
          preferred_language?: string
          referral_code?: string | null
          referral_count?: number | null
          referred_by?: string | null
          successful_referrals?: number | null
          total_coins_earned?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      vehicle_lead_notes: {
        Row: {
          author_id: string | null
          author_name: string | null
          created_at: string
          id: string
          lead_id: string
          note: string
        }
        Insert: {
          author_id?: string | null
          author_name?: string | null
          created_at?: string
          id?: string
          lead_id: string
          note: string
        }
        Update: {
          author_id?: string | null
          author_name?: string | null
          created_at?: string
          id?: string
          lead_id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_lead_notes_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "vehicle_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicle_leads: {
        Row: {
          assigned_to: string | null
          created_at: string
          id: string
          next_followup_date: string | null
          renewed_at: string | null
          status: string
          updated_at: string
          vehicle_id: string
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          next_followup_date?: string | null
          renewed_at?: string | null
          status?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          id?: string
          next_followup_date?: string | null
          renewed_at?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicle_leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicle_leads_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: true
            referencedRelation: "vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      vehicles: {
        Row: {
          archived: boolean
          booking_id: string | null
          consent_reminder: boolean
          created_at: string
          created_by: string | null
          customer_name: string
          customer_phone: string
          expert_id: string | null
          id: string
          insurance_expiry: string | null
          insurer: string | null
          make_model: string | null
          photos: string[]
          puc_expiry: string | null
          reg_number: string
          source: string
          updated_at: string
          user_id: string | null
          vehicle_type: string
        }
        Insert: {
          archived?: boolean
          booking_id?: string | null
          consent_reminder?: boolean
          created_at?: string
          created_by?: string | null
          customer_name: string
          customer_phone: string
          expert_id?: string | null
          id?: string
          insurance_expiry?: string | null
          insurer?: string | null
          make_model?: string | null
          photos?: string[]
          puc_expiry?: string | null
          reg_number: string
          source?: string
          updated_at?: string
          user_id?: string | null
          vehicle_type: string
        }
        Update: {
          archived?: boolean
          booking_id?: string | null
          consent_reminder?: boolean
          created_at?: string
          created_by?: string | null
          customer_name?: string
          customer_phone?: string
          expert_id?: string | null
          id?: string
          insurance_expiry?: string | null
          insurer?: string | null
          make_model?: string | null
          photos?: string[]
          puc_expiry?: string | null
          reg_number?: string
          source?: string
          updated_at?: string
          user_id?: string | null
          vehicle_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "vehicles_booking_id_fkey"
            columns: ["booking_id"]
            isOneToOne: false
            referencedRelation: "bookings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vehicles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      vendor_subscriptions: {
        Row: {
          amount: number
          auto_renew: boolean
          billing_cycle: string
          category: string
          created_at: string
          id: string
          name: string
          next_due_date: string
          payment_method_label: string | null
          status: string
          updated_at: string
          vendor: string | null
        }
        Insert: {
          amount?: number
          auto_renew?: boolean
          billing_cycle?: string
          category?: string
          created_at?: string
          id?: string
          name: string
          next_due_date?: string
          payment_method_label?: string | null
          status?: string
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          auto_renew?: boolean
          billing_cycle?: string
          category?: string
          created_at?: string
          id?: string
          name?: string
          next_due_date?: string
          payment_method_label?: string | null
          status?: string
          updated_at?: string
          vendor?: string | null
        }
        Relationships: []
      }
      wa_broadcast_recipients: {
        Row: {
          booked_at: string | null
          booking_id: string | null
          broadcast_id: string
          claimed_at: string | null
          customer_id: string | null
          error: string | null
          id: string
          name: string | null
          phone: string
          sent_at: string | null
          status: string
        }
        Insert: {
          booked_at?: string | null
          booking_id?: string | null
          broadcast_id: string
          claimed_at?: string | null
          customer_id?: string | null
          error?: string | null
          id?: string
          name?: string | null
          phone: string
          sent_at?: string | null
          status?: string
        }
        Update: {
          booked_at?: string | null
          booking_id?: string | null
          broadcast_id?: string
          claimed_at?: string | null
          customer_id?: string | null
          error?: string | null
          id?: string
          name?: string | null
          phone?: string
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "wa_broadcast_recipients_broadcast_id_fkey"
            columns: ["broadcast_id"]
            isOneToOne: false
            referencedRelation: "wa_broadcasts"
            referencedColumns: ["id"]
          },
        ]
      }
      wa_broadcasts: {
        Row: {
          campaign_name: string
          created_at: string
          created_by: string | null
          failed: number
          id: string
          include_all_customers: boolean
          is_test: boolean
          link_code: string | null
          media_filename: string | null
          media_url: string | null
          params: Json
          sent: number
          status: string
          total: number
        }
        Insert: {
          campaign_name: string
          created_at?: string
          created_by?: string | null
          failed?: number
          id?: string
          include_all_customers?: boolean
          is_test?: boolean
          link_code?: string | null
          media_filename?: string | null
          media_url?: string | null
          params?: Json
          sent?: number
          status?: string
          total?: number
        }
        Update: {
          campaign_name?: string
          created_at?: string
          created_by?: string | null
          failed?: number
          id?: string
          include_all_customers?: boolean
          is_test?: boolean
          link_code?: string | null
          media_filename?: string | null
          media_url?: string | null
          params?: Json
          sent?: number
          status?: string
          total?: number
        }
        Relationships: []
      }
      wa_link_clicks: {
        Row: {
          clicked_at: string
          id: string
          link_code: string
          user_agent: string | null
        }
        Insert: {
          clicked_at?: string
          id?: string
          link_code: string
          user_agent?: string | null
        }
        Update: {
          clicked_at?: string
          id?: string
          link_code?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      waitlist_notify_events: {
        Row: {
          channel: string
          city: string | null
          created_at: string
          expert_id: string | null
          id: string
          payload: Json
          segment_id: string | null
          waitlist_id: string
          whatsapp_status: string
        }
        Insert: {
          channel?: string
          city?: string | null
          created_at?: string
          expert_id?: string | null
          id?: string
          payload?: Json
          segment_id?: string | null
          waitlist_id: string
          whatsapp_status?: string
        }
        Update: {
          channel?: string
          city?: string | null
          created_at?: string
          expert_id?: string | null
          id?: string
          payload?: Json
          segment_id?: string | null
          waitlist_id?: string
          whatsapp_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "waitlist_notify_events_expert_id_fkey"
            columns: ["expert_id"]
            isOneToOne: false
            referencedRelation: "experts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "waitlist_notify_events_waitlist_id_fkey"
            columns: ["waitlist_id"]
            isOneToOne: false
            referencedRelation: "waitlist_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      waitlist_requests: {
        Row: {
          address_text: string | null
          area: string | null
          city: string | null
          created_at: string
          id: string
          latitude: number | null
          longitude: number | null
          notified_at: string | null
          notify_count: number
          phone: string | null
          segment_id: string | null
          services: string[]
          source: string
          status: string
          user_id: string | null
        }
        Insert: {
          address_text?: string | null
          area?: string | null
          city?: string | null
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          notified_at?: string | null
          notify_count?: number
          phone?: string | null
          segment_id?: string | null
          services?: string[]
          source?: string
          status?: string
          user_id?: string | null
        }
        Update: {
          address_text?: string | null
          area?: string | null
          city?: string | null
          created_at?: string
          id?: string
          latitude?: number | null
          longitude?: number | null
          notified_at?: string | null
          notify_count?: number
          phone?: string | null
          segment_id?: string | null
          services?: string[]
          source?: string
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "waitlist_requests_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "waitlist_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      waitlist_wanted_names: {
        Row: {
          city: string
          created_at: string
          id: string
          name: string
          norm_key: string
          request_id: string
          service: string
        }
        Insert: {
          city: string
          created_at?: string
          id?: string
          name: string
          norm_key: string
          request_id: string
          service: string
        }
        Update: {
          city?: string
          created_at?: string
          id?: string
          name?: string
          norm_key?: string
          request_id?: string
          service?: string
        }
        Relationships: [
          {
            foreignKeyName: "waitlist_wanted_names_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "waitlist_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_bonus_rules: {
        Row: {
          bonus_type: string
          bonus_value: number
          created_at: string
          ends_at: string | null
          id: string
          is_active: boolean
          max_bonus: number | null
          min_topup: number
          name: string
          starts_at: string | null
          updated_at: string
          validity_days: number
        }
        Insert: {
          bonus_type?: string
          bonus_value?: number
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_bonus?: number | null
          min_topup?: number
          name: string
          starts_at?: string | null
          updated_at?: string
          validity_days?: number
        }
        Update: {
          bonus_type?: string
          bonus_value?: number
          created_at?: string
          ends_at?: string | null
          id?: string
          is_active?: boolean
          max_bonus?: number | null
          min_topup?: number
          name?: string
          starts_at?: string | null
          updated_at?: string
          validity_days?: number
        }
        Relationships: []
      }
      wallet_expiry_reminders: {
        Row: {
          amount: number
          created_at: string
          days_before: number
          expires_on: string
          id: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          days_before: number
          expires_on: string
          id?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          days_before?: number
          expires_on?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_ledger: {
        Row: {
          adjustment_date: string | null
          amount: number
          created_at: string
          created_by: string | null
          effective_at: string | null
          id: string
          owner_id: string
          owner_type: string
          pnl_expense_category: string | null
          pnl_tag: string | null
          reason: string
          type: string
          wallet_type: string
        }
        Insert: {
          adjustment_date?: string | null
          amount: number
          created_at?: string
          created_by?: string | null
          effective_at?: string | null
          id?: string
          owner_id: string
          owner_type: string
          pnl_expense_category?: string | null
          pnl_tag?: string | null
          reason: string
          type: string
          wallet_type?: string
        }
        Update: {
          adjustment_date?: string | null
          amount?: number
          created_at?: string
          created_by?: string | null
          effective_at?: string | null
          id?: string
          owner_id?: string
          owner_type?: string
          pnl_expense_category?: string | null
          pnl_tag?: string | null
          reason?: string
          type?: string
          wallet_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "wallet_ledger_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "staff_users"
            referencedColumns: ["id"]
          },
        ]
      }
      wallet_migration_log: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          kind: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          kind: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          kind?: string
          user_id?: string | null
        }
        Relationships: []
      }
      wallet_topups: {
        Row: {
          amount: number
          bonus_rule_id: string | null
          created_at: string
          id: string
          paid_at: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          status: string
          user_id: string
        }
        Insert: {
          amount: number
          bonus_rule_id?: string | null
          created_at?: string
          id?: string
          paid_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          status?: string
          user_id: string
        }
        Update: {
          amount?: number
          bonus_rule_id?: string | null
          created_at?: string
          id?: string
          paid_at?: string | null
          razorpay_order_id?: string | null
          razorpay_payment_id?: string | null
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string
          id: string
          type: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description: string
          id?: string
          type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string
          id?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      zone_draft_cells: {
        Row: {
          city_id: string
          colour: string
          created_at: string
          geom: unknown
          id: string
          is_off: boolean
          live_zone_id: string | null
          name: string
          off_by: string | null
          off_reason: string | null
          off_until: string | null
          updated_at: string
        }
        Insert: {
          city_id: string
          colour?: string
          created_at?: string
          geom: unknown
          id?: string
          is_off?: boolean
          live_zone_id?: string | null
          name: string
          off_by?: string | null
          off_reason?: string | null
          off_until?: string | null
          updated_at?: string
        }
        Update: {
          city_id?: string
          colour?: string
          created_at?: string
          geom?: unknown
          id?: string
          is_off?: boolean
          live_zone_id?: string | null
          name?: string
          off_by?: string | null
          off_reason?: string | null
          off_until?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "zone_draft_cells_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zone_draft_cells_live_zone_id_fkey"
            columns: ["live_zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      zone_draft_history: {
        Row: {
          actor: string | null
          city_id: string
          created_at: string
          id: number
          op: string
          snapshot: Json
        }
        Insert: {
          actor?: string | null
          city_id: string
          created_at?: string
          id?: number
          op: string
          snapshot: Json
        }
        Update: {
          actor?: string | null
          city_id?: string
          created_at?: string
          id?: number
          op?: string
          snapshot?: Json
        }
        Relationships: [
          {
            foreignKeyName: "zone_draft_history_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
        ]
      }
      zones: {
        Row: {
          boundary: Json
          city: string
          city_id: string | null
          colour: string | null
          created_at: string
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          expert_share_pct: number
          geom: unknown
          id: string
          is_active: boolean
          is_off: boolean
          name: string
          off_by: string | null
          off_reason: string | null
          off_until: string | null
          outer_pocket_fee: number
          outer_pockets: Json
          segment_id: string
          status: string
          travel_fee: number
          travel_fee_services: string[]
          version: number
          zone_type: string
        }
        Insert: {
          boundary: Json
          city: string
          city_id?: string | null
          colour?: string | null
          created_at?: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          expert_share_pct?: number
          geom?: unknown
          id?: string
          is_active?: boolean
          is_off?: boolean
          name: string
          off_by?: string | null
          off_reason?: string | null
          off_until?: string | null
          outer_pocket_fee?: number
          outer_pockets?: Json
          segment_id: string
          status?: string
          travel_fee?: number
          travel_fee_services?: string[]
          version?: number
          zone_type?: string
        }
        Update: {
          boundary?: Json
          city?: string
          city_id?: string | null
          colour?: string | null
          created_at?: string
          delete_reason?: string | null
          deleted_at?: string | null
          deleted_by?: string | null
          expert_share_pct?: number
          geom?: unknown
          id?: string
          is_active?: boolean
          is_off?: boolean
          name?: string
          off_by?: string | null
          off_reason?: string | null
          off_until?: string | null
          outer_pocket_fee?: number
          outer_pockets?: Json
          segment_id?: string
          status?: string
          travel_fee?: number
          travel_fee_services?: string[]
          version?: number
          zone_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "zones_city_id_fkey"
            columns: ["city_id"]
            isOneToOne: false
            referencedRelation: "cities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zones_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      public_products: {
        Row: {
          description: string | null
          id: string | null
          in_stock: boolean | null
          merchant_id: string | null
          mrp: number | null
          name: string | null
          photo_url: string | null
          price: number | null
          product_category: string | null
          unit: string | null
        }
        Relationships: [
          {
            foreignKeyName: "products_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
      public_stores: {
        Row: {
          category_name: string | null
          category_slug: string | null
          id: string | null
          is_accepting_orders: boolean | null
          is_open_now: boolean | null
          lat: number | null
          lng: number | null
          photo_url: string | null
          rating: number | null
          short_address: string | null
          store_category_id: string | null
          store_name: string | null
          store_slug: string | null
          zone_id: string | null
        }
        Relationships: [
          {
            foreignKeyName: "merchants_store_category_id_fkey"
            columns: ["store_category_id"]
            isOneToOne: false
            referencedRelation: "store_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchants_zone_id_fkey"
            columns: ["zone_id"]
            isOneToOne: false
            referencedRelation: "zones"
            referencedColumns: ["id"]
          },
        ]
      }
      store_revenue_report: {
        Row: {
          commission_gst_tax: number | null
          commission_pct: number | null
          customer_paid: number | null
          delivered_at: string | null
          delivery_fee: number | null
          delivery_gst_tax: number | null
          delivery_platform_fee_revenue: number | null
          items_total: number | null
          merchant_id: string | null
          merchant_payable: number | null
          order_id: string | null
          order_number: string | null
          platform_commission_revenue: number | null
          platform_revenue_ex_tax: number | null
          status: string | null
          total_tax_collected: number | null
        }
        Insert: {
          commission_gst_tax?: number | null
          commission_pct?: number | null
          customer_paid?: number | null
          delivered_at?: string | null
          delivery_fee?: number | null
          delivery_gst_tax?: never
          delivery_platform_fee_revenue?: never
          items_total?: number | null
          merchant_id?: string | null
          merchant_payable?: number | null
          order_id?: string | null
          order_number?: string | null
          platform_commission_revenue?: number | null
          platform_revenue_ex_tax?: never
          status?: string | null
          total_tax_collected?: never
        }
        Update: {
          commission_gst_tax?: number | null
          commission_pct?: number | null
          customer_paid?: number | null
          delivered_at?: string | null
          delivery_fee?: number | null
          delivery_gst_tax?: never
          delivery_platform_fee_revenue?: never
          items_total?: number | null
          merchant_id?: string | null
          merchant_payable?: number | null
          order_id?: string | null
          order_number?: string | null
          platform_commission_revenue?: number | null
          platform_revenue_ex_tax?: never
          status?: string | null
          total_tax_collected?: never
        }
        Relationships: [
          {
            foreignKeyName: "merchant_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merchant_orders_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "public_stores"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      _send_action_otp: { Args: { _digits: string }; Returns: undefined }
      admin_alert_claim_batch: {
        Args: { _limit?: number }
        Returns: {
          attempts: number
          id: string
          order_id: string
          order_type: string
          v_amount: string
          v_customer: string
          v_order: string
          v_time: string
        }[]
      }
      admin_alert_clean: { Args: { _v: string }; Returns: string }
      admin_alert_dispatch: { Args: never; Returns: undefined }
      admin_alert_enabled: { Args: { _key: string }; Returns: boolean }
      admin_alert_enqueue: {
        Args: {
          _amount: number
          _customer: string
          _order: string
          _order_id: string
          _order_type: string
          _time: string
        }
        Returns: undefined
      }
      admin_alert_mark: {
        Args: { _error?: string; _id: string; _ok: boolean }
        Returns: undefined
      }
      admin_alert_verify_job_secret: {
        Args: { _secret: string }
        Returns: boolean
      }
      admin_decide_bank_change: {
        Args: { _approve: boolean; _reason?: string; _request_id: string }
        Returns: undefined
      }
      admin_decide_category_suggestion: {
        Args: {
          _approve: boolean
          _category_id?: string
          _id: string
          _new_name?: string
          _reason?: string
        }
        Returns: Json
      }
      admin_decide_location_change: {
        Args: { _approve: boolean; _reason?: string; _request_id: string }
        Returns: undefined
      }
      advance_booking_status: {
        Args: { _booking_id: string; _new_status: string }
        Returns: undefined
      }
      agreement_issue: {
        Args: {
          _by?: string
          _party_id: string
          _party_type: string
          _reaccept?: boolean
          _type: string
        }
        Returns: string
      }
      agreement_render: {
        Args: { _body: string; _vals: Json }
        Returns: string
      }
      agreement_values: {
        Args: { _party_id: string; _party_type: string }
        Returns: Json
      }
      ap_check_assign: {
        Args: { _booking_id: string; _expert_id: string }
        Returns: undefined
      }
      ap_list_expert_applications: { Args: { _status?: string }; Returns: Json }
      ap_my_earnings: { Args: never; Returns: Json }
      ap_require_booking: {
        Args: { _booking_id: string }
        Returns: {
          address_id: string | null
          arrived_at: string | null
          assigned_expert_id: string | null
          booking_lat: number | null
          booking_lng: number | null
          booking_number: string | null
          broadcast_started_at: string | null
          cancellation_fee: number | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          city_id: string | null
          commission_rule_id: string | null
          coupon_code: string | null
          coupon_id: string | null
          created_at: string | null
          current_search_radius_km: number | null
          customer_note: string | null
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          discount_amount: number
          dispatch_alert_sent: boolean
          dispatch_exhausted_at: string | null
          end_otp: string | null
          expert_assigned_at: string | null
          expert_payout_batch_id: string | null
          expert_slot_reminder_sent: boolean
          gst_amount: number
          gst_percent: number
          id: string
          is_training: boolean
          last_rebroadcast_at: string | null
          no_expert_alert_sent: boolean
          on_the_way_at: string | null
          onway_alert_sent: boolean
          outside_zone: boolean
          paid_at: string | null
          partner_payout_batch_id: string | null
          price: number
          price_option_id: string | null
          rating: number | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          refund_amount: number | null
          refund_attempts: number
          refund_destination: string | null
          refund_error: string | null
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_status: string | null
          refund_wallet_amount: number | null
          reminder_sent: boolean
          review_text: string | null
          scheduled_date: string | null
          scheduled_reminder_sent: boolean
          scheduled_time_slot: string | null
          service_category_id: string | null
          service_duration_minutes: number
          service_end_at: string | null
          service_label: string
          slot_type: string
          snapshot_expert_payout: number | null
          snapshot_hourly_rate: number | null
          snapshot_hq_share: number | null
          snapshot_partner_payout: number | null
          solar_payout_percent: number | null
          solar_system_kw: number | null
          staff_note: string | null
          start_otp: string | null
          started_at: string | null
          status: string
          total_amount: number
          training_expert_ids: string[]
          travel_expert_share_pct: number | null
          travel_fee: number
          travel_fee_gst: number
          updated_at: string | null
          user_id: string | null
          zone_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      app_agreement_accept: {
        Args: {
          _agreement_id: string
          _device?: string
          _ip?: string
          _otp: string
        }
        Returns: Json
      }
      app_agreement_request_otp: {
        Args: { _agreement_id: string }
        Returns: Json
      }
      app_auto_cancel_minutes: {
        Args: { _city_id?: string; _service_key: string }
        Returns: number
      }
      app_book_now_allowed: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      app_booking_quote: {
        Args: { _city_id: string; _price_option_id: string }
        Returns: Json
      }
      app_cancel_booking: {
        Args: { _booking_id: string; _destination?: string }
        Returns: Json
      }
      app_cancel_quote: { Args: { _booking_id: string }; Returns: Json }
      app_cancellation_policy: {
        Args: { _city_id?: string; _service_key: string }
        Returns: Json
      }
      app_catalog_url: { Args: { _p: string }; Returns: string }
      app_categories: {
        Args: { _city_id?: string; _kind: string }
        Returns: Json
      }
      app_change_booking_address: {
        Args: { _address_id: string; _booking_id: string }
        Returns: Json
      }
      app_checkout_coupons: {
        Args: {
          _base_amount: number
          _category_id?: string
          _duration_minutes?: number
        }
        Returns: Json
      }
      app_city_for_location: {
        Args: { _lat: number; _lng: number }
        Returns: string
      }
      app_city_price_options: { Args: { _city_id: string }; Returns: Json }
      app_clean_media: { Args: { _city?: string }; Returns: Json }
      app_commerce_home: {
        Args: {
          _category_id?: string
          _city_id: string
          _lat?: number
          _lng?: number
          _service_key: string
        }
        Returns: Json
      }
      app_commerce_search: {
        Args: {
          _city_id: string
          _lat?: number
          _lng?: number
          _q: string
          _service_key: string
        }
        Returns: Json
      }
      app_create_booking_wallet: { Args: { _payload: Json }; Returns: Json }
      app_demand_add_names: {
        Args: { _names: string[]; _request_id: string }
        Returns: Json
      }
      app_demand_name_suggestions: {
        Args: { _city: string; _q?: string; _service: string }
        Returns: Json
      }
      app_expert_application_agreements: { Args: never; Returns: Json }
      app_expert_application_get: { Args: never; Returns: Json }
      app_expert_application_save: {
        Args: { _patch: Json; _step?: number }
        Returns: Json
      }
      app_expert_application_submit: { Args: never; Returns: Json }
      app_fully_booked_slots: {
        Args: {
          _city_id: string
          _from: string
          _service_key: string
          _to: string
        }
        Returns: Json
      }
      app_item_card: { Args: { _p: string }; Returns: Json }
      app_item_live: { Args: { _p: string }; Returns: boolean }
      app_launch_progress: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      app_list_banners: {
        Args: { _city_id: string; _tab: string }
        Returns: Json
      }
      app_merchant_issue_signup_agreement: { Args: never; Returns: string }
      app_merchant_onboarding_state: { Args: never; Returns: Json }
      app_my_agreements: { Args: never; Returns: Json }
      app_my_spin_prizes: { Args: never; Returns: Json }
      app_ops_value: { Args: { _city: string; _key: string }; Returns: string }
      app_order_again: { Args: { _service_key: string }; Returns: Json }
      app_service_content: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      app_service_hours: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      app_set_offer_notifications: { Args: { _on: boolean }; Returns: Json }
      app_solar_quote: {
        Args: { _city_id: string; _system_kw: number }
        Returns: Json
      }
      app_spin: {
        Args: { _device_id: string; _event_id: string; _request_id: string }
        Returns: Json
      }
      app_spin_event: { Args: { _city_id?: string }; Returns: Json }
      app_spin_prize_redeem: { Args: { _draw_id: string }; Returns: Json }
      app_spin_prize_undo: { Args: { _draw_id: string }; Returns: Json }
      app_spin_status: {
        Args: { _device_id: string; _event_id: string }
        Returns: Json
      }
      app_store_cancel_order: {
        Args: { _destination?: string; _order_id: string; _reason?: string }
        Returns: Json
      }
      app_store_cancel_quote: { Args: { _order_id: string }; Returns: Json }
      app_store_card: {
        Args: { _lat: number; _lng: number; _m: string }
        Returns: Json
      }
      app_store_is_open: {
        Args: { _at?: string; _m: string }
        Returns: boolean
      }
      app_store_live: { Args: { _m: string }; Returns: boolean }
      app_store_next_open: { Args: { _m: string }; Returns: string }
      app_store_page: { Args: { _store_id: string }; Returns: Json }
      app_svc_key: { Args: { _k: string }; Returns: string }
      app_wallet_history: {
        Args: { _before?: string; _limit?: number }
        Returns: Json
      }
      app_wallet_summary: { Args: never; Returns: Json }
      app_zone_off_notify: {
        Args: {
          _lat: number
          _lng: number
          _phone?: string
          _services?: string[]
        }
        Returns: Json
      }
      app_zone_status: { Args: { _lat: number; _lng: number }; Returns: Json }
      apply_referral_code: { Args: { _code: string }; Returns: string }
      auto_cancel_minutes: {
        Args: { _city_id: string; _service_key: string }
        Returns: number
      }
      award_referral_milestones: { Args: { _user_id: string }; Returns: number }
      booking_auto_cancel_minutes: {
        Args: { _booking_id: string }
        Returns: number
      }
      booking_cancel_core: {
        Args: {
          _actor: string
          _actor_uid: string
          _booking_id: string
          _destination: string
          _mode: string
          _reason: string
        }
        Returns: Json
      }
      booking_capacity_group: {
        Args: { _category_id: string; _label: string }
        Returns: string
      }
      booking_dispatch_refund_job: { Args: never; Returns: undefined }
      booking_dispatch_release_due: { Args: never; Returns: number }
      booking_expert_mode_ok: {
        Args: { _booking_id: string; _expert_id: string }
        Returns: boolean
      }
      booking_get_expert_location: {
        Args: { p_booking_id: string }
        Returns: Json
      }
      booking_group_of: { Args: { _booking_id: string }; Returns: string }
      booking_gst_percent: { Args: { _category_id: string }; Returns: number }
      booking_journey_sweeper: { Args: never; Returns: number }
      booking_refund_split: {
        Args: { _booking_id: string; _mode?: string }
        Returns: Json
      }
      booking_total_expert_payout: {
        Args: { _booking_id: string }
        Returns: number
      }
      booking_travel_payout: { Args: { _booking_id: string }; Returns: number }
      booking_verify_job_secret: { Args: { _secret: string }; Returns: boolean }
      broadcast_booking_to_experts: {
        Args: { _booking_id: string; _radius?: number }
        Returns: number
      }
      business_audit: {
        Args: {
          _action: string
          _actor_label: string
          _after: Json
          _before: Json
          _id: string
          _table: string
        }
        Returns: undefined
      }
      business_batches_wake: { Args: never; Returns: undefined }
      business_cancel_order: {
        Args: { _actor_label?: string; _order_id: string; _reason?: string }
        Returns: undefined
      }
      business_cancel_trip: {
        Args: { _actor_label: string; _batch_id: string; _reason: string }
        Returns: Json
      }
      business_check_location: {
        Args: { _lat: number; _lng: number }
        Returns: undefined
      }
      business_claim_planning_batches: {
        Args: { _limit?: number }
        Returns: Json
      }
      business_claim_planning_runs: { Args: { _limit?: number }; Returns: Json }
      business_complete_run: {
        Args: {
          _error: string
          _method: string
          _run_id: string
          _skipped: string[]
          _total_km: number
        }
        Returns: Json
      }
      business_confirm_topup: {
        Args: {
          _amount_paid: number
          _payment_id: string
          _razorpay_order_id: string
        }
        Returns: boolean
      }
      business_create_order: {
        Args: {
          _actor_label?: string
          _description?: string
          _packet_count?: number
          _pickup_point_id?: string
          _receiver_id: string
          _reference_no?: string
        }
        Returns: string
      }
      business_create_orders_bulk: {
        Args: { _actor_label?: string; _orders: Json }
        Returns: Json
      }
      business_create_packet_orders: {
        Args: {
          _actor_label?: string
          _codes: string[]
          _entry_methods: string[]
          _merchant_id: string
          _pickup_point_id: string
          _receiver_id: string
        }
        Returns: Json
      }
      business_create_topup_intent: {
        Args: {
          _actor_label?: string
          _amount: number
          _razorpay_order_id: string
        }
        Returns: string
      }
      business_create_trip: {
        Args: {
          _distance_km: number
          _distance_source: string
          _receiver_order: string[]
          _run_id: string
          _trip_no: number
        }
        Returns: Json
      }
      business_create_trip_packets: {
        Args: { _batch_id: string; _cid: string }
        Returns: number
      }
      business_dispatch_now: { Args: { _actor_label?: string }; Returns: Json }
      business_finalize_batch: {
        Args: {
          _batch_id: string
          _distance_km: number
          _distance_source: string
          _receiver_order: string[]
        }
        Returns: Json
      }
      business_get_profile: { Args: never; Returns: Json }
      business_get_trip_otps: {
        Args: { _courier_order_id: string }
        Returns: Json
      }
      business_get_trip_rider: {
        Args: { _courier_order_id: string }
        Returns: Json
      }
      business_get_wallet: { Args: never; Returns: Json }
      business_group_and_batch: {
        Args: { _group_filter?: Json; _merchant_id: string; _trigger: string }
        Returns: Json
      }
      business_haversine_m: {
        Args: { _lat1: number; _lat2: number; _lng1: number; _lng2: number }
        Returns: number
      }
      business_left_behind_stats: {
        Args: { _date: string; _merchant_id: string }
        Returns: Json
      }
      business_next_trip_no: { Args: { _merchant_id: string }; Returns: number }
      business_notify: {
        Args: {
          _body: string
          _data?: Json
          _merchant_id: string
          _title: string
        }
        Returns: undefined
      }
      business_order_insert: {
        Args: {
          _actor_label: string
          _description: string
          _mid: string
          _packet_count: number
          _pickup_point_id: string
          _receiver_id: string
          _reference_no: string
        }
        Returns: string
      }
      business_order_proofs: { Args: { _order_id: string }; Returns: Json }
      business_phone10: { Args: { _p: string }; Returns: string }
      business_pickup_write: {
        Args: {
          _actor_label: string
          _address: string
          _contact_name: string
          _contact_phone: string
          _id: string
          _is_active: boolean
          _is_default: boolean
          _lat: number
          _lng: number
          _mid: string
          _name: string
        }
        Returns: string
      }
      business_proof_can_read: {
        Args: { _merchant_id: string }
        Returns: boolean
      }
      business_proof_cleanup_wake: { Args: never; Returns: undefined }
      business_proof_expired: {
        Args: { _limit?: number }
        Returns: {
          id: string
          storage_path: string
        }[]
      }
      business_proof_purge: { Args: { _ids: string[] }; Returns: number }
      business_proof_readable_paths: {
        Args: { _paths: string[] }
        Returns: string[]
      }
      business_proof_report: {
        Args: {
          _from: string
          _limit?: number
          _merchant_id: string
          _offset?: number
          _receiver_id?: string
          _to: string
        }
        Returns: Json
      }
      business_proof_upload_check: {
        Args: { _stop_id: string; _uid: string }
        Returns: Json
      }
      business_reject_trip_internal:
        | { Args: { _cid: string; _reason: string }; Returns: boolean }
        | {
            Args: {
              _allow_assigned: boolean
              _by: string
              _cid: string
              _reason: string
            }
            Returns: Json
          }
      business_remove_packets_from_trip: {
        Args: { _batch_id: string; _order_ids: string[]; _reason: string }
        Returns: Json
      }
      business_requeue_order: {
        Args: { _actor_label?: string; _order_id: string }
        Returns: string
      }
      business_require_delivery: { Args: never; Returns: string }
      business_require_ops: { Args: never; Returns: undefined }
      business_require_super_admin: { Args: never; Returns: undefined }
      business_seal_check: {
        Args: { _merchant_id: string; _raw: string }
        Returns: Json
      }
      business_seal_stock: { Args: { _merchant_id: string }; Returns: Json }
      business_seal_validate: {
        Args: { _lock: boolean; _mid: string; _raw: string }
        Returns: Json
      }
      business_set_receiver_active: {
        Args: { _active: boolean; _actor_label?: string; _id: string }
        Returns: undefined
      }
      business_slot_tick: { Args: never; Returns: undefined }
      business_stop_proof_mode: { Args: { _stop_id: string }; Returns: string }
      business_stop_proofs: { Args: { _stop_id: string }; Returns: Json }
      business_trip_remove_orders_internal: {
        Args: {
          _by: string
          _by_id: string
          _cid: string
          _notes: string
          _order_ids: string[]
          _reason_code: string
        }
        Returns: Json
      }
      business_upsert_pickup_point: {
        Args: {
          _actor_label?: string
          _address: string
          _contact_name: string
          _contact_phone: string
          _id: string
          _is_active?: boolean
          _is_default?: boolean
          _lat: number
          _lng: number
          _name: string
        }
        Returns: string
      }
      business_upsert_receiver: {
        Args: {
          _actor_label?: string
          _address: string
          _contact_name: string
          _contact_phone: string
          _id: string
          _lat: number
          _lng: number
          _name: string
          _notes?: string
        }
        Returns: string
      }
      business_wallet_post: {
        Args: {
          _allow_negative?: boolean
          _amount: number
          _created_by?: string
          _merchant_id: string
          _reason: string
          _type: string
        }
        Returns: string
      }
      calculate_order_bill: {
        Args: { _address_id: string; _items: Json; _store_id: string }
        Returns: Json
      }
      campaign_audience_match: {
        Args: { _audience: string; _targets: string[]; _uid: string }
        Returns: boolean
      }
      cat_guess: { Args: { _label: string; _svc: string }; Returns: string }
      cat_is_admin: { Args: never; Returns: boolean }
      cat_push: {
        Args: { _body: string; _merchant: string; _title: string }
        Returns: undefined
      }
      cc_uid: { Args: never; Returns: string }
      cc_visible_cities: { Args: never; Returns: string[] }
      check_booking_capacity: { Args: { _booking_id: string }; Returns: Json }
      check_serviceability: {
        Args: { _lat: number; _lng: number; _segment_id?: string }
        Returns: Json
      }
      city_accept_timeout: {
        Args: { _city_id: string; _svc: string }
        Returns: number
      }
      city_id_by_name: { Args: { _name: string }; Returns: string }
      city_name_of: { Args: { _city: string }; Returns: string }
      city_ops_keys: { Args: never; Returns: string[] }
      city_ops_num: {
        Args: { _city: string; _default: number; _key: string }
        Returns: number
      }
      city_ops_text: {
        Args: { _city: string; _default: string; _key: string }
        Returns: string
      }
      city_opt: {
        Args: { _city: string; _opt: string }
        Returns: {
          city_id: string
          customer_price: number
          expert_payout: number
          is_active: boolean
          offer_enabled: boolean
          offer_price: number | null
          partner_commission: number
          price_option_id: string
          strikethrough_price: number | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "city_price_options"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      claim_booking_as_expert: {
        Args: { p_booking_id: string }
        Returns: {
          address_id: string | null
          arrived_at: string | null
          assigned_expert_id: string | null
          booking_lat: number | null
          booking_lng: number | null
          booking_number: string | null
          broadcast_started_at: string | null
          cancellation_fee: number | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          city_id: string | null
          commission_rule_id: string | null
          coupon_code: string | null
          coupon_id: string | null
          created_at: string | null
          current_search_radius_km: number | null
          customer_note: string | null
          delete_reason: string | null
          deleted_at: string | null
          deleted_by: string | null
          discount_amount: number
          dispatch_alert_sent: boolean
          dispatch_exhausted_at: string | null
          end_otp: string | null
          expert_assigned_at: string | null
          expert_payout_batch_id: string | null
          expert_slot_reminder_sent: boolean
          gst_amount: number
          gst_percent: number
          id: string
          is_training: boolean
          last_rebroadcast_at: string | null
          no_expert_alert_sent: boolean
          on_the_way_at: string | null
          onway_alert_sent: boolean
          outside_zone: boolean
          paid_at: string | null
          partner_payout_batch_id: string | null
          price: number
          price_option_id: string | null
          rating: number | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          refund_amount: number | null
          refund_attempts: number
          refund_destination: string | null
          refund_error: string | null
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_status: string | null
          refund_wallet_amount: number | null
          reminder_sent: boolean
          review_text: string | null
          scheduled_date: string | null
          scheduled_reminder_sent: boolean
          scheduled_time_slot: string | null
          service_category_id: string | null
          service_duration_minutes: number
          service_end_at: string | null
          service_label: string
          slot_type: string
          snapshot_expert_payout: number | null
          snapshot_hourly_rate: number | null
          snapshot_hq_share: number | null
          snapshot_partner_payout: number | null
          solar_payout_percent: number | null
          solar_system_kw: number | null
          staff_note: string | null
          start_otp: string | null
          started_at: string | null
          status: string
          total_amount: number
          training_expert_ids: string[]
          travel_expert_share_pct: number | null
          travel_fee: number
          travel_fee_gst: number
          updated_at: string | null
          user_id: string | null
          zone_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "bookings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      clean_media_normalize: { Args: { _p: Json }; Returns: Json }
      clean_media_require: { Args: { _city: string }; Returns: undefined }
      coins_release_stale_reservations: { Args: never; Returns: number }
      compute_tds: {
        Args: { _gross: number; _owner_id: string; _owner_type: string }
        Returns: {
          amount: number
          applicable: boolean
          pan_last4: string
          rate: number
        }[]
      }
      coupon_convert_phone_grants: {
        Args: { _phone: string; _user_id: string }
        Returns: number
      }
      coupon_preview: {
        Args: {
          _base_amount: number
          _category_id?: string
          _code: string
          _duration_minutes?: number
        }
        Returns: Json
      }
      coupon_preview_listed: {
        Args: {
          _base_amount: number
          _category_id?: string
          _code: string
          _duration_minutes?: number
        }
        Returns: Json
      }
      coupon_quote: {
        Args: {
          _base_amount: number
          _category_id?: string
          _code: string
          _duration_minutes?: number
          _user_id: string
        }
        Returns: Json
      }
      coupon_quote_core: {
        Args: {
          _base_amount: number
          _category_id?: string
          _code: string
          _duration_minutes?: number
          _user_id: string
        }
        Returns: Json
      }
      coupon_reconcile_user_reservations: {
        Args: { _user_id: string }
        Returns: undefined
      }
      courier_apply_wallet: { Args: { _order_id: string }; Returns: Json }
      courier_booking_start_at: {
        Args: { _d: string; _slot: string }
        Returns: string
      }
      courier_business_trip_display: {
        Args: { _order_id: string }
        Returns: Json
      }
      courier_can_read_order: { Args: { _order_id: string }; Returns: boolean }
      courier_cancel_fee_for: {
        Args: { _order_id: string }
        Returns: {
          fee_base: number
          fee_gst: number
          fee_total: number
          refund_amount: number
          rider_share: number
        }[]
      }
      courier_cancel_order: {
        Args: { _order_id: string; _reason?: string }
        Returns: Json
      }
      courier_check_serviceability: {
        Args: { _lat: number; _lng: number }
        Returns: Json
      }
      courier_complete_drop_internal: {
        Args: {
          _eid: string
          _order_id: string
          _proof_url?: string
          _stop_id: string
          _via: string
        }
        Returns: Json
      }
      courier_complete_drop_with_proof: {
        Args: {
          _accuracy_m: number
          _captured_at: string
          _lat: number
          _lng: number
          _paths: string[]
          _stop_id: string
        }
        Returns: Json
      }
      courier_contact_stop_gate: {
        Args: { _stop_id: string }
        Returns: {
          address: string
          arrived_at: string | null
          completed_at: string | null
          completed_via: string | null
          contact_edit_count: number
          contact_name: string
          contact_phone: string
          created_at: string
          fail_reason_code: string | null
          failed_at: string | null
          id: string
          lat: number
          lng: number
          order_id: string
          scan_skip_reason: string | null
          scan_skipped_at: string | null
          scan_skipped_by: string | null
          sequence: number
          status: string
          stop_type: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "courier_order_stops"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      courier_create_business_order: {
        Args: {
          _batch_id: string
          _distance_km: number
          _distance_source: string
          _fare: Json
          _receiver_order: string[]
        }
        Returns: string
      }
      courier_create_order: {
        Args: { _customer_id: string; _payload: Json }
        Returns: Json
      }
      courier_derive_otp: {
        Args: { _issued_at: string; _order_id: string; _purpose: string }
        Returns: string
      }
      courier_dispatch_next: { Args: { _order_id: string }; Returns: boolean }
      courier_dispatch_refund_job: { Args: never; Returns: undefined }
      courier_eligible_riders: {
        Args: { _order_id: string; _radius: number }
        Returns: {
          distance_km: number
          expert_id: string
        }[]
      }
      courier_get_contact_view: { Args: { _stop_id: string }; Returns: Json }
      courier_get_order_otps: { Args: { _order_id: string }; Returns: Json }
      courier_get_otp: {
        Args: { _order_id: string; _purpose: string }
        Returns: Json
      }
      courier_get_rider_info: { Args: { _order_id: string }; Returns: Json }
      courier_get_rider_location: { Args: { _order_id: string }; Returns: Json }
      courier_get_rider_location_for_stop: {
        Args: { _stop_id: string }
        Returns: Json
      }
      courier_hash_otp: { Args: { _otp: string }; Returns: string }
      courier_is_gifting_order: {
        Args: { _order_id: string }
        Returns: boolean
      }
      courier_is_next_stop: { Args: { _stop_id: string }; Returns: boolean }
      courier_is_ops_staff: { Args: never; Returns: boolean }
      courier_is_super_admin: { Args: never; Returns: boolean }
      courier_issue_otp: {
        Args: { _order_id: string; _purpose: string }
        Returns: string
      }
      courier_issue_stop_otp: { Args: { _stop_id: string }; Returns: string }
      courier_log_otp_send: {
        Args: {
          _detail: string
          _ok: boolean
          _order_id: string
          _purpose: string
        }
        Returns: undefined
      }
      courier_mark_charge_paid: {
        Args: { _payment_id: string; _razorpay_order_id: string }
        Returns: boolean
      }
      courier_mark_refund_pending: {
        Args: { _amount: number; _order_id: string; _reason: string }
        Returns: undefined
      }
      courier_min_route_km: { Args: { _stops: Json }; Returns: number }
      courier_my_contact_deliveries: { Args: never; Returns: Json }
      courier_my_phone10: { Args: never; Returns: string }
      courier_notify_stop_contact: {
        Args: { _stop_id: string }
        Returns: undefined
      }
      courier_offer_respond: {
        Args: { _accept: boolean; _offer_id: string }
        Returns: Json
      }
      courier_order_clean_return: {
        Args: { _order_id: string }
        Returns: boolean
      }
      courier_otp_key: { Args: never; Returns: string }
      courier_otp_owner_gate: {
        Args: { _order_id: string; _purpose: string }
        Returns: {
          arrived_pickup_at: string | null
          assigned_at: string | null
          assigned_expert_id: string | null
          base_amount: number
          business_merchant_id: string | null
          cancel_reason_code: string | null
          cancellation_fee: number
          cancellation_fee_base: number | null
          cancellation_fee_gst: number | null
          cancelled_at: string | null
          cancelled_by: string | null
          city: string
          city_id: string | null
          commission_pct: number
          completed_at: string | null
          coupon_code: string | null
          coupon_id: string | null
          courier_type_id: string
          created_at: string
          current_search_radius_km: number | null
          customer_id: string
          customer_phone: string | null
          delivered_at: string | null
          discount_amount: number
          distance_km: number
          distance_source: string
          drop_address: string
          drop_contact_edit_count: number
          drop_contact_name: string
          drop_contact_phone: string
          drop_count: number
          drop_lat: number
          drop_lng: number
          earnings_credited_at: string | null
          extra_fee: number
          fare_breakdown: Json
          gst_amount: number
          gst_percent: number
          id: string
          in_transit_at: string | null
          incident_code: string | null
          incident_notes: string | null
          incident_resolution: string | null
          is_training: boolean
          merchant_order_id: string | null
          needs_ops_attention: boolean
          order_code: string
          otp_attempts: number
          package_description: string | null
          payment_status: string
          picked_up_at: string | null
          pickup_address: string
          pickup_contact_edit_count: number
          pickup_contact_name: string
          pickup_contact_phone: string
          pickup_count: number
          pickup_lat: number
          pickup_lng: number
          platform_fee: number
          prohibited_items_confirmed: boolean
          proof_photo_url: string | null
          quote_expires_at: string | null
          razorpay_order_id: string | null
          razorpay_payment_id: string | null
          refund_amount: number
          refund_attempts: number
          refund_id: string | null
          refund_next_attempt_at: string | null
          refund_reason: string | null
          refund_status: string
          required_skill_id: string | null
          rider_cancel_count: number
          search_started_at: string | null
          source: string
          status: string
          stops_fee: number
          store_order_id: string | null
          total_amount: number
          training_expert_ids: string[]
          updated_at: string
          vehicle_type_id: string
          wallet_amount: number
          weight_kg: number
          zone_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "courier_orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      courier_override_snapshot: { Args: { _order: string }; Returns: Json }
      courier_plan_stops: { Args: { _stops: Json }; Returns: Json }
      courier_quote_internal: {
        Args: {
          _city: string
          _coupon_code?: string
          _courier_type_id: string
          _customer_id: string
          _distance_km: number
          _drop_count?: number
          _pickup_count?: number
          _vehicle_type_id: string
          _weight_kg: number
        }
        Returns: Json
      }
      courier_recompute_order_progress: {
        Args: { _order_id: string }
        Returns: Json
      }
      courier_refresh_otp: {
        Args: { _order_id: string; _purpose: string }
        Returns: Json
      }
      courier_report_incident: {
        Args: { _code: string; _notes: string; _order_id: string }
        Returns: Json
      }
      courier_resend_otp: {
        Args: { _order_id: string; _purpose: string }
        Returns: Json
      }
      courier_resolve_stop: {
        Args: { _order_id: string; _purpose: string }
        Returns: string
      }
      courier_rider_advance: {
        Args: {
          _accuracy_m?: number
          _fix_at?: string
          _lat?: number
          _lng?: number
          _order_id: string
          _to_status: string
        }
        Returns: Json
      }
      courier_rider_arrive_stop: {
        Args: {
          _accuracy_m?: number
          _fix_at?: string
          _lat?: number
          _lng?: number
          _stop_id: string
        }
        Returns: Json
      }
      courier_rider_cancel: {
        Args: { _order_id: string; _reason: string }
        Returns: Json
      }
      courier_rider_complete_gifting_stop: {
        Args: { _stop_id: string }
        Returns: Json
      }
      courier_rider_fail_photo: {
        Args: {
          _lat?: number
          _lng?: number
          _paths: string[]
          _stop_id: string
        }
        Returns: Json
      }
      courier_rider_fail_stop: {
        Args: {
          _notes?: string
          _reason_code: string
          _return_distances?: Json
          _stop_id: string
        }
        Returns: Json
      }
      courier_rider_leave_packets: {
        Args: {
          _courier_order_id: string
          _notes?: string
          _packet_ids: string[]
          _reason_code: string
        }
        Returns: Json
      }
      courier_rider_offers: { Args: never; Returns: Json }
      courier_scan_packet: {
        Args: {
          _code: string
          _courier_order_id: string
          _entry_method?: string
          _stage: string
          _stop_id: string
        }
        Returns: Json
      }
      courier_setting: {
        Args: { _default: number; _key: string }
        Returns: number
      }
      courier_setting_text: {
        Args: { _default: string; _key: string }
        Returns: string
      }
      courier_settle_order: { Args: { _order_id: string }; Returns: undefined }
      courier_staff_arrive_internal: {
        Args: {
          _accuracy_m?: number
          _fix_at?: string
          _lat?: number
          _lng?: number
          _stop_id: string
        }
        Returns: Json
      }
      courier_staff_assign_internal: {
        Args: { _expert_id: string; _order_id: string }
        Returns: Json
      }
      courier_staff_fail_internal: {
        Args: {
          _notes?: string
          _reason_code: string
          _return_distances?: Json
          _stop_id: string
        }
        Returns: Json
      }
      courier_start_dispatch: {
        Args: { _order_id: string }
        Returns: undefined
      }
      courier_stop_purpose: { Args: { _stop_type: string }; Returns: string }
      courier_stop_visible_otp: { Args: { _stop_id: string }; Returns: string }
      courier_store_info: { Args: { _order_id: string }; Returns: Json }
      courier_sweeper: { Args: never; Returns: undefined }
      courier_sweeper_tick: { Args: never; Returns: undefined }
      courier_trip_packets: {
        Args: { _courier_order_id: string }
        Returns: Json
      }
      courier_update_contact: {
        Args: { _new_phone: string; _order_id: string; _purpose: string }
        Returns: Json
      }
      courier_update_stop_contact: {
        Args: { _name: string; _phone: string; _stop_id: string }
        Returns: Json
      }
      courier_validate_local_route: {
        Args: {
          _city: string
          _drop_lat: number
          _drop_lng: number
          _pickup_lat: number
          _pickup_lng: number
        }
        Returns: Json
      }
      courier_verify_job_secret: { Args: { _secret: string }; Returns: boolean }
      courier_verify_otp: {
        Args: {
          _order_id: string
          _otp: string
          _proof_url?: string
          _purpose: string
        }
        Returns: Json
      }
      courier_verify_stop_otp: {
        Args: { _otp: string; _proof_url?: string; _stop_id: string }
        Returns: Json
      }
      create_notify_request: {
        Args: { p_reason: string; p_service_type: string; p_store_id?: string }
        Returns: string
      }
      credit_booking_completion: {
        Args: { _booking_id: string }
        Returns: number
      }
      credit_referral_for_booking: {
        Args: { _booking_id: string }
        Returns: undefined
      }
      credit_referral_signup: { Args: { _txn_id: string }; Returns: number }
      cron_fast_tick: { Args: never; Returns: undefined }
      cron_minute_tick: { Args: never; Returns: undefined }
      current_merchant_id: { Args: never; Returns: string }
      current_user_phone_digits: { Args: never; Returns: string }
      customer_cancel_booking_apply: {
        Args: {
          _booking_id: string
          _cancellation_fee: number
          _refund_amount: number
          _refund_id: string
          _refund_status: string
        }
        Returns: Json
      }
      customer_completed_orders: { Args: { _user_id: string }; Returns: number }
      customer_delete_account: { Args: never; Returns: undefined }
      customer_delete_address: {
        Args: { p_address_id: string }
        Returns: boolean
      }
      customer_list_devices: { Args: never; Returns: Json }
      customer_list_invoices: { Args: never; Returns: Json }
      customer_lucky_draw_enrol: { Args: never; Returns: Json }
      customer_lucky_draw_leaderboard: {
        Args: { _limit?: number }
        Returns: Json
      }
      customer_lucky_draw_status: { Args: never; Returns: Json }
      customer_notify_me: {
        Args: {
          _area?: string
          _city?: string
          _lat?: number
          _lng?: number
          _service_key: string
        }
        Returns: Json
      }
      customer_register_device: {
        Args: { _device_id: string; _device_label?: string }
        Returns: Json
      }
      customer_revoke_device: {
        Args: { _device_id: string }
        Returns: undefined
      }
      customer_set_language: { Args: { _lang: string }; Returns: undefined }
      customer_update_address: {
        Args: {
          p_address_id: string
          p_area: string
          p_city: string
          p_full_address: string
          p_label: string
          p_landmark_photo_url?: string
          p_latitude: number
          p_longitude: number
        }
        Returns: {
          area: string | null
          city: string | null
          created_at: string | null
          full_address: string
          id: string
          is_default: boolean | null
          label: string | null
          landmark_photo_url: string | null
          latitude: number | null
          longitude: number | null
          pincode: string | null
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "addresses"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      customer_wallet_get: { Args: never; Returns: Json }
      customer_wallet_pay: {
        Args: { _amount: number; _ref_id: string; _ref_type: string }
        Returns: Json
      }
      customer_wallet_start_topup: { Args: { _amount: number }; Returns: Json }
      default_cancel_policy: { Args: never; Returns: Json }
      default_city_id: { Args: never; Returns: string }
      default_store_cancel_policy: { Args: never; Returns: Json }
      delivery_fee_calc: {
        Args: {
          _base: number
          _incl: number
          _km: number
          _min: number
          _per_km: number
          _pf: number
        }
        Returns: number
      }
      demand_add_names_core: {
        Args: { _names: string[]; _request_id: string }
        Returns: number
      }
      demand_name_groups: {
        Args: { _city: string; _service: string }
        Returns: {
          leader: string
          norm_key: string
        }[]
      }
      demand_name_key: { Args: { _n: string }; Returns: string }
      demand_waiting_count: { Args: { _city: string }; Returns: number }
      dispatch_limit_minutes: {
        Args: { _city: string; _svc: string }
        Returns: number
      }
      ensure_end_otp: { Args: { _booking_id: string }; Returns: string }
      ensure_start_otp: { Args: { _booking_id: string }; Returns: string }
      evaluate_reward_triggers: {
        Args: {
          _actor_id: string
          _actor_type: string
          _event_context?: Json
          _event_ref: string
          _trigger_type: string
        }
        Returns: number
      }
      evaluate_zone_capacity: { Args: { _booking_id: string }; Returns: Json }
      event_offer_audit: {
        Args: { _action: string; _after: Json; _before: Json; _id: string }
        Returns: undefined
      }
      event_offer_check: {
        Args: {
          _device: string
          _exclude: string
          _o: Database["public"]["Tables"]["event_offers"]["Row"]
          _uid: string
        }
        Returns: string
      }
      event_redemption_effective_status: {
        Args: { _status: string; _undo_deadline: string }
        Returns: string
      }
      expand_stale_broadcasts: { Args: never; Returns: number }
      expert_active_booking_count: {
        Args: { _exclude?: string; _expert_id: string }
        Returns: number
      }
      expert_application_missing: {
        Args: { _a: Database["public"]["Tables"]["expert_applications"]["Row"] }
        Returns: string[]
      }
      expert_ensure_booking_codes: {
        Args: { _booking_id: string }
        Returns: {
          end_otp: string
          start_otp: string
        }[]
      }
      expert_get_booking_customer: {
        Args: { _booking_id: string }
        Returns: {
          full_name: string
          phone: string
        }[]
      }
      expert_has_active_job: { Args: { _e: string }; Returns: boolean }
      expert_has_push_device: { Args: { _expert_id: string }; Returns: boolean }
      expert_job_details: { Args: { _booking_id: string }; Returns: Json }
      expert_mark_arrived: { Args: { p_booking_id: string }; Returns: string }
      expert_mark_on_the_way: {
        Args: { p_booking_id: string }
        Returns: string
      }
      expert_matches_group: {
        Args: { _expert_id: string; _g: string }
        Returns: boolean
      }
      expert_register_device: {
        Args: { _device_id: string; _device_label?: string }
        Returns: Json
      }
      expert_reject_booking: {
        Args: { _booking_id: string; _reason: string }
        Returns: undefined
      }
      expert_request_skill: {
        Args: { _service_category_id: string }
        Returns: string
      }
      expert_revoke_device: { Args: { _device_id: string }; Returns: undefined }
      expert_rewards_overview: { Args: never; Returns: Json }
      expert_save_booking_photo: {
        Args: { _booking_id: string; _kind: string; _storage_path: string }
        Returns: undefined
      }
      expert_service_schedule: { Args: { _service_key: string }; Returns: Json }
      expert_set_language: { Args: { _lang: string }; Returns: undefined }
      expert_set_online: { Args: { _online: boolean }; Returns: undefined }
      expert_update_location: {
        Args: { p_lat: number; p_lng: number }
        Returns: undefined
      }
      expert_update_photo_url: { Args: { _url: string }; Returns: undefined }
      expert_verify_end_otp: {
        Args: { _booking_id: string; _otp: string }
        Returns: number
      }
      expert_verify_start_otp: {
        Args: { _booking_id: string; _otp: string }
        Returns: string
      }
      expire_event_payments: { Args: { _offer_id: string }; Returns: number }
      expire_stale_online_experts: { Args: never; Returns: number }
      extend_booking: {
        Args: {
          _booking_id: string
          _extra_minutes: number
          _razorpay_payment_id?: string
        }
        Returns: Json
      }
      fin_ca_export: { Args: { _from: string; _to: string }; Returns: Json }
      fin_company_complete: { Args: never; Returns: boolean }
      fin_company_snapshot: { Args: never; Returns: Json }
      fin_delete_expense: { Args: { _id: string }; Returns: undefined }
      fin_fy: { Args: { _d: string }; Returns: string }
      fin_issue_credit_note: {
        Args: {
          _amount: number
          _reason: string
          _ref_id: string
          _ref_type: string
        }
        Returns: string
      }
      fin_issue_invoice: {
        Args: { _d?: string; _ref_id: string; _ref_type: string }
        Returns: string
      }
      fin_mark_subscription_paid: {
        Args: { _id: string; _paid_via?: string }
        Returns: string
      }
      fin_mask_phone: { Args: { _p: string }; Returns: string }
      fin_next_doc_no: {
        Args: { _d: string; _series: string }
        Returns: string
      }
      fin_overview: { Args: { _from: string; _to: string }; Returns: Json }
      fin_paid_date: {
        Args: { _ref_id: string; _ref_type: string }
        Returns: string
      }
      fin_partner_fees: { Args: { _from: string; _to: string }; Returns: Json }
      fin_pnl_extras: { Args: { _from: string; _to: string }; Returns: Json }
      fin_sac: { Args: { _k: string }; Returns: string }
      fin_save_expense: { Args: { _id: string; _p: Json }; Returns: string }
      fin_save_expense_category: {
        Args: { _active: boolean; _name: string }
        Returns: undefined
      }
      fin_save_subscription: {
        Args: { _id: string; _p: Json }
        Returns: string
      }
      fin_set_instant_fee_pct: { Args: { _pct: number }; Returns: undefined }
      fin_subscription_reminders: { Args: never; Returns: number }
      generate_offline_invoice_number: {
        Args: { _merchant_id: string }
        Returns: string
      }
      generate_otp4: { Args: never; Returns: string }
      generate_settlement_batch: { Args: { _run_date: string }; Returns: Json }
      get_assigned_expert_location: {
        Args: { _booking_id: string }
        Returns: {
          expert_id: string
          is_online: boolean
          latitude: number
          location_updated_at: string
          longitude: number
          name: string
        }[]
      }
      get_assigned_expert_profile: {
        Args: { _booking_id: string }
        Returns: {
          avg_rating: number
          id: string
          name: string
          phone: string
          photo_url: string
          review_count: number
        }[]
      }
      get_assigned_expert_public: {
        Args: { _booking_id: string }
        Returns: {
          id: string
          level: string
          name: string
          phone: string
          photo_url: string
          status: string
          zone_id: string
        }[]
      }
      get_auth_user_id_by_email: { Args: { _email: string }; Returns: string }
      get_auth_user_id_by_phone: { Args: { _phone: string }; Returns: string }
      get_broadcast_booking_address: {
        Args: { p_booking_id: string }
        Returns: {
          area: string
          city: string
          full_address: string
          landmark_photo_url: string
          latitude: number
          longitude: number
        }[]
      }
      get_broadcast_radius_km: { Args: never; Returns: number }
      get_customer_auth_id_by_phone: {
        Args: { _phone: string }
        Returns: string
      }
      get_eligible_experts_for_booking: {
        Args: { p_booking_id: string }
        Returns: {
          distance_km: number
          expert_id: string
        }[]
      }
      get_expert_id_for_auth: { Args: { _auth_uid: string }; Returns: string }
      get_gst_percent: { Args: never; Returns: number }
      get_merchant_store_analytics: {
        Args: { _days?: number; _merchant_id: string }
        Returns: Json
      }
      get_my_booking_otps: { Args: { _booking_id: string }; Returns: Json }
      get_my_courier_otps: { Args: { _order_id: string }; Returns: Json }
      get_offer_remaining: { Args: { p_offer_id: string }; Returns: number }
      get_ops_flag: { Args: { _key: string }; Returns: boolean }
      get_ops_num: { Args: { _default: number; _key: string }; Returns: number }
      get_settlement_invoice: {
        Args: { _settlement_id: string }
        Returns: Json
      }
      gift_can: { Args: { _merchant: string }; Returns: boolean }
      gift_client_zones: { Args: { _merchant: string }; Returns: Json }
      gift_customer_pool: {
        Args: { _limit: number; _merchant: string; _q: string; _zone: string }
        Returns: Json
      }
      gift_km: {
        Args: { a_lat: number; a_lng: number; b_lat: number; b_lng: number }
        Returns: number
      }
      gift_move_drop: {
        Args: { _drop: string; _to_trip: string }
        Returns: undefined
      }
      gift_plan_trips: { Args: { _campaign: string }; Returns: Json }
      gift_require_campaign: {
        Args: { _campaign: string }
        Returns: {
          city_id: string | null
          created_at: string
          created_by: string | null
          id: string
          is_test: boolean
          max_drops_per_trip: number
          merchant_id: string
          name: string
          notes: string | null
          occasion: string | null
          pickup_address: string | null
          pickup_contact: string | null
          pickup_date: string | null
          pickup_lat: number | null
          pickup_lng: number | null
          pickup_name: string | null
          pickup_point_id: string | null
          status: string
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "gift_campaigns"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      gift_retry_drops: {
        Args: { _campaign: string; _drop_ids: string[] }
        Returns: Json
      }
      gift_route_order: {
        Args: { _drop_ids: string[]; _from_lat: number; _from_lng: number }
        Returns: string[]
      }
      gift_send_all: { Args: { _campaign: string }; Returns: Json }
      gift_send_trip: {
        Args: { _expert?: string; _training?: boolean; _trip: string }
        Returns: Json
      }
      gift_set_pin: {
        Args: { _drop: string; _lat: number; _lng: number }
        Returns: undefined
      }
      gift_set_trip_order: {
        Args: { _drop_ids: string[]; _trip: string }
        Returns: undefined
      }
      gift_trip_recalc: { Args: { _trip: string }; Returns: undefined }
      gift_zone_at: {
        Args: { _city: string; _lat: number; _lng: number }
        Returns: string
      }
      has_login_pin: { Args: { p_phone: string }; Returns: boolean }
      haversine_km: {
        Args: { lat1: number; lat2: number; lng1: number; lng2: number }
        Returns: number
      }
      instant_booking_enabled:
        | { Args: never; Returns: boolean }
        | { Args: { _g: string }; Returns: boolean }
        | { Args: { _city: string; _g: string }; Returns: boolean }
      instant_free_expert_count:
        | { Args: never; Returns: number }
        | { Args: { _city: string }; Returns: number }
      instant_slot_full: {
        Args: { _cid: string; _duration_minutes: number; _service_key: string }
        Returns: boolean
      }
      is_active_staff:
        | { Args: { _uid: string }; Returns: boolean }
        | { Args: { _roles: string[]; _uid: string }; Returns: boolean }
      is_area_partner_staff: { Args: never; Returns: boolean }
      is_delivery_rider: { Args: { _expert_id: string }; Returns: boolean }
      is_finance_staff: { Args: never; Returns: boolean }
      is_internal_tester: { Args: never; Returns: boolean }
      is_offer_finance_user: { Args: never; Returns: boolean }
      is_public_product_image: {
        Args: { _object_name: string }
        Returns: boolean
      }
      is_public_service_image: {
        Args: { object_name: string }
        Returns: boolean
      }
      is_redemption_counted: {
        Args: { _created_at: string; _hold_minutes: number; _status: string }
        Returns: boolean
      }
      is_super_admin_user: { Args: never; Returns: boolean }
      is_target_unavailable: {
        Args: { _target_id: string; _target_type: string }
        Returns: boolean
      }
      ledger_can_read: { Args: { _store_id: string }; Returns: boolean }
      ledger_post: {
        Args: {
          _adj?: string
          _amt: number
          _at: string
          _info?: number
          _key: string
          _m: string
          _note?: string
          _order?: string
          _sett?: string
          _type: string
        }
        Returns: undefined
      }
      ledger_post_adjustment: {
        Args: {
          _a: Database["public"]["Tables"]["merchant_settlement_adjustments"]["Row"]
        }
        Returns: undefined
      }
      ledger_post_order: {
        Args: { _o: Database["public"]["Tables"]["merchant_orders"]["Row"] }
        Returns: undefined
      }
      ledger_post_settlement: {
        Args: {
          _s: Database["public"]["Tables"]["merchant_settlements"]["Row"]
        }
        Returns: undefined
      }
      link_referral: { Args: { _code: string }; Returns: undefined }
      list_fully_booked_slots:
        | {
            Args: { _from: string; _service_key: string; _to: string }
            Returns: {
              slot_date: string
              start_hour: number
              start_minute: number
            }[]
          }
        | {
            Args: {
              _city_id: string
              _from: string
              _service_key: string
              _to: string
            }
            Returns: {
              slot_date: string
              start_hour: number
              start_minute: number
            }[]
          }
      live_expert_counts: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      lucky_draw_audit: {
        Args: { _action: string; _after: Json; _before: Json; _id: string }
        Returns: undefined
      }
      lucky_draw_display_name: { Args: { _full: string }; Returns: string }
      lucky_draw_standings: {
        Args: { _campaign_id: string; _cutoff?: string }
        Returns: {
          enrolled_at: string
          entries: number
          entry_no: string
          full_name: string
          phone: string
          rank: number
          referrals: number
          user_id: string
        }[]
      }
      lucky_draw_sync_tickets: {
        Args: { _campaign_id: string }
        Returns: number
      }
      mask_phone: { Args: { _p: string }; Returns: string }
      merchant_access: { Args: { _store_id: string }; Returns: string }
      merchant_add_referral_invite: {
        Args: { _name: string; _phone: string }
        Returns: string
      }
      merchant_advance_order: {
        Args: { _new_status: string; _order_id: string }
        Returns: undefined
      }
      merchant_agreement_ok: { Args: { _m: string }; Returns: boolean }
      merchant_bank_change_request_otp: {
        Args: { _store_id: string }
        Returns: Json
      }
      merchant_bank_change_submit: {
        Args: {
          _account: string
          _holder: string
          _ifsc: string
          _otp: string
          _proof_path: string
          _store_id: string
        }
        Returns: string
      }
      merchant_busy_release: { Args: never; Returns: number }
      merchant_caller_has_perm: { Args: { _perm: string }; Returns: boolean }
      merchant_claim_staff_invite: { Args: never; Returns: string }
      merchant_commission_invoices: {
        Args: { _limit?: number; _offset?: number; _store_id: string }
        Returns: Json
      }
      merchant_create_offline_sale: {
        Args: { _payload: Json }
        Returns: string
      }
      merchant_decide_order: {
        Args: { _decision: string; _order_id: string; _reason?: string }
        Returns: undefined
      }
      merchant_effective_commission_pct: {
        Args: { _merchant_id: string }
        Returns: number
      }
      merchant_ensure_draft: { Args: { _phone: string }; Returns: string }
      merchant_fy_gross: { Args: { _merchant_id: string }; Returns: number }
      merchant_get_order_rider: { Args: { _order_id: string }; Returns: Json }
      merchant_get_pickup_otp: { Args: { _order_id: string }; Returns: Json }
      merchant_has_login_pin: { Args: { p_phone: string }; Returns: boolean }
      merchant_insights: { Args: { _days?: number }; Returns: Json }
      merchant_instant_settlement_preview: {
        Args: { _store_id: string }
        Returns: Json
      }
      merchant_is_currently_open: {
        Args: { _merchant_id: string }
        Returns: boolean
      }
      merchant_ledger: {
        Args: {
          _from?: string
          _limit?: number
          _offset?: number
          _store_id: string
          _to?: string
          _types?: string[]
        }
        Returns: Json
      }
      merchant_location_change_submit: {
        Args: {
          _address: string
          _lat: number
          _lng: number
          _store_id: string
        }
        Returns: string
      }
      merchant_my_context: { Args: never; Returns: Json }
      merchant_my_referrals: { Args: never; Returns: Json }
      merchant_order_accept_deadlines: {
        Args: { _order_ids: string[] }
        Returns: Json
      }
      merchant_referral_code: { Args: never; Returns: string }
      merchant_referral_credit: {
        Args: { _by: string; _ref_id: string }
        Returns: undefined
      }
      merchant_referral_evaluate: {
        Args: { _store_id: string }
        Returns: undefined
      }
      merchant_require: {
        Args: { _allow: string[]; _store_id: string }
        Returns: string
      }
      merchant_restart_application: { Args: never; Returns: undefined }
      merchant_set_accepting_orders: {
        Args: { _accepting: boolean }
        Returns: boolean
      }
      merchant_set_busy: { Args: { _minutes: number }; Returns: string }
      merchant_set_login_pin: { Args: { p_pin: string }; Returns: undefined }
      merchant_settlement_statement: {
        Args: { _settlement_id: string }
        Returns: Json
      }
      merchant_settlement_summary: {
        Args: { _store_id: string }
        Returns: Json
      }
      merchant_settlements_list: {
        Args: { _limit?: number; _offset?: number; _store_id: string }
        Returns: Json
      }
      merchant_start_fresh: { Args: never; Returns: string }
      merchant_submit_application: { Args: never; Returns: undefined }
      merchant_suggest_category: {
        Args: { _name: string; _product_id: string }
        Returns: Json
      }
      merchant_verify_pin_internal: {
        Args: { p_phone: string; p_pin: string }
        Returns: Json
      }
      my_coin_balance: { Args: never; Returns: number }
      my_coupon_claim_phone_grants: { Args: never; Returns: number }
      my_coupons: {
        Args: never
        Returns: {
          applicable_category_ids: string[]
          code: string
          description: string
          discount_type: string
          discount_value: number
          id: string
          is_personal: boolean
          is_targeted: boolean
          max_discount: number
          min_order_amount: number
          source: string
          title: string
          valid_until: string
        }[]
      }
      my_referral_history: {
        Args: never
        Returns: {
          booking_reward_amount: number
          created_at: string
          id: string
          referred_name: string
          referred_user_id: string
          reward_amount: number
          signup_reward_amount: number
          status: string
        }[]
      }
      my_referral_progress: { Args: never; Returns: Json }
      notify_capacity_available: { Args: { _service: string }; Returns: number }
      notify_courier_offer_push: {
        Args: { _expert_id: string; _offer_id: string }
        Returns: undefined
      }
      notify_customer_alert: {
        Args: {
          _alert_type: string
          _body: string
          _booking_id: string
          _data?: Json
          _title: string
        }
        Returns: undefined
      }
      notify_customer_push: {
        Args: {
          _body: string
          _booking_id: string
          _route: string
          _title: string
        }
        Returns: undefined
      }
      notify_customer_user_push: {
        Args: {
          _body: string
          _route: string
          _title: string
          _user_id: string
        }
        Returns: undefined
      }
      notify_data_push: {
        Args: { _data: Json; _user_id: string; _user_type: string }
        Returns: undefined
      }
      notify_expert_alert: {
        Args: {
          _alert_type: string
          _body: string
          _data?: Json
          _expert_id: string
          _title: string
        }
        Returns: undefined
      }
      notify_expert_broadcast: {
        Args: {
          _body: string
          _booking_id: string
          _expert_id: string
          _title: string
        }
        Returns: undefined
      }
      notify_expert_push: {
        Args: {
          _body: string
          _expert_id: string
          _route: string
          _title: string
        }
        Returns: undefined
      }
      notify_mark_converted: {
        Args: { _customer: string; _order_id: string; _service: string }
        Returns: undefined
      }
      notify_merchant_push: {
        Args: {
          _alert_type: string
          _body: string
          _data: Json
          _merchant_id: string
          _title: string
        }
        Returns: undefined
      }
      notify_push_event: {
        Args: {
          _alert_type: string
          _body: string
          _data?: Json
          _title: string
          _user_id: string
          _user_type: string
        }
        Returns: undefined
      }
      notify_requests_expire: { Args: never; Returns: number }
      notify_service_waiters: {
        Args: { _service_key: string }
        Returns: number
      }
      notify_waitlist_for_expert: {
        Args: { _expert_id: string }
        Returns: number
      }
      offers_audit: {
        Args: {
          _action: string
          _after: Json
          _before: Json
          _table: string
          _target: string
        }
        Returns: undefined
      }
      offers_caller_city: { Args: { _uid?: string }; Returns: string }
      offers_caller_role: { Args: { _uid?: string }; Returns: string }
      offers_require_writer: { Args: never; Returns: string }
      order_bill_compute: {
        Args: {
          _commission_amount: number
          _delivery_fee: number
          _gst_platform: number
          _item_total: number
          _platform_fee: number
          _rider_share_pct: number
          _service: string
          _tds_applies: boolean
        }
        Returns: Json
      }
      order_bill_core: {
        Args: { _items: Json; _lat: number; _lng: number; _merchant_id: string }
        Returns: Json
      }
      otp_global_cap_alert: {
        Args: { _cap: number; _count: number }
        Returns: undefined
      }
      outside_zone_policy: { Args: { _city: string }; Returns: string }
      pan_key: { Args: never; Returns: string }
      partner_assert_draft: { Args: { _batch_id: string }; Returns: undefined }
      partner_daily_lifecycle: { Args: never; Returns: undefined }
      partner_decide_extension: {
        Args: { _decision: string; _extension_id: string }
        Returns: Json
      }
      partner_evaluate_kpi: {
        Args: { _by: string; _month: string; _pid: string; _uid?: string }
        Returns: Json
      }
      partner_growth_window: {
        Args: { _expert_id: string }
        Returns: {
          win_end: string
          win_start: string
        }[]
      }
      partner_kpi_actuals: {
        Args: { _month: string; _pid: string }
        Returns: Json
      }
      partner_kpi_targets: {
        Args: { _month: string; _pid: string }
        Returns: Json
      }
      partner_log_action: {
        Args: {
          _action: string
          _details: Json
          _from: string
          _pid: string
          _reason: string
          _to: string
          _uid: string
        }
        Returns: undefined
      }
      partner_monthly_kpi: { Args: never; Returns: undefined }
      partner_program_on_at: {
        Args: { _at: string; _program: string }
        Returns: boolean
      }
      partner_recalc_batch: { Args: { _batch_id: string }; Returns: undefined }
      partner_require_admin: { Args: never; Returns: string }
      partner_status_at: {
        Args: { _at: string; _pid: string }
        Returns: string
      }
      party_agreement_types: {
        Args: { _party_id: string; _party_type: string }
        Returns: string[]
      }
      party_auth_user: {
        Args: { _party_id: string; _party_type: string }
        Returns: string
      }
      party_notify: {
        Args: {
          _body: string
          _data?: Json
          _kind: string
          _party_id: string
          _party_type: string
          _title: string
        }
        Returns: undefined
      }
      payout_batch_recalc_total: {
        Args: { _batch_id: string }
        Returns: undefined
      }
      phone_std: { Args: { _p: string }; Returns: string }
      point_in_polygon: {
        Args: { _lat: number; _lng: number; _poly: Json }
        Returns: boolean
      }
      point_in_ring: {
        Args: { _lat: number; _lng: number; _ring: Json }
        Returns: boolean
      }
      product_upsert_core: {
        Args: {
          _payload: Json
          _product_id: string
          _store_id: string
          _who: string
        }
        Returns: Json
      }
      raise_dispatch_alert: {
        Args: { _booking_id: string; _type: string }
        Returns: boolean
      }
      reactivate_customer_after_otp: {
        Args: { _phone: string; _user_id: string }
        Returns: undefined
      }
      rebroadcast_open_bookings: {
        Args: { _expert_id?: string; _min_gap_minutes?: number }
        Returns: number
      }
      rebroadcast_pending_advance_to_expert: {
        Args: { _expert_id: string }
        Returns: number
      }
      record_booking_tip: {
        Args: {
          _amount: number
          _booking_id: string
          _razorpay_payment_id: string
        }
        Returns: string
      }
      record_merchant_store_visit: {
        Args: { _merchant_id: string; _session_id?: string; _source?: string }
        Returns: boolean
      }
      redeem_event_offer: {
        Args: { p_device_key: string; p_offer_id: string; p_staff_pin?: string }
        Returns: Json
      }
      referral_phone10: { Args: { _phone: string }; Returns: string }
      register_device_token: {
        Args: {
          p_app_version?: string
          p_fcm_token: string
          p_platform: string
          p_version_code?: number
        }
        Returns: string
      }
      release_my_coin_redemption: {
        Args: { _order_id: string }
        Returns: number
      }
      release_my_coupon_redemption: {
        Args: { _order_id: string }
        Returns: number
      }
      release_stale_coupon_reservations: { Args: never; Returns: number }
      reorder_products: {
        Args: {
          _category_id: string
          _product_ids: string[]
          _store_id: string
        }
        Returns: undefined
      }
      reorder_store_categories: {
        Args: { _category_ids: string[]; _store_id: string }
        Returns: undefined
      }
      request_instant_settlement: { Args: { _store_id: string }; Returns: Json }
      require_staff: { Args: never; Returns: undefined }
      resolve_booking_payouts: {
        Args: { _booking_id: string }
        Returns: {
          area_partner_payout: number
          expert_payout: number
        }[]
      }
      resolve_caller_identity: {
        Args: { _auth_uid: string }
        Returns: {
          user_id: string
          user_type: string
        }[]
      }
      resolve_commission_split: {
        Args: {
          _duration_minutes: number
          _price: number
          _price_option_id: string
        }
        Returns: {
          expert_amount: number
          hourly_rate: number
          hq_amount: number
          partner_amount: number
          rule_id: string
        }[]
      }
      resolve_zone: { Args: { _lat: number; _lng: number }; Returns: Json }
      resolve_zone_for_point: {
        Args: { _lat: number; _lng: number }
        Returns: string
      }
      reward_apply_credit: {
        Args: {
          _actor_id: string
          _actor_type: string
          _event_ref: string
          _notes?: string
          _program: Database["public"]["Tables"]["reward_programs"]["Row"]
        }
        Returns: boolean
      }
      reward_check_expert_referral: {
        Args: { _expert_id: string }
        Returns: undefined
      }
      reward_effective_ts: { Args: never; Returns: string }
      reward_gates_pass: {
        Args: {
          _condition: Json
          _end: string
          _expert_id: string
          _start: string
        }
        Returns: boolean
      }
      reward_rating_factor: {
        Args: {
          _condition: Json
          _end: string
          _expert_id: string
          _start: string
        }
        Returns: number
      }
      reward_scale: {
        Args: {
          _factor: number
          _p: Database["public"]["Tables"]["reward_programs"]["Row"]
        }
        Returns: {
          actor_type: string
          archived_at: string | null
          condition: Json
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          recurrence: string
          reward_type: string
          reward_value: number
          trigger_type: string
          updated_at: string
          valid_from: string | null
          valid_until: string | null
        }
        SetofOptions: {
          from: "*"
          to: "reward_programs"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      reward_slot_start: {
        Args: { _date: string; _slot: string }
        Returns: string
      }
      rider_is_busy: { Args: { _expert_id: string }; Returns: boolean }
      rider_pool_stats: { Args: never; Returns: Json }
      run_expert_referral_reward_job: { Args: never; Returns: number }
      run_reward_period_jobs: {
        Args: { _force_period_start?: string }
        Returns: number
      }
      seal_code_for_serial: { Args: { _serial: number }; Returns: string }
      seal_code_normalize: { Args: { _raw: string }; Returns: string }
      seal_luhn_digit: { Args: { _serial6: string }; Returns: number }
      seal_luhn_ok: { Args: { _raw: string }; Returns: boolean }
      seal_printed_text: { Args: { _code: string }; Returns: string }
      send_completion_reminders: { Args: never; Returns: number }
      send_daily_go_live_reminder: { Args: never; Returns: number }
      send_scheduled_booking_reminders: { Args: never; Returns: number }
      service_can_order: {
        Args: { _at?: string; _service_key: string }
        Returns: boolean
      }
      service_content_banner: {
        Args: { _c: Json; _key: string }
        Returns: Json
      }
      service_content_banner_texts_default: {
        Args: { _key: string }
        Returns: Json
      }
      service_content_check_extras: { Args: { _p: Json }; Returns: undefined }
      service_content_check_key: { Args: { _k: string }; Returns: undefined }
      service_content_check_text: {
        Args: { _label: string; _max: number; _required: boolean; _v: string }
        Returns: undefined
      }
      service_content_defaults: { Args: { _key: string }; Returns: Json }
      service_content_extras_defaults: { Args: { _key: string }; Returns: Json }
      service_content_merge_extras: {
        Args: { _c: Json; _key: string }
        Returns: Json
      }
      service_content_options: {
        Args: { _city: string; _key: string }
        Returns: Json
      }
      service_content_resolve: {
        Args: { _city: string; _key: string }
        Returns: Record<string, unknown>
      }
      service_effective_state: {
        Args: { _at?: string; _city?: string; _service_key: string }
        Returns: Json
      }
      service_extensions_enabled: { Args: never; Returns: boolean }
      service_holiday_notify: { Args: { _phase: string }; Returns: undefined }
      service_hours_autooffline: { Args: never; Returns: undefined }
      service_hours_bypass: { Args: never; Returns: boolean }
      service_instant_allowed:
        | {
            Args: { _duration_minutes?: number; _service_key: string }
            Returns: Json
          }
        | {
            Args: {
              _city_id: string
              _duration_minutes: number
              _service_key: string
            }
            Returns: Json
          }
      service_next_open: {
        Args: { _flag_id: string; _from: string }
        Returns: string
      }
      service_slot_allowed:
        | {
            Args: {
              _date: string
              _duration_minutes?: number
              _service_key: string
              _slot: string
            }
            Returns: Json
          }
        | {
            Args: {
              _city_id: string
              _date: string
              _duration_minutes: number
              _service_key: string
              _slot: string
            }
            Returns: Json
          }
      service_window: {
        Args: { _city?: string; _service_key: string }
        Returns: Json
      }
      set_login_pin: { Args: { p_pin: string }; Returns: undefined }
      set_offer_staff_pin: {
        Args: { p_offer_id: string; p_pin: string }
        Returns: undefined
      }
      set_offer_text: {
        Args: { _store_id: string; _text: string }
        Returns: undefined
      }
      set_product_availability: {
        Args: { _is_available: boolean; _product_id: string }
        Returns: undefined
      }
      set_recommended_products: {
        Args: { _product_ids: string[]; _store_id: string }
        Returns: undefined
      }
      set_store_open: {
        Args: { _is_open: boolean; _store_id: string }
        Returns: undefined
      }
      settlement_build: {
        Args: {
          _cutoff: string
          _run_date: string
          _store_id: string
          _type: string
        }
        Returns: string
      }
      settlement_eligible: {
        Args: {
          _cutoff: string
          o: Database["public"]["Tables"]["merchant_orders"]["Row"]
        }
        Returns: boolean
      }
      settlement_next_invoice: { Args: { _d: string }; Returns: string[] }
      slot_band_capacity:
        | {
            Args: { _date: string; _min: number; _service_key: string }
            Returns: number
          }
        | {
            Args: {
              _city: string
              _date: string
              _min: number
              _service_key: string
            }
            Returns: number
          }
      slot_band_of:
        | { Args: { _min: number; _service_key: string }; Returns: string }
        | {
            Args: { _city: string; _min: number; _service_key: string }
            Returns: string
          }
      slot_busy_by_half:
        | {
            Args: { _date: string; _service_key: string }
            Returns: {
              busy: number
              start_min: number
            }[]
          }
        | {
            Args: { _city: string; _date: string; _service_key: string }
            Returns: {
              busy: number
              start_min: number
            }[]
          }
      slot_busy_by_hour: {
        Args: { _date: string; _service_key: string }
        Returns: {
          busy: number
          start_hour: number
        }[]
      }
      slot_capacity_for:
        | { Args: { _date: string; _service_key: string }; Returns: number }
        | {
            Args: { _city: string; _date: string; _service_key: string }
            Returns: number
          }
      slot_is_fully_booked:
        | {
            Args: { _date: string; _service_key: string; _slot: string }
            Returns: boolean
          }
        | {
            Args: {
              _date: string
              _duration_minutes: number
              _service_key: string
              _slot: string
            }
            Returns: boolean
          }
        | {
            Args: {
              _city: string
              _date: string
              _duration_minutes: number
              _service_key: string
              _slot: string
            }
            Returns: boolean
          }
      slot_start_ist: {
        Args: { _date: string; _slot: string }
        Returns: string
      }
      slot_step:
        | { Args: never; Returns: number }
        | { Args: { _city: string }; Returns: number }
      slot_window: {
        Args: { _cid: string; _date: string; _g: string }
        Returns: {
          first_min: number
          last_min: number
        }[]
      }
      spin_draw_json: {
        Args: { _d: Database["public"]["Tables"]["spin_draws"]["Row"] }
        Returns: Json
      }
      spin_draw_status: {
        Args: {
          _d: Database["public"]["Tables"]["spin_draws"]["Row"]
          _exp: string
        }
        Returns: string
      }
      spin_is_staff: { Args: never; Returns: boolean }
      spin_mask_phone: { Args: { _p: string }; Returns: string }
      spin_prize_given: { Args: { _prize_id: string }; Returns: number }
      spin_refresh_given: { Args: { _event_id: string }; Returns: undefined }
      spin_send_prize_reminders: { Args: never; Returns: number }
      spin_slice_index: { Args: { _prize: string }; Returns: number }
      staff_accept_booking: {
        Args: { _booking_id: string }
        Returns: undefined
      }
      staff_acknowledge_emergency_alert: {
        Args: { _alert_id: string; _notes?: string }
        Returns: undefined
      }
      staff_add_partner_payment: {
        Args: {
          _amount: number
          _mode: string
          _note: string
          _paid_on: string
          _partner_id: string
          _receipt_path: string
          _reference: string
          _type: string
        }
        Returns: string
      }
      staff_add_support_note: {
        Args: { _body: string; _ticket_id: string }
        Returns: string
      }
      staff_adjust_booking_time: {
        Args: {
          _booking_id: string
          _delta_minutes: number
          _money_mode: string
          _note: string
          _reason: string
        }
        Returns: Json
      }
      staff_allowed_city_ids: { Args: never; Returns: string[] }
      staff_apply_label_mapping: { Args: { _rows: Json }; Returns: Json }
      staff_apply_product_category_map: {
        Args: { _map: Json }
        Returns: number
      }
      staff_approve_settlement: {
        Args: { _settlement_id: string }
        Returns: undefined
      }
      staff_archive_reward_program: {
        Args: { _archived?: boolean; _id: string }
        Returns: undefined
      }
      staff_assign_business_plans: {
        Args: {
          _dispatch_plan_id: string
          _merchant_id: string
          _pricing_plan_id: string
        }
        Returns: undefined
      }
      staff_assign_expert: {
        Args: { _booking_id: string; _expert_id: string }
        Returns: undefined
      }
      staff_assign_partner_skill: {
        Args: { _expert_id: string; _service_category_id: string }
        Returns: string
      }
      staff_assign_support_ticket: {
        Args: { _staff_id: string; _ticket_id: string }
        Returns: undefined
      }
      staff_business_dispatch_now: {
        Args: { _merchant_id: string; _reason: string }
        Returns: Json
      }
      staff_business_reject_trip: {
        Args: { _batch_id: string; _reason: string }
        Returns: Json
      }
      staff_business_wallet_adjust: {
        Args: {
          _amount: number
          _merchant_id: string
          _reason: string
          _type: string
        }
        Returns: string
      }
      staff_campaign_audience_preview:
        | { Args: { _audience: string }; Returns: Json }
        | {
            Args: { _audience: string; _target_user_ids?: string[] }
            Returns: Json
          }
      staff_can_city: { Args: { _city: string }; Returns: boolean }
      staff_cancel_booking: {
        Args: { _booking_id: string; _reason: string }
        Returns: undefined
      }
      staff_cancel_booking_v2: {
        Args: {
          _apply_fee?: boolean
          _booking_id: string
          _destination?: string
          _reason: string
        }
        Returns: Json
      }
      staff_cancel_training_booking: {
        Args: { _actor: string; _booking_id: string }
        Returns: Json
      }
      staff_category_copy_default: {
        Args: { _city_id: string; _kind: string }
        Returns: number
      }
      staff_category_delete: {
        Args: { _id: string; _kind: string; _move_to?: string }
        Returns: Json
      }
      staff_category_reorder: {
        Args: { _ids: string[]; _kind: string }
        Returns: undefined
      }
      staff_category_usage: {
        Args: { _id: string; _kind: string }
        Returns: number
      }
      staff_city_template: { Args: { _from: string }; Returns: Json }
      staff_clear_availability_override: {
        Args: { _target_id: string; _target_type: string }
        Returns: boolean
      }
      staff_clear_notifications: { Args: never; Returns: undefined }
      staff_close_service_today: {
        Args: { _reason?: string; _service_key: string; _until?: string }
        Returns: Json
      }
      staff_commerce_admin_id: { Args: never; Returns: string }
      staff_confirm_payout_batch: {
        Args: { _batch_id: string }
        Returns: undefined
      }
      staff_connect_via_badiyos: {
        Args: { _booking_id: string; _reason: string }
        Returns: string
      }
      staff_coupon_grant_phones: {
        Args: { _id: string; _phones: string[] }
        Returns: Json
      }
      staff_coupon_revoke_grant: {
        Args: { _coupon_id: string; _grant_id: string; _kind: string }
        Returns: undefined
      }
      staff_courier_assignable_riders: {
        Args: { _order_id: string }
        Returns: {
          distance_km: number
          id: string
          is_online: boolean
          name: string
          phone: string
          rider_status: string
        }[]
      }
      staff_courier_confirm_rate: { Args: { _id: string }; Returns: undefined }
      staff_courier_force_cancel: {
        Args: { _order_id: string; _reason: string; _refund_amount?: number }
        Returns: Json
      }
      staff_courier_override:
        | {
            Args: {
              _action: string
              _expert_id?: string
              _next_status?: string
              _note?: string
              _order_id: string
              _photo_path?: string
              _reason: string
              _return_distances?: Json
              _stop_id?: string
            }
            Returns: Json
          }
        | {
            Args: {
              _action: string
              _expert_id?: string
              _next_status?: string
              _note?: string
              _order_id: string
              _photo_path?: string
              _reason: string
              _return_distances?: Json
              _staff_id?: string
              _stop_id?: string
            }
            Returns: Json
          }
      staff_courier_reassign_rider: {
        Args: { _expert_id: string; _order_id: string }
        Returns: Json
      }
      staff_courier_refund: {
        Args: { _amount: number; _order_id: string; _reason: string }
        Returns: Json
      }
      staff_courier_resolve_incident: {
        Args: {
          _order_id: string
          _pay_rider?: boolean
          _refund_amount?: number
          _resolution: string
        }
        Returns: Json
      }
      staff_courier_rider_ok: {
        Args: { _expert_id: string; _order_id: string }
        Returns: string
      }
      staff_courier_set_courier_type_active: {
        Args: { _id: string; _is_active: boolean }
        Returns: undefined
      }
      staff_courier_set_service_flag: {
        Args: { _city: string; _is_active: boolean; _service_key: string }
        Returns: Json
      }
      staff_courier_set_setting: {
        Args: { _key: string; _value: number }
        Returns: Json
      }
      staff_courier_set_vehicle_courier_type: {
        Args: {
          _courier_type_id: string
          _is_active: boolean
          _vehicle_type_id: string
        }
        Returns: undefined
      }
      staff_courier_set_vehicle_type_active: {
        Args: { _id: string; _is_active: boolean }
        Returns: undefined
      }
      staff_courier_set_zones: {
        Args: { _city: string; _zone_ids: string[] }
        Returns: Json
      }
      staff_courier_skip_scan: {
        Args: { _reason: string; _stop_id: string }
        Returns: Json
      }
      staff_courier_upsert_courier_type: {
        Args: {
          _extra_fee: number
          _icon: string
          _id: string
          _instructions: string
          _is_active: boolean
          _name: string
          _sort_order: number
        }
        Returns: string
      }
      staff_courier_upsert_rate: {
        Args: {
          _base_fare: number
          _city: string
          _commission_pct: number
          _customer_segment?: string
          _extra_drop_fee?: number
          _extra_pickup_fee?: number
          _id: string
          _included_km: number
          _max_drops?: number
          _max_pickups?: number
          _min_fare: number
          _per_km: number
          _platform_fee: number
          _return_per_km?: number
          _vehicle_type_id: string
        }
        Returns: string
      }
      staff_courier_upsert_vehicle_type: {
        Args: {
          _exclusions: string[]
          _icon: string
          _id: string
          _inclusions: string[]
          _is_active: boolean
          _max_weight_kg: number
          _name: string
          _required_documents: string[]
          _required_skill: string
          _sort_order: number
        }
        Returns: string
      }
      staff_courier_verify_stop: {
        Args: { _reason: string; _stop_id: string }
        Returns: Json
      }
      staff_courier_waive_charge: {
        Args: { _charge_id: string; _reason: string }
        Returns: Json
      }
      staff_create_business_account: {
        Args: { _business_name: string; _city: string; _phone: string }
        Returns: string
      }
      staff_create_city: {
        Args: {
          _copy_from: string
          _delivery: Json
          _name: string
          _prices: Json
          _state: string
          _state_code: string
          _vehicle_rates: Json
        }
        Returns: string
      }
      staff_create_service_catalogue_row: {
        Args: { _payload: Json }
        Returns: string
      }
      staff_create_training_broadcast: {
        Args: {
          _actor: string
          _address: Json
          _expert_ids: string[]
          _price_option_id: string
          _scheduled_date: string
          _scheduled_time_slot: string
          _visible_cities: string[]
        }
        Returns: Json
      }
      staff_customer_brief: {
        Args: { _ids: string[] }
        Returns: {
          full_name: string
          id: string
          phone: string
        }[]
      }
      staff_dashboard_drill: {
        Args: { _from: string; _metric: string; _service: string; _to: string }
        Returns: Json
      }
      staff_dashboard_money: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      staff_dashboard_overview: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      staff_dashboard_team: { Args: never; Returns: Json }
      staff_decide_merchant: {
        Args: { _decision: string; _merchant_id: string; _notes?: string }
        Returns: undefined
      }
      staff_decide_partner_skill: {
        Args: { _decision: string; _notes?: string; _skill_id: string }
        Returns: undefined
      }
      staff_decide_pending_reward: {
        Args: { _approve: boolean; _ledger_id: string; _reason?: string }
        Returns: boolean
      }
      staff_delete_banner: { Args: { _id: string }; Returns: undefined }
      staff_delete_city: { Args: { _id: string }; Returns: undefined }
      staff_delete_coupon: { Args: { _id: string }; Returns: undefined }
      staff_delete_customer_address: {
        Args: { _address_id: string }
        Returns: boolean
      }
      staff_delete_event_offer: { Args: { _id: string }; Returns: undefined }
      staff_delete_rejected_merchant: {
        Args: { _merchant_id: string; _reason: string }
        Returns: undefined
      }
      staff_delete_reward_program: {
        Args: { _force?: boolean; _id: string }
        Returns: undefined
      }
      staff_delete_service_catalogue_row: {
        Args: { _id: string }
        Returns: undefined
      }
      staff_delete_spin_event: {
        Args: { _event_id: string }
        Returns: undefined
      }
      staff_delete_wallet_adjustment: {
        Args: { _expected: Json; _ledger_id: string; _reason: string }
        Returns: undefined
      }
      staff_delivery_gst_check: {
        Args: { _from: string; _to: string }
        Returns: Json
      }
      staff_demand_top_names: {
        Args: { _city?: string; _service?: string }
        Returns: Json
      }
      staff_discard_payout_batch: {
        Args: { _batch_id: string; _reason: string }
        Returns: undefined
      }
      staff_dismiss_notification: {
        Args: { _dismissed?: boolean; _id: string }
        Returns: undefined
      }
      staff_dispatch_failure_stats: {
        Args: { _from: string; _to: string }
        Returns: {
          day: string
          failures: number
          refunded: number
        }[]
      }
      staff_edit_booking: {
        Args: { _booking_id: string; _payload: Json }
        Returns: undefined
      }
      staff_edit_payout_item: {
        Args: {
          _bonus: number
          _gross: number
          _item_id: string
          _reason: string
        }
        Returns: undefined
      }
      staff_edit_wallet_adjustment: {
        Args: {
          _adjustment_date: string
          _amount: number
          _expected: Json
          _ledger_id: string
          _reason: string
          _type: string
        }
        Returns: undefined
      }
      staff_expert_app_version_summary: {
        Args: { _min_code?: number }
        Returns: Json
      }
      staff_expert_kyc_decision: {
        Args: { _decision: string; _expert_id: string; _reason: string }
        Returns: undefined
      }
      staff_experts_without_device: {
        Args: never
        Returns: {
          city_id: string
          id: string
          is_online: boolean
          name: string
        }[]
      }
      staff_export_raw_pan_tds_report: {
        Args: { _fy_start_year: number }
        Returns: {
          gross_total: number
          net_total: number
          owner_name: string
          owner_type: string
          pan: string
          tds_total: number
        }[]
      }
      staff_find_customer: { Args: { _phone: string }; Returns: Json }
      staff_force_expert_offline: {
        Args: { _expert_id: string }
        Returns: undefined
      }
      staff_generate_merchant_payout_batch: { Args: never; Returns: string }
      staff_generate_payout_batch: { Args: never; Returns: string }
      staff_generate_payout_batch_range: {
        Args: {
          _batch_type: string
          _from: string
          _notes?: string
          _to: string
        }
        Returns: string
      }
      staff_generate_subscription_invoices: { Args: never; Returns: Json }
      staff_get_city_ops: {
        Args: { _city_id: string; _keys: string[] }
        Returns: Json
      }
      staff_get_clean_media: { Args: { _city: string }; Returns: Json }
      staff_get_referral_config: { Args: never; Returns: Json }
      staff_get_service_content: {
        Args: { _city: string; _service_key: string }
        Returns: Json
      }
      staff_handover_booking_expert: {
        Args: {
          _booking_id: string
          _new_expert_id: string
          _previous_payout: number
          _reason: string
        }
        Returns: Json
      }
      staff_insurance_stats: { Args: never; Returns: Json }
      staff_latest_my_adjustment: {
        Args: { _owner_id: string }
        Returns: string
      }
      staff_list_bulk_plans: { Args: never; Returns: Json }
      staff_list_category_suggestions: {
        Args: { _service: string }
        Returns: Json
      }
      staff_list_cities: { Args: never; Returns: Json }
      staff_list_customer_invoices: {
        Args: { _from: string; _q?: string; _service?: string; _to: string }
        Returns: Json
      }
      staff_list_expert_applications: {
        Args: { _status?: string }
        Returns: Json
      }
      staff_list_notifications: {
        Args: { _filter?: string }
        Returns: {
          detail: string
          dismissed_at: string
          event_at: string
          id: string
          kind: string
          notif_key: string
          read_at: string
          target: string
          target_id: string
          title: string
          unread_total: number
        }[]
      }
      staff_list_refunds_all: { Args: { _status: string }; Returns: Json }
      staff_list_unassigned_business_trips: { Args: never; Returns: Json }
      staff_list_unsigned_agreements: { Args: never; Returns: Json }
      staff_live_expert_counts: {
        Args: { _city_id: string; _service_key: string }
        Returns: Json
      }
      staff_log_export: {
        Args: { _has_phone: boolean; _name: string; _rows: number }
        Returns: undefined
      }
      staff_lucky_draw_delete_campaign: {
        Args: { _id: string }
        Returns: undefined
      }
      staff_lucky_draw_delete_prize: {
        Args: { _id: string }
        Returns: undefined
      }
      staff_lucky_draw_overview: {
        Args: { _campaign_id: string }
        Returns: Json
      }
      staff_lucky_draw_publish: {
        Args: { _campaign_id: string; _published: boolean }
        Returns: undefined
      }
      staff_lucky_draw_reset: {
        Args: { _campaign_id: string; _reason: string }
        Returns: undefined
      }
      staff_lucky_draw_run: { Args: { _campaign_id: string }; Returns: Json }
      staff_lucky_draw_save_campaign: {
        Args: { _id: string; _payload: Json }
        Returns: string
      }
      staff_lucky_draw_save_prize: {
        Args: { _campaign_id: string; _id: string; _payload: Json }
        Returns: string
      }
      staff_manual_adjustment_ids: {
        Args: { _owner_id: string }
        Returns: string[]
      }
      staff_mark_agreement_paper: {
        Args: { _agreement_id: string; _path: string }
        Returns: undefined
      }
      staff_mark_all_notifications_read: { Args: never; Returns: undefined }
      staff_mark_merchant_referral_earned: {
        Args: { _id: string }
        Returns: undefined
      }
      staff_mark_notification_read: {
        Args: { _id: string; _read?: boolean }
        Returns: undefined
      }
      staff_mark_payout_batch_paid: {
        Args: { _batch_id: string }
        Returns: undefined
      }
      staff_mark_payout_item_paid: {
        Args: { _item_id: string; _paid: boolean }
        Returns: undefined
      }
      staff_mark_settlement_paid: {
        Args: { _reference: string; _settlement_id: string }
        Returns: undefined
      }
      staff_mark_subscription_invoice_paid: {
        Args: { _invoice_id: string; _paid: boolean }
        Returns: undefined
      }
      staff_mark_tds_deposited: {
        Args: { _fy_start_year: number; _owner_id: string; _owner_type: string }
        Returns: number
      }
      staff_mark_ticket_seen: {
        Args: { _ticket_id: string }
        Returns: undefined
      }
      staff_merchant_raise_query: {
        Args: { _doc_types: string[]; _merchant_id: string; _notes: string }
        Returns: undefined
      }
      staff_merchant_referrals: { Args: never; Returns: Json }
      staff_move_banner: {
        Args: { _dir: number; _id: string }
        Returns: undefined
      }
      staff_my_cities: { Args: never; Returns: Json }
      staff_my_zone_ids: { Args: never; Returns: string[] }
      staff_notify_summary: {
        Args: { _from: string; _to: string }
        Returns: {
          converted: number
          day: string
          notified: number
          service_type: string
          tried: number
        }[]
      }
      staff_notify_waitlist_area: {
        Args: { _city?: string; _segment_id?: string }
        Returns: number
      }
      staff_offer_refundable: {
        Args: { _offer_id: string }
        Returns: {
          amount: number
          id: string
          razorpay_payment_id: string
        }[]
      }
      staff_partner_add_activity: {
        Args: {
          _date: string
          _notes: string
          _partner_id: string
          _paths: string[]
          _type: string
        }
        Returns: string
      }
      staff_partner_batch_approve: {
        Args: { _batch_id: string }
        Returns: undefined
      }
      staff_partner_batch_delete: {
        Args: { _batch_id: string; _reason: string }
        Returns: undefined
      }
      staff_partner_batch_mark_paid: {
        Args: { _batch_id: string; _paid_on: string; _reference: string }
        Returns: undefined
      }
      staff_partner_generate_payout: {
        Args: { _from: string; _notes?: string; _to: string }
        Returns: string
      }
      staff_partner_item_delete: {
        Args: { _item_id: string; _reason: string }
        Returns: undefined
      }
      staff_partner_kpi_live: { Args: { _partner_id: string }; Returns: Json }
      staff_partner_kpi_rerun: {
        Args: { _partner_id: string; _reason: string }
        Returns: Json
      }
      staff_partner_lifecycle: {
        Args: {
          _action: string
          _opts?: Json
          _partner_id: string
          _reason: string
        }
        Returns: Json
      }
      staff_partner_line_delete: {
        Args: { _line_id: string; _reason: string }
        Returns: undefined
      }
      staff_partner_line_edit: {
        Args: { _amount: number; _line_id: string; _reason: string }
        Returns: undefined
      }
      staff_partner_plan_upsert: { Args: { _p: Json }; Returns: string }
      staff_partner_review_meeting: {
        Args: { _done: boolean; _month: string; _partner_id: string }
        Returns: undefined
      }
      staff_partner_set_kyc: {
        Args: {
          _bank_verified: boolean
          _deposit: number
          _pan: string
          _partner_id: string
        }
        Returns: undefined
      }
      staff_partner_toggle: {
        Args: { _enabled: boolean; _program: string }
        Returns: undefined
      }
      staff_partner_update_settings: { Args: { _p: Json }; Returns: undefined }
      staff_partner_upsert: { Args: { _p: Json }; Returns: string }
      staff_party_agreements: {
        Args: { _party_id: string; _party_type: string }
        Returns: Json
      }
      staff_payout_batch_travel: {
        Args: { _batch_id: string }
        Returns: {
          owner_id: string
          travel: number
        }[]
      }
      staff_permanently_delete_user: {
        Args: { _confirm_phone: string; _user_id: string }
        Returns: Json
      }
      staff_reassign_expert: {
        Args: { _booking_id: string; _new_expert_id: string }
        Returns: undefined
      }
      staff_reassign_store_rider: {
        Args: { _expert_id: string; _order_id: string }
        Returns: Json
      }
      staff_recommend_application: {
        Args: { _id: string; _note: string }
        Returns: undefined
      }
      staff_record_payout_payment: {
        Args: {
          _item_id: string
          _mode?: string
          _notes?: string
          _paid: boolean
          _paid_on?: string
          _utr?: string
        }
        Returns: undefined
      }
      staff_redraw_zone_boundary: {
        Args: { _boundary: Json; _zone_id: string }
        Returns: undefined
      }
      staff_reject_booking: {
        Args: { _booking_id: string; _reason: string }
        Returns: undefined
      }
      staff_reject_category_suggestion: {
        Args: { _id: string; _reason: string }
        Returns: Json
      }
      staff_remove_service_holiday: {
        Args: { _holiday_id: string }
        Returns: Json
      }
      staff_reopen_service_today: {
        Args: { _service_key: string }
        Returns: Json
      }
      staff_reopen_started_booking: {
        Args: { _booking_id: string; _reason: string }
        Returns: undefined
      }
      staff_reorder_homepage_sections: {
        Args: { _orders: Json }
        Returns: undefined
      }
      staff_require_banner_staff: { Args: never; Returns: undefined }
      staff_require_super_admin: { Args: never; Returns: undefined }
      staff_reschedule_booking: {
        Args: {
          _booking_id: string
          _date: string
          _reason?: string
          _slot: string
        }
        Returns: undefined
      }
      staff_reset_clean_media: { Args: { _city: string }; Returns: Json }
      staff_reset_receiver_location: {
        Args: { _reason: string; _receiver_id: string }
        Returns: Json
      }
      staff_reset_service_content: {
        Args: { _city: string; _service_key: string }
        Returns: Json
      }
      staff_resolve_category_suggestion: {
        Args: {
          _id: string
          _image_path?: string
          _mode: string
          _name_en?: string
          _name_mr?: string
          _target_id?: string
        }
        Returns: Json
      }
      staff_retry_refund: {
        Args: { _id: string; _kind: string }
        Returns: undefined
      }
      staff_retry_store_refund: {
        Args: { _order_id: string }
        Returns: undefined
      }
      staff_reverse_merchant_referral: {
        Args: { _id: string; _reason: string }
        Returns: undefined
      }
      staff_reverse_referral_reward: {
        Args: { _reason: string; _txn_id: string }
        Returns: undefined
      }
      staff_reverse_reward: {
        Args: { _ledger_id: string; _reason: string }
        Returns: undefined
      }
      staff_review_expert_application: {
        Args: { _action: string; _id: string; _note?: string; _reason?: string }
        Returns: Json
      }
      staff_review_product_changes: {
        Args: { _approve: boolean; _note?: string; _product_id: string }
        Returns: Json
      }
      staff_reward_ledger_search: {
        Args: {
          _actor_type?: string
          _from?: string
          _limit?: number
          _program_id?: string
          _search?: string
          _to?: string
        }
        Returns: {
          actor_id: string
          actor_name: string
          actor_phone: string
          actor_type: string
          credited_at: string
          id: string
          notes: string
          program_id: string
          program_name: string
          reversal_reason: string
          reversed_at: string
          reward_type: string
          reward_value: number
          status: string
          trigger_event_ref: string
        }[]
      }
      staff_reward_period_preview: {
        Args: { _period: string; _period_start: string }
        Returns: {
          active_days: number
          amount: number
          category: string
          expert_id: string
          expert_name: string
          hours: number
          orders: number
          program_id: string
          program_name: string
          qualifies: boolean
          reason: string
          slab: string
        }[]
      }
      staff_reward_program_stats: {
        Args: { _from?: string; _to?: string }
        Returns: {
          last_credited_at: string
          program_id: string
          reversed_count: number
          times_triggered: number
          total_value: number
        }[]
      }
      staff_role: { Args: never; Returns: string }
      staff_run_reward_period_jobs: {
        Args: { _period_start?: string }
        Returns: number
      }
      staff_save_agreement_template: {
        Args: {
          _body: string
          _reaccept: boolean
          _title: string
          _type: string
        }
        Returns: Json
      }
      staff_save_app_versions: { Args: { _patch: Json }; Returns: undefined }
      staff_save_banner: { Args: { _p: Json }; Returns: string }
      staff_save_capacity_message: {
        Args: { _payload: Json }
        Returns: undefined
      }
      staff_save_clean_media: {
        Args: { _city: string; _payload: Json }
        Returns: Json
      }
      staff_save_company_profile: { Args: { _p: Json }; Returns: undefined }
      staff_save_service_content: {
        Args: { _city: string; _payload: Json; _service_key: string }
        Returns: Json
      }
      staff_save_wallet_bonus_rule: {
        Args: { _id: string; _p: Json }
        Returns: string
      }
      staff_seal_assign_batch: {
        Args: {
          _batch_id: string
          _charge_amount?: number
          _merchant_id: string
        }
        Returns: Json
      }
      staff_seal_batch_export: {
        Args: { _batch_id: string }
        Returns: {
          code: string
          printed_text: string
          qr_payload: string
          serial: number
        }[]
      }
      staff_seal_create_batch: {
        Args: { _notes?: string; _serial_from: number; _serial_to: number }
        Returns: Json
      }
      staff_seal_lookup: { Args: { _raw: string }; Returns: Json }
      staff_seal_reassign_batch: {
        Args: {
          _batch_id: string
          _charge_amount?: number
          _merchant_id?: string
          _reason?: string
          _refund_amount?: number
        }
        Returns: Json
      }
      staff_seal_void: {
        Args: { _code: string; _reason: string }
        Returns: Json
      }
      staff_send_agreement: {
        Args: { _party_id: string; _party_type: string; _type?: string }
        Returns: number
      }
      staff_send_campaign: { Args: { _id: string }; Returns: number }
      staff_send_campaign_test: {
        Args: { _id: string; _phone: string }
        Returns: Json
      }
      staff_send_support_attachment: {
        Args: { _body: string; _path: string; _ticket_id: string }
        Returns: undefined
      }
      staff_send_support_message: {
        Args: { _body: string; _ticket_id: string }
        Returns: string
      }
      staff_set_app_versions: {
        Args: {
          _current_version?: string
          _latest_version_code?: number
          _min_supported_version?: string
          _min_supported_version_code?: number
          _play_store_url?: string
        }
        Returns: Json
      }
      staff_set_availability_override: {
        Args: {
          _is_unavailable: boolean
          _reason: string
          _target_id: string
          _target_type: string
          _unavailable_from: string
          _unavailable_until: string
        }
        Returns: string
      }
      staff_set_band_capacity: {
        Args: {
          _city_id: string
          _date: string
          _day: number
          _evening: number
          _morning: number
          _service_key: string
        }
        Returns: undefined
      }
      staff_set_banner_active: {
        Args: { _active: boolean; _id: string }
        Returns: undefined
      }
      staff_set_booking_location: {
        Args: {
          _area: string
          _booking_id: string
          _city: string
          _full_address: string
          _lat: number
          _lng: number
          _pincode: string
        }
        Returns: undefined
      }
      staff_set_booking_note: {
        Args: { _booking_id: string; _note: string }
        Returns: undefined
      }
      staff_set_booking_refund: {
        Args: {
          _booking_id: string
          _refund_amount: number
          _refund_id: string
          _refund_status: string
        }
        Returns: Json
      }
      staff_set_business_proof_settings: {
        Args: {
          _drop_proof_mode: string
          _merchant_id: string
          _proof_retention_days: number
          _reason?: string
        }
        Returns: Json
      }
      staff_set_cancel_fee: {
        Args: { _rider_share_pct: number; _type: string; _value: number }
        Returns: Json
      }
      staff_set_city_access: {
        Args: { _city_ids: string[]; _staff_user_id: string }
        Returns: undefined
      }
      staff_set_city_ops: {
        Args: { _city_id: string; _values: Json }
        Returns: undefined
      }
      staff_set_city_price: {
        Args: { _city_id: string; _opt: string; _patch: Json }
        Returns: undefined
      }
      staff_set_city_service: {
        Args: { _city_id: string; _patch: Json; _service_key: string }
        Returns: undefined
      }
      staff_set_city_status: {
        Args: { _id: string; _status: string }
        Returns: undefined
      }
      staff_set_commission_rule_active: {
        Args: { _id: string; _is_active: boolean }
        Returns: undefined
      }
      staff_set_coupon_active: {
        Args: { _active: boolean; _id: string }
        Returns: undefined
      }
      staff_set_coupon_categories: {
        Args: { _category_ids: string[]; _id: string }
        Returns: undefined
      }
      staff_set_coupon_free_service: {
        Args: { _id: string; _price_option_id: string }
        Returns: undefined
      }
      staff_set_delivery_status: {
        Args: { _merchant_id: string; _reason: string; _status: string }
        Returns: undefined
      }
      staff_set_expert_growth_partner: {
        Args: { _expert_id: string; _partner_id: string }
        Returns: undefined
      }
      staff_set_expert_leave_today: {
        Args: { _expert_id: string; _on: boolean }
        Returns: undefined
      }
      staff_set_expert_onboarding: {
        Args: { _expert_id: string; _payload: Json }
        Returns: undefined
      }
      staff_set_expert_zones: {
        Args: { _expert_id: string; _primary?: string; _zone_ids: string[] }
        Returns: undefined
      }
      staff_set_finance_flag: {
        Args: { _key: string; _value: boolean }
        Returns: undefined
      }
      staff_set_homepage_section_active: {
        Args: { _active: boolean; _id: string }
        Returns: undefined
      }
      staff_set_last_order_buffer: {
        Args: { _minutes: number; _service_key: string }
        Returns: Json
      }
      staff_set_lead_status: {
        Args: { _kind: string; _lead_id: string; _status: string }
        Returns: boolean
      }
      staff_set_merchant_agreement_setting: {
        Args: { _require: boolean }
        Returns: undefined
      }
      staff_set_merchant_agreement_terms: {
        Args: { _deposit: number; _fee: number; _merchant_id: string }
        Returns: undefined
      }
      staff_set_merchant_commission: {
        Args: { _merchant_id: string; _pct: number }
        Returns: Json
      }
      staff_set_merchant_commission_mode: {
        Args: {
          _merchant_id: string
          _mode: string
          _mrp_pct: number
          _other_pct: number
        }
        Returns: Json
      }
      staff_set_merchant_fee_tier: {
        Args: { _fee_tier_id: string; _merchant_id: string }
        Returns: undefined
      }
      staff_set_merchant_modules: {
        Args: {
          _delivery_enabled: boolean
          _merchant_id: string
          _reason: string
          _store_enabled: boolean
        }
        Returns: undefined
      }
      staff_set_merchant_pay_on_failure: {
        Args: { _on: boolean; _order_id: string; _reason: string }
        Returns: Json
      }
      staff_set_merchant_status: {
        Args: { _merchant_id: string; _reason: string; _status: string }
        Returns: undefined
      }
      staff_set_merchant_tax_ids: {
        Args: { _gstin: string; _merchant_id: string; _pan: string }
        Returns: undefined
      }
      staff_set_milestone_active: {
        Args: { _active: boolean; _id: string }
        Returns: undefined
      }
      staff_set_ops_setting: {
        Args: { _key: string; _value: string }
        Returns: undefined
      }
      staff_set_outside_zone_policy: {
        Args: { _city: string; _policy: string }
        Returns: string
      }
      staff_set_pan: {
        Args: { _owner_id: string; _owner_type: string; _pan: string }
        Returns: undefined
      }
      staff_set_payout_item_removed: {
        Args: { _item_id: string; _reason?: string; _removed: boolean }
        Returns: undefined
      }
      staff_set_plan_active: {
        Args: { _active: boolean; _id: string; _kind: string; _reason?: string }
        Returns: Json
      }
      staff_set_reward_program_active: {
        Args: { _id: string; _is_active: boolean }
        Returns: undefined
      }
      staff_set_sac_codes: { Args: { _codes: Json }; Returns: undefined }
      staff_set_service_focus: {
        Args: {
          _live_service_key: string
          _message_en?: string
          _message_mr?: string
          _others_status?: string
        }
        Returns: Json
      }
      staff_set_service_holiday: {
        Args: {
          _end_date?: string
          _reason?: string
          _reason_mr?: string
          _service_key: string
          _start_date: string
        }
        Returns: Json
      }
      staff_set_service_hours: {
        Args: {
          _close_time: string
          _is_closed?: boolean
          _open_time: string
          _service_key: string
          _weekday: number
        }
        Returns: Json
      }
      staff_set_service_hours_enabled: {
        Args: { _enabled: boolean; _service_key: string }
        Returns: Json
      }
      staff_set_service_status: {
        Args: {
          _message_en?: string
          _message_mr?: string
          _resume_at?: string
          _service_key: string
          _status: string
        }
        Returns: Json
      }
      staff_set_service_visible: {
        Args: { _active: boolean; _flag_id: string }
        Returns: Json
      }
      staff_set_slot_full: {
        Args: {
          _city_id: string
          _date: string
          _full: boolean
          _reason: string
          _service_key: string
          _start_hour: number
          _start_minute: number
        }
        Returns: undefined
      }
      staff_set_staff_user_zones: {
        Args: { _staff_user_id: string; _zone_ids: string[] }
        Returns: undefined
      }
      staff_set_store_slug: {
        Args: { _merchant_id: string; _slug: string }
        Returns: string
      }
      staff_set_user_deleted: {
        Args: { _deleted: boolean; _user_id: string }
        Returns: Json
      }
      staff_set_vehicle_archived: {
        Args: { _archived: boolean; _id: string }
        Returns: boolean
      }
      staff_set_view_city: { Args: { _city_id: string }; Returns: undefined }
      staff_set_wallet_bonus_days: {
        Args: { _days: number }
        Returns: undefined
      }
      staff_set_zone_off: {
        Args: {
          _cell: string
          _off: boolean
          _reason?: string
          _until?: string
        }
        Returns: Json
      }
      staff_set_zone_outer_pockets: {
        Args: { _cell: string; _fee: number; _pockets: Json }
        Returns: Json
      }
      staff_set_zone_pricing: {
        Args: {
          _cell: string
          _expert_share_pct: number
          _is_active: boolean
          _services: string[]
          _travel_fee: number
          _zone_type: string
        }
        Returns: Json
      }
      staff_slot_band_summary:
        | { Args: { _date: string; _service_key: string }; Returns: Json }
        | {
            Args: { _city_id: string; _date: string; _service_key: string }
            Returns: Json
          }
      staff_soft_delete_booking: {
        Args: { _booking_id: string; _reason: string }
        Returns: undefined
      }
      staff_soft_delete_merchant: {
        Args: { _merchant_id: string; _reason: string }
        Returns: Json
      }
      staff_soft_delete_zone: {
        Args: { _reason: string; _zone_id: string }
        Returns: undefined
      }
      staff_solar_settings: {
        Args: { _city_id: string; _patch?: Json }
        Returns: Json
      }
      staff_spin_export: {
        Args: { _event_id: string }
        Returns: {
          name: string
          phone: string
          prize: string
          prize_type: string
          redeemed_at: string
          redemption_code: string
          won_at: string
        }[]
      }
      staff_spin_mark_redeemed: {
        Args: { _draw_id: string; _gate: string; _reason: string }
        Returns: Json
      }
      staff_spin_redeem: { Args: { _code: string }; Returns: Json }
      staff_spin_redemptions: { Args: { _event_id: string }; Returns: Json }
      staff_spin_save: {
        Args: { _event: Json; _prizes: Json }
        Returns: string
      }
      staff_spin_scan_check: { Args: { _code: string }; Returns: Json }
      staff_spin_scan_redeem: {
        Args: { _code: string; _gate: string }
        Returns: Json
      }
      staff_spin_set_prize_expiry: {
        Args: { _expires_at: string; _prize_id: string }
        Returns: undefined
      }
      staff_spin_stats: { Args: { _event_id: string }; Returns: Json }
      staff_store_cancel_refund: {
        Args: {
          _amount?: number
          _mode?: string
          _order_id: string
          _reason: string
        }
        Returns: Json
      }
      staff_store_reassign: { Args: { _order_id: string }; Returns: Json }
      staff_sync_notifications: { Args: never; Returns: undefined }
      staff_tag_wallet_adjustment: {
        Args: { _expense_category: string; _ledger_id: string; _tag: string }
        Returns: undefined
      }
      staff_tax_report: { Args: { _month: string }; Returns: Json }
      staff_tax_report_ext: { Args: { _month: string }; Returns: Json }
      staff_tds_report: {
        Args: { _fy_start_year: number }
        Returns: {
          deposited_total: number
          gross_total: number
          items: number
          net_total: number
          owner_id: string
          owner_name: string
          owner_type: string
          pan_last4: string
          tds_total: number
        }[]
      }
      staff_touch_login: { Args: never; Returns: undefined }
      staff_transfer_completed_work: {
        Args: { _booking_id: string; _new_expert_id: string; _reason: string }
        Returns: Json
      }
      staff_undo_service_focus: { Args: { _undo_token: string }; Returns: Json }
      staff_update_booking_location: {
        Args: {
          _address: string
          _booking_id: string
          _lat: number
          _lng: number
          _reason: string
        }
        Returns: undefined
      }
      staff_update_booking_status: {
        Args: { _booking_id: string; _new_status: string; _note?: string }
        Returns: undefined
      }
      staff_update_deletion_request: {
        Args: { _note?: string; _request_id: string; _status: string }
        Returns: undefined
      }
      staff_update_dispatch_config: {
        Args: { _payload: Json }
        Returns: undefined
      }
      staff_update_merchant_referral_config: {
        Args: {
          _active: boolean
          _days: number
          _reward: number
          _target: number
        }
        Returns: undefined
      }
      staff_update_referral_config: {
        Args: { _is_active: boolean; _reward: number }
        Returns: undefined
      }
      staff_update_referral_rewards: {
        Args: {
          _booking_reward: number
          _is_active?: boolean
          _milestone_referrals?: number
          _milestone_reward_coins?: number
          _signup_reward: number
        }
        Returns: Json
      }
      staff_update_service_price: {
        Args: { _id: string; _payload: Json }
        Returns: undefined
      }
      staff_update_support_ticket: {
        Args: {
          _note?: string
          _resolution?: string
          _resolution_outcome?: string
          _status: string
          _ticket_id: string
        }
        Returns: undefined
      }
      staff_update_tax_setting: {
        Args: { _active: boolean; _key: string; _rate: number }
        Returns: undefined
      }
      staff_update_user: {
        Args: {
          _email: string
          _full_name: string
          _preferred_language: string
          _user_id: string
        }
        Returns: Json
      }
      staff_update_vehicle_lead: {
        Args: {
          _assigned_to: string
          _lead_id: string
          _next_followup_date: string
          _note: string
          _status: string
        }
        Returns: boolean
      }
      staff_update_zone: {
        Args: { _payload: Json; _zone_id: string }
        Returns: undefined
      }
      staff_upsert_business_profile: {
        Args: {
          _auto_qty_enabled: boolean
          _auto_time_enabled: boolean
          _batch_capacity: number
          _business_name: string
          _city: string
          _courier_type_id: string
          _gstin: string
          _low_balance_threshold: number
          _merchant_id: string
          _qty_threshold: number
          _time_slab_minutes: number
          _vehicle_type_id: string
        }
        Returns: undefined
      }
      staff_upsert_campaign: {
        Args: {
          _audience: string
          _body: string
          _coupon_id: string
          _deep_link: string
          _id: string
          _image_url: string
          _show_in_offers: boolean
          _target_user_ids?: string[]
          _title: string
        }
        Returns: string
      }
      staff_upsert_commission_rule: {
        Args: {
          _expert_type: string
          _expert_value: number
          _id: string
          _is_active: boolean
          _min_hq_share: number
          _notes: string
          _partner_type: string
          _partner_value: number
          _price_option_id: string
          _scope: string
        }
        Returns: string
      }
      staff_upsert_coupon: {
        Args: {
          _audience: string
          _code: string
          _description: string
          _discount_type: string
          _discount_value: number
          _id: string
          _max_discount: number
          _min_order_amount: number
          _per_user_limit: number
          _show_in_list?: boolean
          _title: string
          _total_usage_limit: number
          _valid_from: string
          _valid_until: string
        }
        Returns: string
      }
      staff_upsert_customer_address: {
        Args: {
          _address_id: string
          _area: string
          _city: string
          _full_address: string
          _is_default: boolean
          _label: string
          _latitude: number
          _longitude: number
          _pincode: string
          _user_id: string
        }
        Returns: string
      }
      staff_upsert_dispatch_plan: {
        Args: {
          _cost_per_extra_trip?: number
          _id: string
          _is_active?: boolean
          _manual_enabled: boolean
          _max_drops_per_batch: number
          _name: string
          _qty_enabled: boolean
          _qty_threshold: number
          _slot_times: string[]
          _slots_enabled: boolean
          _time_per_drop_min?: number
        }
        Returns: string
      }
      staff_upsert_event_offer: { Args: { _p: Json }; Returns: string }
      staff_upsert_expert: { Args: { _payload: Json }; Returns: string }
      staff_upsert_fee_tier: { Args: { _payload: Json }; Returns: string }
      staff_upsert_homepage_section: {
        Args: { _payload: Json }
        Returns: string
      }
      staff_upsert_legal_page: { Args: { _payload: Json }; Returns: string }
      staff_upsert_milestone_program: {
        Args: {
          _description: string
          _id: string
          _name: string
          _required_referrals: number
          _reward_discount_type: string
          _reward_discount_value: number
          _reward_max_discount: number
          _reward_min_order_amount: number
          _reward_validity_days: number
        }
        Returns: string
      }
      staff_upsert_notification_sound: {
        Args: { _payload: Json }
        Returns: string
      }
      staff_upsert_pickup_point: {
        Args: {
          _address: string
          _contact_name: string
          _contact_phone: string
          _id: string
          _is_active?: boolean
          _is_default?: boolean
          _lat: number
          _lng: number
          _merchant_id: string
          _name: string
        }
        Returns: string
      }
      staff_upsert_pricing_plan: {
        Args: {
          _base_fare: number
          _cancel_fee_type?: string
          _cancel_fee_value?: number
          _commission_pct: number
          _drop_count_basis?: string
          _extra_drop_fee: number
          _id: string
          _included_km: number
          _is_active?: boolean
          _min_fare: number
          _name: string
          _per_km: number
          _return_per_km: number
        }
        Returns: string
      }
      staff_upsert_product: {
        Args: { _payload: Json; _product_id?: string; _store_id: string }
        Returns: Json
      }
      staff_upsert_reward_program: {
        Args: {
          _actor_type: string
          _condition: Json
          _id: string
          _is_active: boolean
          _name: string
          _recurrence: string
          _reward_type: string
          _reward_value: number
          _trigger_type: string
          _valid_from: string
          _valid_until: string
        }
        Returns: string
      }
      staff_upsert_task_detail: { Args: { _payload: Json }; Returns: string }
      staff_upsert_vehicle: {
        Args: {
          _booking_id: string
          _consent: boolean
          _customer_name: string
          _customer_phone: string
          _expert_id: string
          _id: string
          _insurance_expiry: string
          _insurer: string
          _make_model: string
          _photos: string[]
          _puc_expiry: string
          _reg_number: string
          _vehicle_type: string
        }
        Returns: Json
      }
      staff_validate_training_experts: {
        Args: { _city?: string; _ids: string[] }
        Returns: undefined
      }
      staff_verify_end_otp: {
        Args: { _booking_id: string; _otp: string }
        Returns: undefined
      }
      staff_verify_start_otp: {
        Args: { _booking_id: string; _otp: string }
        Returns: undefined
      }
      staff_wallet_adjust:
        | {
            Args: {
              _amount: number
              _owner_id: string
              _owner_type: string
              _reason: string
              _type: string
            }
            Returns: string
          }
        | {
            Args: {
              _adjustment_date: string
              _amount: number
              _owner_id: string
              _owner_type: string
              _reason: string
              _type: string
            }
            Returns: string
          }
        | {
            Args: {
              _amount: number
              _bucket: string
              _reason: string
              _user_id: string
            }
            Returns: Json
          }
      staff_wallet_ledger: { Args: { _user_id: string }; Returns: Json }
      staff_wallet_overview: { Args: { _q?: string }; Returns: Json }
      staff_wallet_refund_in: {
        Args: {
          _amount: number
          _reason: string
          _ref_id: string
          _ref_type: string
          _user_id: string
        }
        Returns: Json
      }
      staff_zone_ids: { Args: { _auth_user_id: string }; Returns: string[] }
      start_offer_payment: {
        Args: { p_device_key: string; p_offer_id: string }
        Returns: Json
      }
      start_service: { Args: { _booking_id: string }; Returns: string }
      store_attach_payment: {
        Args: { _order_id: string; _rzp_order_id: string }
        Returns: Json
      }
      store_audit: {
        Args: {
          _action: string
          _after: Json
          _before: Json
          _order_id: string
        }
        Returns: undefined
      }
      store_cancel_order: {
        Args: { _order_id: string; _reason?: string }
        Returns: Json
      }
      store_checkout_quote: {
        Args: {
          _address_id: string
          _coupon_code?: string
          _items: Json
          _merchant_id: string
          _use_wallet?: boolean
        }
        Returns: Json
      }
      store_commission_snapshot:
        | {
            Args: { _items_total: number; _merchant_id: string }
            Returns: Json
          }
        | {
            Args: {
              _items_total: number
              _merchant_id: string
              _mrp_total: number
            }
            Returns: Json
          }
      store_confirm_payment: {
        Args: { _order_id: string; _payment_id: string; _rzp_order_id: string }
        Returns: Json
      }
      store_courier_fare: {
        Args: { _drop_lat: number; _drop_lng: number; _merchant_id: string }
        Returns: Json
      }
      store_create_courier_job: { Args: { _order_id: string }; Returns: string }
      store_create_order: {
        Args: {
          _address_id: string
          _items: Json
          _merchant_id: string
          _note?: string
          _payment_mode?: string
        }
        Returns: Json
      }
      store_delivery_quote: { Args: { _items_total: number }; Returns: Json }
      store_dispatch_refund_job: { Args: never; Returns: undefined }
      store_expire_unpaid: { Args: never; Returns: number }
      store_get_delivery_otp: { Args: { _order_id: string }; Returns: Json }
      store_is_open_now: { Args: { _merchant_id: string }; Returns: boolean }
      store_mark_refund: {
        Args: { _order_id: string; _reason: string }
        Returns: undefined
      }
      store_max_radius_km: { Args: never; Returns: number }
      store_my_orders: { Args: never; Returns: Json }
      store_no_rider_minutes: {
        Args: { _store_order_id: string }
        Returns: number
      }
      store_place_order: {
        Args: {
          _address_id: string
          _coupon_code?: string
          _items: Json
          _merchant_id: string
          _note?: string
          _use_wallet?: boolean
        }
        Returns: Json
      }
      store_quote_delivery: {
        Args: { _address_id: string; _merchant_id: string }
        Returns: Json
      }
      store_refund_full: {
        Args: { _cause: string; _destination: string; _order_id: string }
        Returns: Json
      }
      store_restock: { Args: { _order_id: string }; Returns: undefined }
      store_set_status: {
        Args: {
          _action: string
          _extra?: Json
          _order_id: string
          _status: string
        }
        Returns: undefined
      }
      store_setting: {
        Args: { _default: number; _key: string }
        Returns: number
      }
      store_slugify: { Args: { _text: string }; Returns: string }
      store_sweeper: { Args: never; Returns: undefined }
      store_unique_slug: {
        Args: { _base: string; _merchant_id: string }
        Returns: string
      }
      submit_booking_review: {
        Args: { _booking_id: string; _rating: number; _review: string }
        Returns: undefined
      }
      submit_demand_request: {
        Args: {
          _address_text?: string
          _area?: string
          _city: string
          _lat?: number
          _lng?: number
          _phone?: string
          _services: string[]
          _source?: string
          _wanted_names?: string[]
        }
        Returns: Json
      }
      submit_store_rating: {
        Args: { p_comment?: string; p_order_id: string; p_rating: number }
        Returns: string
      }
      support_mark_seen_by_user: {
        Args: { _ticket_id: string }
        Returns: undefined
      }
      support_mark_ticket_read: {
        Args: { _ticket_id: string }
        Returns: undefined
      }
      system_accept_booking_after_payment: {
        Args: { _booking_id: string }
        Returns: undefined
      }
      system_auto_cancel_booking_no_expert: {
        Args: {
          _booking_id: string
          _refund_amount: number
          _refund_id: string
          _refund_status: string
        }
        Returns: Json
      }
      system_check_commerce_alerts: { Args: never; Returns: undefined }
      system_check_no_accept_alerts: { Args: never; Returns: string[] }
      system_coins_release: { Args: { _order_id: string }; Returns: number }
      system_coins_reserve: {
        Args: { _coins: number; _order_id: string; _user_id: string }
        Returns: number
      }
      system_confirm_wallet_topup: {
        Args: {
          _amount_paise: number
          _payment_id: string
          _razorpay_order_id: string
        }
        Returns: Json
      }
      system_coupon_release: { Args: { _order_id: string }; Returns: undefined }
      system_coupon_reserve: {
        Args: {
          _base_amount: number
          _category_id?: string
          _code: string
          _duration_minutes: number
          _order_id: string
          _user_id: string
        }
        Returns: Json
      }
      system_credit_referral_for_booking: {
        Args: { _booking_id: string }
        Returns: undefined
      }
      system_fulfill_payment_intent: {
        Args: { _order_id: string; _payment_id: string }
        Returns: string
      }
      system_list_expired_unassigned_bookings: {
        Args: never
        Returns: {
          broadcast_started_at: string
          created_at: string
          id: string
          minutes: number
          price: number
          razorpay_payment_id: string
          total_amount: number
        }[]
      }
      system_mark_dispatch_whatsapp: {
        Args: { _event_id: string }
        Returns: undefined
      }
      system_mark_offer_paid: {
        Args: {
          _amount?: number
          _amount_paise?: number
          _payment_id: string
          _razorpay_order_id: string
        }
        Returns: Json
      }
      system_mark_offer_payment_failed: {
        Args: { _razorpay_order_id: string }
        Returns: undefined
      }
      system_mark_offer_refunded: {
        Args: { _redemption_id: string; _refund_id: string }
        Returns: undefined
      }
      system_mark_waitlist_whatsapp: {
        Args: { _event_id: string }
        Returns: undefined
      }
      system_pending_dispatch_whatsapp: {
        Args: never
        Returns: {
          alert_type: string
          booking_id: string
          city: string
          event_id: string
          numbers: string[]
          service_label: string
          template_name: string
        }[]
      }
      system_pending_waitlist_whatsapp: {
        Args: never
        Returns: {
          city: string
          customer_name: string
          event_id: string
          numbers: string[]
          phone: string
          template_name: string
        }[]
      }
      system_send_marketing_campaign: {
        Args: { _campaign_id: string }
        Returns: number
      }
      system_set_booking_refund_state: {
        Args: {
          _booking_id: string
          _refund_amount?: number
          _refund_attempts?: number
          _refund_error?: string
          _refund_id?: string
          _refund_next_attempt_at?: string
          _refund_status: string
        }
        Returns: undefined
      }
      system_set_offer_order: {
        Args: { _order_id: string; _redemption_id: string }
        Returns: undefined
      }
      system_set_wallet_topup_order: {
        Args: { _id: string; _order_id: string }
        Returns: undefined
      }
      system_store_mark_paid: {
        Args: { _payment_id: string; _rzp_order_id: string }
        Returns: boolean
      }
      tax_rate: { Args: { _key: string }; Returns: number }
      training_create_booking: {
        Args: {
          _actor: string
          _address: Json
          _expert_id: string
          _price_option_id: string
          _scheduled_date: string
          _scheduled_time_slot: string
        }
        Returns: Json
      }
      training_delete_bookings: {
        Args: {
          _actor: string
          _expert_id: string
          _from: string
          _ids: string[]
          _to: string
        }
        Returns: Json
      }
      training_set_expert_mode: {
        Args: { _actor: string; _expert_id: string; _mode: string }
        Returns: Json
      }
      undo_event_redemption: {
        Args: { p_redemption_id: string }
        Returns: Json
      }
      upsert_product: {
        Args: { _payload: Json; _product_id?: string; _store_id: string }
        Returns: Json
      }
      verify_commission_parity: {
        Args: never
        Returns: {
          customer_price: number
          label: string
          legacy_expert: number
          legacy_partner: number
          matches: boolean
          new_expert: number
          new_partner: number
          price_option_id: string
        }[]
      }
      verify_login_pin: {
        Args: { p_phone: string; p_pin: string; p_user_type: string }
        Returns: {
          auth_user_id: string
          retry_after_seconds: number
          status: string
        }[]
      }
      verify_login_pin_internal: {
        Args: { p_phone: string; p_pin: string }
        Returns: Json
      }
      wa_attribute_bookings: { Args: never; Returns: number }
      wa_broadcast_list: { Args: { _limit?: number }; Returns: Json }
      wa_claim_pending: {
        Args: { _broadcast_id: string; _limit: number }
        Returns: {
          booked_at: string | null
          booking_id: string | null
          broadcast_id: string
          claimed_at: string | null
          customer_id: string | null
          error: string | null
          id: string
          name: string | null
          phone: string
          sent_at: string | null
          status: string
        }[]
        SetofOptions: {
          from: "*"
          to: "wa_broadcast_recipients"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      wa_refresh_counts: { Args: { _broadcast_id: string }; Returns: undefined }
      wallet_bonus_days: { Args: never; Returns: number }
      wallet_bonus_lots: {
        Args: { _uid: string }
        Returns: {
          credited_at: string
          expires_at: string
          ledger_id: string
          remaining: number
        }[]
      }
      wallet_expire_bonuses: { Args: never; Returns: number }
      wallet_post: {
        Args: {
          _amount: number
          _bucket: string
          _by: string
          _expires: string
          _reason: string
          _ref_id: string
          _ref_type: string
          _type: string
          _uid: string
        }
        Returns: Json
      }
      wallet_return: {
        Args: {
          _reason: string
          _ref_id: string
          _ref_type: string
          _uid: string
        }
        Returns: number
      }
      wallet_send_expiry_reminders: { Args: never; Returns: number }
      wallet_spend: {
        Args: {
          _amount: number
          _bonus_first?: boolean
          _partial?: boolean
          _reason: string
          _ref_id: string
          _ref_type: string
          _type: string
          _uid: string
        }
        Returns: Json
      }
      zone_decide: {
        Args: { _city: string; _lat: number; _lng: number }
        Returns: Json
      }
      zone_delete_impact: { Args: { _zone_id: string }; Returns: Json }
      zone_in_pocket: {
        Args: { _lat: number; _lng: number; _pockets: Json }
        Returns: boolean
      }
      zone_is_off_at: { Args: { _lat: number; _lng: number }; Returns: boolean }
      zone_lookup: { Args: { _lat: number; _lng: number }; Returns: Json }
      zv2_assert_no_overlap: { Args: { _city: string }; Returns: undefined }
      zv2_cell_refs: { Args: { _cell: string }; Returns: Json }
      zv2_cities: { Args: never; Returns: Json }
      zv2_clean: { Args: { _g: unknown }; Returns: unknown }
      zv2_delete_cell: {
        Args: { _cell: string; _move_to?: string }
        Returns: Json
      }
      zv2_fill_gaps_apply: {
        Args: { _as_new?: number[]; _city: string }
        Returns: Json
      }
      zv2_fill_gaps_preview: { Args: { _city: string }; Returns: Json }
      zv2_from_jsonb: { Args: { _b: Json }; Returns: unknown }
      zv2_gap_pieces: {
        Args: { _city: string }
        Returns: {
          area_m2: number
          geom: unknown
          idx: number
          target: string
        }[]
      }
      zv2_merge: { Args: { _a: string; _b: string }; Returns: Json }
      zv2_move_point: {
        Args: {
          _city: string
          _lat: number
          _lng: number
          _old_lat: number
          _old_lng: number
        }
        Returns: Json
      }
      zv2_nearest_live_zone: {
        Args: { _lat: number; _lng: number }
        Returns: string
      }
      zv2_normalize: { Args: { _city: string }; Returns: number }
      zv2_outer_pockets: { Args: { _city: string }; Returns: Json }
      zv2_outside_zone_bookings: { Args: { _city: string }; Returns: Json }
      zv2_remap_zone: {
        Args: { _new: string; _old: string }
        Returns: undefined
      }
      zv2_require: {
        Args: { _city: string; _super?: boolean }
        Returns: undefined
      }
      zv2_save_boundary: {
        Args: {
          _city: string
          _geojson: Json
          _reset: boolean
          _source: string
        }
        Returns: Json
      }
      zv2_save_zone: {
        Args: {
          _cell: string
          _city: string
          _colour: string
          _geojson: Json
          _name: string
        }
        Returns: Json
      }
      zv2_save_zone_confirmed: {
        Args: {
          _cell: string
          _city: string
          _colour: string
          _geojson: Json
          _name: string
          _reason: string
        }
        Returns: Json
      }
      zv2_set_cell_geom: {
        Args: { _cell: string; _geojson: Json }
        Returns: Json
      }
      zv2_snapshot: { Args: { _city: string; _op: string }; Returns: undefined }
      zv2_split: { Args: { _cell: string; _line: Json }; Returns: Json }
      zv2_state: { Args: { _city: string }; Returns: Json }
      zv2_switchover_apply: {
        Args: { _city: string; _mapping: Json }
        Returns: Json
      }
      zv2_switchover_preview: { Args: { _city: string }; Returns: Json }
      zv2_sync_live: { Args: { _cell: string }; Returns: undefined }
      zv2_to_jsonb: { Args: { _g: unknown }; Returns: Json }
      zv2_trim_preview: {
        Args: { _cell: string; _city: string; _geojson: Json }
        Returns: Json
      }
      zv2_undo: { Args: { _city: string }; Returns: Json }
      zv2_update_cell: {
        Args: { _cell: string; _colour: string; _name: string }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
