// ============================================
// DESTINATION API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { Destination, ApiResponse } from '../types';

class DestinationService {
  // Get all destinations
  async getDestinations(): Promise<ApiResponse<Destination[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.DESTINATIONS.LIST);
    return response.data;
  }

  // Get destination by ID
  async getDestinationById(id: number): Promise<ApiResponse<Destination>> {
    const response = await axiosInstance.get(API_ENDPOINTS.DESTINATIONS.GET(id));
    return response.data;
  }

  // Create destination
  async createDestination(data: Omit<Destination, 'destination_id' | 'created_at' | 'updated_at'>): Promise<ApiResponse<Destination>> {
    const response = await axiosInstance.post(API_ENDPOINTS.DESTINATIONS.CREATE, data);
    return response.data;
  }

  // Update destination
  async updateDestination(id: number, data: Partial<Destination>): Promise<ApiResponse<Destination>> {
    const response = await axiosInstance.put(API_ENDPOINTS.DESTINATIONS.UPDATE(id), data);
    return response.data;
  }

  // Delete destination
  async deleteDestination(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.DESTINATIONS.DELETE(id));
    return response.data;
  }

  // Get popular destinations
  async getPopularDestinations(): Promise<ApiResponse<Destination[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.DESTINATIONS.POPULAR);
    return response.data;
  }
}

export default new DestinationService();
