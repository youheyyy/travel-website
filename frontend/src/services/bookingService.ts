import api from './api';

export interface Booking {
  booking_id: number;
  booking_code: string;
  user_id: number;
  tour_id: number;
  tour_title?: string;
  departure_date: string;
  return_date: string;
  num_adults: number;
  num_children: number;
  num_infants: number;
  total_amount: number;
  discount_amount: number;
  final_amount: number;
  promotion_code?: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  payment_status: 'pending' | 'paid' | 'refunded';
  special_requests?: string;
  created_at: string;
  updated_at: string;
}

export interface BookingParticipant {
  participant_id: number;
  booking_id: number;
  full_name: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other';
  id_number: string;
  phone: string;
  email: string;
  participant_type: 'adult' | 'child' | 'infant';
}

export interface CreateBookingData {
  tour_id: number;
  departure_date: string;
  num_adults: number;
  num_children: number;
  num_infants: number;
  promotion_code?: string;
  special_requests?: string;
  participants: Omit<BookingParticipant, 'participant_id' | 'booking_id'>[];
}

class BookingService {
  // Get all bookings (own bookings for customers)
  async getAllBookings() {
    const response = await api.get('/bookings');
    return response.data;
  }

  // Get booking by ID
  async getBookingById(id: number) {
    const response = await api.get(`/bookings/${id}`);
    return response.data;
  }

  // Get booking by code
  async getBookingByCode(code: string) {
    const response = await api.get(`/bookings/code/${code}`);
    return response.data;
  }

  // Create booking
  async createBooking(bookingData: CreateBookingData) {
    const response = await api.post('/bookings', bookingData);
    return response.data;
  }

  // Update booking
  async updateBooking(id: number, bookingData: Partial<Booking>) {
    const response = await api.put(`/bookings/${id}`, bookingData);
    return response.data;
  }

  // Cancel booking
  async cancelBooking(id: number, reason?: string) {
    const response = await api.post(`/bookings/${id}/cancel`, { reason });
    return response.data;
  }

  // Confirm booking (requires permission)
  async confirmBooking(id: number) {
    const response = await api.post(`/bookings/${id}/confirm`);
    return response.data;
  }

  // Get booking participants
  async getBookingParticipants(bookingId: number) {
    const response = await api.get(`/bookings/${bookingId}/participants`);
    return response.data;
  }

  // Calculate booking price
  async calculatePrice(tourId: number, numAdults: number, numChildren: number, numInfants: number, promotionCode?: string) {
    const response = await api.post('/bookings/calculate-price', {
      tour_id: tourId,
      num_adults: numAdults,
      num_children: numChildren,
      num_infants: numInfants,
      promotion_code: promotionCode,
    });
    return response.data;
  }
}

export default new BookingService();
