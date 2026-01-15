// ============================================
// USER API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS } from '../constants/api';
import { ApiResponse, User, UpdateProfileData } from '../types';

class UserService {
    // Get user profile (same as auth profile but dedicated for user operations)
    async getUserProfile(): Promise<ApiResponse<{ user: User; permissions: string[] }>> {
        const response = await axiosInstance.get(API_ENDPOINTS.AUTH.PROFILE);
        return response.data;
    }

    // Update user profile
    async updateUserProfile(data: UpdateProfileData): Promise<ApiResponse<User>> {
        const response = await axiosInstance.put(
            API_ENDPOINTS.AUTH.UPDATE_PROFILE,
            data
        );

        if (response.data.success && response.data.data) {
            // Update user data in localStorage
            const currentUser = localStorage.getItem('user_data');
            if (currentUser) {
                const user = JSON.parse(currentUser);
                const updatedUser = { ...user, ...response.data.data };
                localStorage.setItem('user_data', JSON.stringify(updatedUser));
            }
        }

        return response.data;
    }

    // Upload avatar
    async uploadAvatar(file: File): Promise<ApiResponse<{ avatar_url: string }>> {
        const formData = new FormData();
        formData.append('avatar', file);

        const response = await axiosInstance.post(
            '/upload/avatar',
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            }
        );

        return response.data;
    }

    // Get user by ID
    async getUserById(id: number): Promise<ApiResponse<User>> {
        const response = await axiosInstance.get(API_ENDPOINTS.USERS.GET(id));
        return response.data;
    }

    // Get all users (admin only)
    async getAllUsers(): Promise<ApiResponse<User[]>> {
        const response = await axiosInstance.get(API_ENDPOINTS.USERS.LIST);
        return response.data;
    }

    // Get users by role
    async getUsersByRole(roleId: number): Promise<ApiResponse<User[]>> {
        const response = await axiosInstance.get(API_ENDPOINTS.USERS.BY_ROLE(roleId));
        return response.data;
    }
}

export default new UserService();
