// Export all services from a single entry point
export { default as api } from './api';
export { default as authService } from './authService';
export { default as tourService } from './tourService';
export { default as destinationService } from './destinationService';
export { default as blogService } from './blogService';
export { default as promotionService } from './promotionService';
export { default as bookingService } from './bookingService';
export { default as categoryService } from './categoryService';

// Export types
export type { User, LoginCredentials, RegisterData, UpdateProfileData, ChangePasswordData } from './authService';
export type { Tour, TourImage, TourFilters, TourSearchParams } from './tourService';
export type { Destination, DestinationFilters } from './destinationService';
export type { BlogPost, BlogFilters } from './blogService';
export type { Promotion, PromotionFilters } from './promotionService';
export type { Booking, BookingParticipant, CreateBookingData } from './bookingService';
export type { Category } from './categoryService';
