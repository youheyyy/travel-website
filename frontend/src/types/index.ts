// ============================================
// TYPE DEFINITIONS FOR TRAVEL WEBSITE
// ============================================

// User & Authentication Types
export interface User {
  user_id: number;
  username: string;
  email: string;
  full_name: string;
  phone: string;
  avatar_url: string | null;
  role_id: number;
  role_name: string;
  role_description?: string;
  status: 'active' | 'inactive' | 'suspended';
  email_verified: boolean;
  created_at: string;
  updated_at: string;
  last_login: string | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
    permissions: string[];
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  full_name: string;
  phone: string;
  role_id?: number;
}

// Role & Permission Types
export interface Role {
  role_id: number;
  role_name: string;
  role_description: string;
  created_at: string;
}

export interface Permission {
  permission_id: number;
  permission_name: string;
  permission_description: string;
  module: string;
  created_at: string;
}

// Destination Types
export interface Destination {
  destination_id: number;
  name: string;
  country: string;
  city: string;
  description: string;
  image_url: string;
  is_popular: boolean;
  created_by: number;
  created_at: string;
  updated_at: string;
}

// Tour Category Types
export interface TourCategory {
  category_id: number;
  category_name: string;
  description: string;
  icon_url: string;
  created_at: string;
}

// Tour Types
export interface Tour {
  tour_id: number;
  tour_code: string;
  title: string;
  category_id: number;
  category_name?: string;
  destination_id: number;
  destination_name?: string;
  destination_country?: string;
  destination_city?: string;
  description: string;
  duration_days: number;
  duration_nights: number;
  max_participants: number;
  min_participants: number;
  price_adult: number;
  price_child: number;
  price_infant: number;
  discount_percentage: number;
  featured_image: string;
  status: 'draft' | 'published' | 'archived';
  created_by: number;
  created_by_username?: string;
  created_at: string;
  updated_at: string;
}

export interface TourImage {
  image_id: number;
  tour_id: number;
  image_url: string;
  caption: string;
  display_order: number;
  uploaded_by: number;
  created_at: string;
}

export interface CreateTourData {
  tour_code: string;
  title: string;
  category_id: number;
  destination_id: number;
  description: string;
  duration_days: number;
  duration_nights: number;
  max_participants: number;
  min_participants?: number;
  price_adult: number;
  price_child?: number;
  price_infant?: number;
  discount_percentage?: number;
  featured_image?: string;
  status?: 'draft' | 'published' | 'archived';
}

// Tour Schedule Types
export interface TourSchedule {
  schedule_id: number;
  tour_id: number;
  tour_title?: string;
  tour_code?: string;
  departure_date: string;
  return_date: string;
  available_slots: number;
  booked_slots: number;
  status: 'available' | 'full' | 'cancelled';
  guide_id: number | null;
  guide_name?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateScheduleData {
  tour_id: number;
  departure_date: string;
  return_date: string;
  available_slots: number;
  guide_id?: number;
}

// Booking Types
export interface Booking {
  booking_id: number;
  booking_code: string;
  schedule_id: number;
  user_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  num_adults: number;
  num_children: number;
  num_infants: number;
  total_amount: number;
  paid_amount: number;
  payment_status: 'pending' | 'partial' | 'completed' | 'refunded';
  booking_status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  special_requests: string;
  created_at: string;
  updated_at: string;
  confirmed_by: number | null;
  confirmed_at: string | null;
  // Joined fields
  departure_date?: string;
  return_date?: string;
  tour_title?: string;
  tour_code?: string;
  tour_featured_image?: string;
}

export interface BookingParticipant {
  participant_id: number;
  booking_id: number;
  full_name: string;
  date_of_birth: string;
  passport_number: string;
  participant_type: 'adult' | 'child' | 'infant';
}

export interface CreateBookingData {
  schedule_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  num_adults: number;
  num_children?: number;
  num_infants?: number;
  total_amount: number;
  special_requests?: string;
  participants?: Omit<BookingParticipant, 'participant_id' | 'booking_id'>[];
}

// Payment Types
export interface Payment {
  payment_id: number;
  booking_id: number;
  payment_method: 'credit_card' | 'debit_card' | 'bank_transfer' | 'cash' | 'e_wallet';
  amount: number;
  transaction_id: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_date: string;
  processed_by: number;
  notes: string;
}

export interface CreatePaymentData {
  booking_id: number;
  payment_method: Payment['payment_method'];
  amount: number;
  transaction_id?: string;
  notes?: string;
}

// Review Types
export interface Review {
  review_id: number;
  tour_id: number;
  booking_id: number;
  user_id: number;
  rating: number;
  title: string;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  reviewed_by: number | null;
  reviewed_at: string | null;
  // Joined fields
  user_name?: string;
  user_avatar?: string;
  tour_title?: string;
}

export interface CreateReviewData {
  tour_id: number;
  booking_id: number;
  rating: number;
  title: string;
  comment: string;
}

// Blog Types
export interface BlogPost {
  post_id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image: string;
  author_id: number;
  author_name?: string;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateBlogData {
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image?: string;
  status?: 'draft' | 'published' | 'archived';
}

// Promotion Types
export interface Promotion {
  promotion_id: number;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  max_discount_amount: number | null;
  min_purchase_amount: number | null;
  usage_limit: number;
  used_count: number;
  valid_from: string;
  valid_to: string;
  status: 'active' | 'inactive' | 'expired';
  created_by: number;
  created_at: string;
}

export interface ValidatePromotionData {
  code: string;
  booking_amount: number;
}

// Notification Types
export interface Notification {
  notification_id: number;
  user_id: number;
  title: string;
  message: string;
  notification_type: 'booking' | 'payment' | 'promotion' | 'system';
  is_read: boolean;
  created_at: string;
}

// System Settings Types
export interface SystemSetting {
  setting_id: number;
  setting_key: string;
  setting_value: string;
  description: string;
  updated_by: number;
  updated_at: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
  errors?: Array<{
    field: string;
    message: string;
    value: any;
  }>;
}

// Pagination Types
export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

// Filter Types
export interface TourFilters extends PaginationParams {
  status?: Tour['status'];
  category_id?: number;
  destination_id?: number;
  search?: string;
  min_price?: number;
  max_price?: number;
  duration_days?: number;
}

export interface BookingFilters extends PaginationParams {
  user_id?: number;
  booking_status?: Booking['booking_status'];
  payment_status?: Booking['payment_status'];
  from_date?: string;
  to_date?: string;
}

// Statistics Types
export interface BookingStatistics {
  total_bookings: number;
  confirmed_bookings: number;
  pending_bookings: number;
  cancelled_bookings: number;
  total_revenue: number;
  total_paid: number;
  total_participants: number;
}

// Form Types
export interface UpdateProfileData {
  full_name?: string;
  phone?: string;
  avatar_url?: string;
}

export interface ChangePasswordData {
  current_password: string;
  new_password: string;
}
