import api from './api';

export interface Promotion {
  promotion_id: number;
  promotion_code: string;
  title: string;
  description: string;
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  min_booking_amount?: number;
  max_discount_amount?: number;
  start_date: string;
  end_date: string;
  usage_limit?: number;
  used_count: number;
  status: 'active' | 'inactive' | 'expired';
  image_url?: string;
  created_at: string;
  updated_at: string;
}

export interface PromotionFilters {
  status?: string;
  active_only?: boolean;
}

class PromotionService {
  // Get all promotions
  async getAllPromotions(filters?: PromotionFilters) {
    const response = await api.get('/promotions', { params: filters });
    return response.data;
  }

  // Get active promotions
  async getActivePromotions() {
    const response = await api.get('/promotions', { params: { active_only: true } });
    return response.data;
  }

  // Get promotion by ID
  async getPromotionById(id: number) {
    const response = await api.get(`/promotions/${id}`);
    return response.data;
  }

  // Get promotion by code
  async getPromotionByCode(code: string) {
    const response = await api.get(`/promotions/code/${code}`);
    return response.data;
  }

  // Validate promotion code
  async validatePromotion(code: string, bookingAmount: number) {
    const response = await api.post('/promotions/validate', { code, booking_amount: bookingAmount });
    return response.data;
  }

  // Create promotion (requires authentication)
  async createPromotion(promotionData: Partial<Promotion>) {
    const response = await api.post('/promotions', promotionData);
    return response.data;
  }

  // Update promotion (requires authentication)
  async updatePromotion(id: number, promotionData: Partial<Promotion>) {
    const response = await api.put(`/promotions/${id}`, promotionData);
    return response.data;
  }

  // Delete promotion (requires authentication)
  async deletePromotion(id: number) {
    const response = await api.delete(`/promotions/${id}`);
    return response.data;
  }
}

export default new PromotionService();
