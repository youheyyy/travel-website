// ============================================
// NOTIFICATION API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { Notification, ApiResponse } from '../types';

class NotificationService {
  // Get all notifications
  async getNotifications(): Promise<ApiResponse<Notification[]>> {
    const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS.LIST);
    return response.data;
  }

  // Get notification by ID
  async getNotificationById(id: number): Promise<ApiResponse<Notification>> {
    const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS.GET(id));
    return response.data;
  }

  // Mark notification as read
  async markAsRead(id: number): Promise<ApiResponse> {
    const response = await axiosInstance.put(API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id));
    return response.data;
  }

  // Mark all notifications as read
  async markAllAsRead(): Promise<ApiResponse> {
    const response = await axiosInstance.put(API_ENDPOINTS.NOTIFICATIONS.MARK_ALL_READ);
    return response.data;
  }

  // Get unread count
  async getUnreadCount(): Promise<ApiResponse<{ count: number }>> {
    const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS.UNREAD_COUNT);
    return response.data;
  }
}

export default new NotificationService();
