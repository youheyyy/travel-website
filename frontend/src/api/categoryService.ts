// ============================================
// TOUR CATEGORY API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { TourCategory, ApiResponse } from '../types';

class CategoryService {
  // Get all categories
  async getCategories(): Promise<ApiResponse<TourCategory[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOUR_CATEGORIES.LIST);
    return response.data;
  }

  // Get category by ID
  async getCategoryById(id: number): Promise<ApiResponse<TourCategory>> {
    const response = await axiosInstance.get(API_ENDPOINTS.TOUR_CATEGORIES.GET(id));
    return response.data;
  }

  // Create category
  async createCategory(data: Omit<TourCategory, 'category_id' | 'created_at'>): Promise<ApiResponse<TourCategory>> {
    const response = await axiosInstance.post(API_ENDPOINTS.TOUR_CATEGORIES.CREATE, data);
    return response.data;
  }

  // Update category
  async updateCategory(id: number, data: Partial<TourCategory>): Promise<ApiResponse<TourCategory>> {
    const response = await axiosInstance.put(API_ENDPOINTS.TOUR_CATEGORIES.UPDATE(id), data);
    return response.data;
  }

  // Delete category
  async deleteCategory(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.TOUR_CATEGORIES.DELETE(id));
    return response.data;
  }
}

export default new CategoryService();
