// ============================================
// PROMOTION API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { Promotion, ValidatePromotionData, ApiResponse } from '../types';

class PromotionService {
  // Get all promotions
  async getPromotions(): Promise<ApiResponse<Promotion[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PROMOTIONS.LIST);
    return response.data;
  }

  // Get promotion by ID
  async getPromotionById(id: number): Promise<ApiResponse<Promotion>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PROMOTIONS.GET(id));
    return response.data;
  }

  // Create promotion
  async createPromotion(data: Omit<Promotion, 'promotion_id' | 'used_count' | 'created_at'>): Promise<ApiResponse<Promotion>> {
    const response = await axiosInstance.post(API_ENDPOINTS.PROMOTIONS.CREATE, data);
    return response.data;
  }

  // Update promotion
  async updatePromotion(id: number, data: Partial<Promotion>): Promise<ApiResponse<Promotion>> {
    const response = await axiosInstance.put(API_ENDPOINTS.PROMOTIONS.UPDATE(id), data);
    return response.data;
  }

  // Delete promotion
  async deletePromotion(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.PROMOTIONS.DELETE(id));
    return response.data;
  }

  // Validate promotion code
  async validatePromotion(data: ValidatePromotionData): Promise<ApiResponse<{ discount_amount: number; promotion: Promotion }>> {
    const response = await axiosInstance.post(API_ENDPOINTS.PROMOTIONS.VALIDATE, data);
    return response.data;
  }

  // Get active promotions
  async getActivePromotions(): Promise<ApiResponse<Promotion[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.PROMOTIONS.ACTIVE);
    return response.data;
  }
}

export default new PromotionService();
