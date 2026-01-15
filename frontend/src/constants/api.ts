// ============================================
// API CONSTANTS AND ENDPOINTS
// ============================================

// Base API URL
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// API Endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    UPDATE_PROFILE: '/auth/profile',
    CHANGE_PASSWORD: '/auth/change-password',
  },

  // Roles
  ROLES: {
    LIST: '/roles',
    GET: (id: number) => `/roles/${id}`,
    CREATE: '/roles',
    UPDATE: (id: number) => `/roles/${id}`,
    DELETE: (id: number) => `/roles/${id}`,
    PERMISSIONS: (id: number) => `/roles/${id}/permissions`,
    ASSIGN_PERMISSIONS: (id: number) => `/roles/${id}/permissions`,
  },

  // Permissions
  PERMISSIONS: {
    LIST: '/permissions',
    GET: (id: number) => `/permissions/${id}`,
    CREATE: '/permissions',
    UPDATE: (id: number) => `/permissions/${id}`,
    DELETE: (id: number) => `/permissions/${id}`,
    MODULES: '/permissions/modules',
    BY_MODULE: (module: string) => `/permissions/module/${module}`,
  },

  // Users
  USERS: {
    LIST: '/users',
    GET: (id: number) => `/users/${id}`,
    CREATE: '/users',
    UPDATE: (id: number) => `/users/${id}`,
    DELETE: (id: number) => `/users/${id}`,
    BY_ROLE: (roleId: number) => `/users/role/${roleId}`,
    ASSIGN_ROLE: (id: number) => `/users/${id}/assign-role`,
    PERMISSIONS: (id: number) => `/users/${id}/permissions`,
  },

  // Destinations
  DESTINATIONS: {
    LIST: '/destinations',
    GET: (id: number) => `/destinations/${id}`,
    CREATE: '/destinations',
    UPDATE: (id: number) => `/destinations/${id}`,
    DELETE: (id: number) => `/destinations/${id}`,
    POPULAR: '/destinations/popular',
  },

  // Tour Categories
  TOUR_CATEGORIES: {
    LIST: '/tour-categories',
    GET: (id: number) => `/tour-categories/${id}`,
    CREATE: '/tour-categories',
    UPDATE: (id: number) => `/tour-categories/${id}`,
    DELETE: (id: number) => `/tour-categories/${id}`,
  },

  // Tours
  TOURS: {
    LIST: '/tours',
    GET: (id: number) => `/tours/${id}`,
    CREATE: '/tours',
    UPDATE: (id: number) => `/tours/${id}`,
    DELETE: (id: number) => `/tours/${id}`,
    FEATURED: '/tours/featured',
    SEARCH: '/tours/search',
    IMAGES: (id: number) => `/tours/${id}/images`,
    ADD_IMAGE: (id: number) => `/tours/${id}/images`,
    DELETE_IMAGE: (tourId: number, imageId: number) => `/tours/${tourId}/images/${imageId}`,
  },

  // Tour Schedules
  SCHEDULES: {
    LIST: '/schedules',
    GET: (id: number) => `/schedules/${id}`,
    CREATE: '/schedules',
    UPDATE: (id: number) => `/schedules/${id}`,
    DELETE: (id: number) => `/schedules/${id}`,
    BY_TOUR: (tourId: number) => `/schedules/tour/${tourId}`,
    AVAILABLE: (tourId: number) => `/schedules/tour/${tourId}/available`,
  },

  // Bookings
  BOOKINGS: {
    LIST: '/bookings',
    GET: (id: number) => `/bookings/${id}`,
    CREATE: '/bookings',
    UPDATE: (id: number) => `/bookings/${id}`,
    CANCEL: (id: number) => `/bookings/${id}/cancel`,
    CONFIRM: (id: number) => `/bookings/${id}/confirm`,
    MY_BOOKINGS: '/bookings/my-bookings',
    PARTICIPANTS: (id: number) => `/bookings/${id}/participants`,
    ADD_PARTICIPANT: (id: number) => `/bookings/${id}/participants`,
    STATISTICS: '/bookings/statistics',
  },

  // Payments
  PAYMENTS: {
    LIST: '/payments',
    GET: (id: number) => `/payments/${id}`,
    CREATE: '/payments',
    BY_BOOKING: (bookingId: number) => `/payments/booking/${bookingId}`,
  },

  // Reviews
  REVIEWS: {
    LIST: '/reviews',
    GET: (id: number) => `/reviews/${id}`,
    CREATE: '/reviews',
    UPDATE: (id: number) => `/reviews/${id}`,
    DELETE: (id: number) => `/reviews/${id}`,
    BY_TOUR: (tourId: number) => `/reviews/tour/${tourId}`,
    APPROVE: (id: number) => `/reviews/${id}/approve`,
    REJECT: (id: number) => `/reviews/${id}/reject`,
  },

  // Blog
  BLOG: {
    LIST: '/blog',
    GET: (id: number) => `/blog/${id}`,
    BY_SLUG: (slug: string) => `/blog/slug/${slug}`,
    CREATE: '/blog',
    UPDATE: (id: number) => `/blog/${id}`,
    DELETE: (id: number) => `/blog/${id}`,
    PUBLISHED: '/blog/published',
  },

  // Promotions
  PROMOTIONS: {
    LIST: '/promotions',
    GET: (id: number) => `/promotions/${id}`,
    CREATE: '/promotions',
    UPDATE: (id: number) => `/promotions/${id}`,
    DELETE: (id: number) => `/promotions/${id}`,
    VALIDATE: '/promotions/validate',
    ACTIVE: '/promotions/active',
  },

  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    GET: (id: number) => `/notifications/${id}`,
    MARK_READ: (id: number) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
    UNREAD_COUNT: '/notifications/unread-count',
  },

  // System Settings
  SETTINGS: {
    LIST: '/settings',
    GET: (key: string) => `/settings/${key}`,
    UPDATE: (key: string) => `/settings/${key}`,
  },

  // Health Check
  HEALTH: '/health',
};

