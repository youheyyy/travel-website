// ============================================
// BOOKING API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import {
  Booking,
  BookingParticipant,
  CreateBookingData,
  BookingFilters,
  BookingStatistics,
  ApiResponse,
} from '../types';

class BookingService {
  // Get all bookings with filters
  async getBookings(filters?: BookingFilters): Promise<ApiResponse<Booking[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.BOOKINGS.LIST, {
      params: filters,
    });
    return response.data;
  }

  // Get booking by ID
  async getBookingById(id: number): Promise<ApiResponse<Booking>> {
    const response = await axiosInstance.get(API_ENDPOINTS.BOOKINGS.GET(id));
    return response.data;
  }

  // Create booking
  async createBooking(data: CreateBookingData): Promise<ApiResponse<Booking>> {
    const response = await axiosInstance.post(API_ENDPOINTS.BOOKINGS.CREATE, data);
    return response.data;
  }

  // Update booking
  async updateBooking(id: number, data: Partial<Booking>): Promise<ApiResponse<Booking>> {
    const response = await axiosInstance.put(API_ENDPOINTS.BOOKINGS.UPDATE(id), data);
    return response.data;
  }

  // Cancel booking
  async cancelBooking(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.post(API_ENDPOINTS.BOOKINGS.CANCEL(id));
    return response.data;
  }

  // Confirm booking
  async confirmBooking(id: number): Promise<ApiResponse<Booking>> {
    const response = await axiosInstance.post(API_ENDPOINTS.BOOKINGS.CONFIRM(id));
    return response.data;
  }

  // Get my bookings
  async getMyBookings(): Promise<ApiResponse<Booking[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.BOOKINGS.MY_BOOKINGS);
    return response.data;
  }

  // Get booking participants
  async getBookingParticipants(bookingId: number): Promise<ApiResponse<BookingParticipant[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.BOOKINGS.PARTICIPANTS(bookingId));
    return response.data;
  }

  // Add participant
  async addParticipant(
    bookingId: number,
    data: Omit<BookingParticipant, 'participant_id' | 'booking_id'>
  ): Promise<ApiResponse<BookingParticipant>> {
    const response = await axiosInstance.post(
      API_ENDPOINTS.BOOKINGS.ADD_PARTICIPANT(bookingId),
      data
    );
    return response.data;
  }

  // Get booking statistics
  async getStatistics(filters?: { from_date?: string; to_date?: string }): Promise<ApiResponse<BookingStatistics>> {
    const response = await axiosInstance.get(API_ENDPOINTS.BOOKINGS.STATISTICS, {
      params: filters,
    });
    return response.data;
  }
}

export default new BookingService();
