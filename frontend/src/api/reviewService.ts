// ============================================
// REVIEW API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { Review, CreateReviewData, ApiResponse } from '../types';

class ReviewService {
  // Get all reviews
  async getReviews(): Promise<ApiResponse<Review[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.REVIEWS.LIST);
    return response.data;
  }

  // Get review by ID
  async getReviewById(id: number): Promise<ApiResponse<Review>> {
    const response = await axiosInstance.get(API_ENDPOINTS.REVIEWS.GET(id));
    return response.data;
  }

  // Get reviews by tour
  async getReviewsByTour(tourId: number): Promise<ApiResponse<Review[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.REVIEWS.BY_TOUR(tourId));
    return response.data;
  }

  // Create review
  async createReview(data: CreateReviewData): Promise<ApiResponse<Review>> {
    const response = await axiosInstance.post(API_ENDPOINTS.REVIEWS.CREATE, data);
    return response.data;
  }

  // Update review
  async updateReview(id: number, data: Partial<CreateReviewData>): Promise<ApiResponse<Review>> {
    const response = await axiosInstance.put(API_ENDPOINTS.REVIEWS.UPDATE(id), data);
    return response.data;
  }

  // Delete review
  async deleteReview(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.REVIEWS.DELETE(id));
    return response.data;
  }

  // Approve review
  async approveReview(id: number): Promise<ApiResponse<Review>> {
    const response = await axiosInstance.post(API_ENDPOINTS.REVIEWS.APPROVE(id));
    return response.data;
  }

  // Reject review
  async rejectReview(id: number): Promise<ApiResponse<Review>> {
    const response = await axiosInstance.post(API_ENDPOINTS.REVIEWS.REJECT(id));
    return response.data;
  }
}

export default new ReviewService();
