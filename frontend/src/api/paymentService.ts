// ============================================
// PAYMENT API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { Payment, CreatePaymentData, ApiResponse } from '../types';

class PaymentService {
  // Get all payments
  async getPayments(): Promise<ApiResponse<Payment[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PAYMENTS.LIST);
    return response.data;
  }

  // Get payment by ID
  async getPaymentById(id: number): Promise<ApiResponse<Payment>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PAYMENTS.GET(id));
    return response.data;
  }

  // Get payments by booking
  async getPaymentsByBooking(bookingId: number): Promise<ApiResponse<Payment[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PAYMENTS.BY_BOOKING(bookingId));
    return response.data;
  }

  // Create payment
  async createPayment(data: CreatePaymentData): Promise<ApiResponse<Payment>> {
    const response = await axiosInstance.post(API_ENDPOINTS.PAYMENTS.CREATE, data);
    return response.data;
  }
}

export default new PaymentService();
