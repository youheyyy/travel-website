import api from './api';

export interface Tour {
  tour_id: number;
  tour_code: string;
  title: string;
  category_id: number;
  category_name?: string;
  destination_id: number;
  destination_name?: string;
  description: string;
  duration_days: number;
  duration_nights: number;
  max_participants: number;
  min_participants: number;
  price_adult: number;
  price_child?: number;
  price_infant?: number;
  discount_percentage?: number;
  featured_image: string;
  status: 'draft' | 'published' | 'archived';
  created_at: string;
  updated_at: string;
  images?: TourImage[];
}

export interface TourImage {
  image_id: number;
  tour_id: number;
  image_url: string;
  caption?: string;
  display_order: number;
}

export interface TourFilters {
  status?: string;
  category_id?: number;
  destination_id?: number;
  search?: string;
  limit?: number;
}

export interface TourSearchParams {
  q?: string;
  min_price?: number;
  max_price?: number;
  duration_days?: number;
}

class TourService {
  // Get all tours with filters
  async getAllTours(filters?: TourFilters) {
    const response = await api.get('/tours', { params: filters });
    return response.data;
  }

  // Get featured tours
  async getFeaturedTours(limit: number = 6) {
    const response = await api.get('/tours/featured', { params: { limit } });
    return response.data;
  }

  // Get tour by ID
  async getTourById(id: number) {
    const response = await api.get(`/tours/${id}`);
    return response.data;
  }

  // Search tours
  async searchTours(params: TourSearchParams) {
    const response = await api.get('/tours/search', { params });
    return response.data;
  }

  // Create tour (requires authentication)
  async createTour(tourData: Partial<Tour>) {
    const response = await api.post('/tours', tourData);
    return response.data;
  }

  // Update tour (requires authentication)
  async updateTour(id: number, tourData: Partial<Tour>) {
    const response = await api.put(`/tours/${id}`, tourData);
    return response.data;
  }

  // Delete tour (requires authentication)
  async deleteTour(id: number) {
    const response = await api.delete(`/tours/${id}`);
    return response.data;
  }

  // Add image to tour (requires authentication)
  async addTourImage(imageData: Partial<TourImage>) {
    const response = await api.post(`/tours/${imageData.tour_id}/images`, imageData);
    return response.data;
  }

  // Delete tour image (requires authentication)
  async deleteTourImage(imageId: number) {
    const response = await api.delete(`/tours/images/${imageId}`);
    return response.data;
  }
}

export default new TourService();
