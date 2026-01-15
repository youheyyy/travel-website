// ============================================
// TOUR API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import {
  Tour,
  TourImage,
  CreateTourData,
  TourFilters,
  ApiResponse,
} from '../types';

class TourService {
  // Get all tours with filters
  async getTours(filters?: TourFilters): Promise<ApiResponse<Tour[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOURS.LIST, {
      params: filters,
    });
    return response.data;
  }

  // Get tour by ID
  async getTourById(id: number): Promise<ApiResponse<Tour>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOURS.GET(id));
    return response.data;
  }

  // Create tour
  async createTour(data: CreateTourData): Promise<ApiResponse<Tour>> {
    const response = await axiosInstance.post(API_ENDPOINTS.TOURS.CREATE, data);
    return response.data;
  }

  // Update tour
  async updateTour(id: number, data: Partial<CreateTourData>): Promise<ApiResponse<Tour>> {
    const response = await axiosInstance.put(API_ENDPOINTS.TOURS.UPDATE(id), data);
    return response.data;
  }

  // Delete tour
  async deleteTour(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.TOURS.DELETE(id));
    return response.data;
  }

  // Get featured tours
  async getFeaturedTours(limit?: number): Promise<ApiResponse<Tour[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOURS.FEATURED, {
      params: { limit },
    });
    return response.data;
  }

  // Search tours
  async searchTours(searchTerm: string, filters?: any): Promise<ApiResponse<Tour[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOURS.SEARCH, {
      params: { search: searchTerm, ...filters },
    });
    return response.data;
  }

  // Get tour images
  async getTourImages(tourId: number): Promise<ApiResponse<TourImage[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOURS.IMAGES(tourId));
    return response.data;
  }

  // Add tour image
  async addTourImage(tourId: number, formData: FormData): Promise<ApiResponse<TourImage>> {
    const response = await axiosInstance.post(
      API_ENDPOINTS.TOURS.ADD_IMAGE(tourId),
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  }

  // Delete tour image
  async deleteTourImage(tourId: number, imageId: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(
      API_ENDPOINTS.TOURS.DELETE_IMAGE(tourId, imageId)
    );
    return response.data;
  }
}

export default new TourService();