// HTTP Status Codes
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500,
};

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  PERMISSIONS: 'user_permissions',
  LANGUAGE: 'app_language',
  THEME: 'app_theme',
};

// Default Values
export const DEFAULT_VALUES = {
  PAGE_SIZE: 10,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'],
  DATE_FORMAT: 'DD/MM/YYYY',
  DATETIME_FORMAT: 'DD/MM/YYYY HH:mm',
  CURRENCY: 'VND',
};

// Permission Modules
export const PERMISSION_MODULES = {
  USER: 'user',
  SYSTEM: 'system',
  TOUR: 'tour',
  BOOKING: 'booking',
  PAYMENT: 'payment',
  REVIEW: 'review',
  CONTENT: 'content',
  PROMOTION: 'promotion',
  REPORT: 'report',
  CUSTOMER: 'customer',
};

// User Roles
export const USER_ROLES = {
  SUPER_ADMIN: 1,
  ADMIN: 2,
  TOUR_MANAGER: 3,
  CONTENT_MANAGER: 4,
  CUSTOMER_SERVICE: 5,
  TOUR_GUIDE: 6,
  CUSTOMER: 7,
};

// Status Values
export const STATUS = {
  TOUR: {
    DRAFT: 'draft',
    PUBLISHED: 'published',
    ARCHIVED: 'archived',
  },
  BOOKING: {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    CANCELLED: 'cancelled',
    COMPLETED: 'completed',
  },
  PAYMENT: {
    PENDING: 'pending',
    PARTIAL: 'partial',
    COMPLETED: 'completed',
    REFUNDED: 'refunded',
  },
  USER: {
    ACTIVE: 'active',
    INACTIVE: 'inactive',
    SUSPENDED: 'suspended',
  },
  REVIEW: {
    PENDING: 'pending',
    APPROVED: 'approved',
    REJECTED: 'rejected',
  },
};

// Payment Methods
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  BANK_TRANSFER: 'bank_transfer',
  CASH: 'cash',
  E_WALLET: 'e_wallet',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  BOOKING: 'booking',
  PAYMENT: 'payment',
  PROMOTION: 'promotion',
  SYSTEM: 'system',
};
