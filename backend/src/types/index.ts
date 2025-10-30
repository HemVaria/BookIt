/**
 * API Response Types and Utilities
 */

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  details?: string | string[];
  message?: string;
  count?: number;
}

export interface Experience {
  id: string;
  name: string;
  description: string;
  image_url?: string;
  price: number;
  location?: string;
  duration_minutes?: number;
  max_participants?: number;
  category?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Slot {
  id: string;
  experience_id: string;
  date: string;
  time: string;
  status: 'available' | 'booked';
  capacity: number;
  booked_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Booking {
  id: string;
  user_name: string;
  user_contact: string;
  experience_id: string;
  slot_id: string;
  promo_code?: string;
  promo_discount: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  created_at: string;
  updated_at?: string;
}

export interface Promo {
  id: string;
  code: string;
  value: number;
  description?: string;
  is_active: boolean;
  max_uses?: number;
  current_uses?: number;
  valid_from?: string;
  valid_until?: string;
  created_at?: string;
  updated_at?: string;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public message: string,
    public details?: string | string[]
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
