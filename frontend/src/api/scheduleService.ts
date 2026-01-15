// ============================================
// SCHEDULE API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { TourSchedule, CreateScheduleData, ApiResponse } from '../types';

class ScheduleService {
  // Get all schedules
  async getSchedules(): Promise<ApiResponse<TourSchedule[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.SCHEDULES.LIST);
    return response.data;
  }

  // Get schedule by ID
  async getScheduleById(id: number): Promise<ApiResponse<TourSchedule>> {
    const response = await axiosInstance.get(API_ENDPOINTS.SCHEDULES.GET(id));
    return response.data;
  }

  // Get schedules by tour
  async getSchedulesByTour(tourId: number): Promise<ApiResponse<TourSchedule[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.SCHEDULES.BY_TOUR(tourId));
    return response.data;
  }

  // Get available schedules by tour
  async getAvailableSchedules(tourId: number): Promise<ApiResponse<TourSchedule[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.SCHEDULES.AVAILABLE(tourId));
    return response.data;
  }

  // Create schedule
  async createSchedule(data: CreateScheduleData): Promise<ApiResponse<TourSchedule>> {
    const response = await axiosInstance.post(API_ENDPOINTS.SCHEDULES.CREATE, data);
    return response.data;
  }

  // Update schedule
  async updateSchedule(id: number, data: Partial<CreateScheduleData>): Promise<ApiResponse<TourSchedule>> {
    const response = await axiosInstance.put(API_ENDPOINTS.SCHEDULES.UPDATE(id), data);
    return response.data;
  }

  // Delete schedule
  async deleteSchedule(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.delete(API_ENDPOINTS.SCHEDULES.DELETE(id));
    return response.data;
  }
}

export default new ScheduleService();
