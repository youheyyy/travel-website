// ============================================
// AUTHENTICATION API SERVICE
// ============================================

import axiosInstance from './axiosConfig';
import { API_ENDPOINTS, STORAGE_KEYS } from '../constants/api';
import {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  UpdateProfileData,
  ChangePasswordData,
  ApiResponse,
  User,
} from '../types';

class AuthService {
  // Login
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    
    if (response.data.success && response.data.data) {
      // Save token and user data to localStorage
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.data.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.data.user));
      localStorage.setItem(STORAGE_KEYS.PERMISSIONS, JSON.stringify(response.data.data.permissions));
    }
    
    return response.data;
  }

  // Register
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await axiosInstance.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );
    
    if (response.data.success && response.data.data) {
      // Save token and user data to localStorage
      localStorage.setItem(STORAGE_KEYS.TOKEN, response.data.data.token);
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.data.user));
      localStorage.setItem(STORAGE_KEYS.PERMISSIONS, JSON.stringify(response.data.data.permissions || []));
    }
    
    return response.data;
  }

  // Logout
  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    localStorage.removeItem(STORAGE_KEYS.PERMISSIONS);
  }

  // Get profile
  async getProfile(): Promise<ApiResponse<{ user: User; permissions: string[] }>> {
    const response = await axiosInstance.get(API_ENDPOINTS.AUTH.PROFILE);
    return response.data;
  }

  // Update profile
  async updateProfile(data: UpdateProfileData): Promise<ApiResponse<User>> {
    const response = await axiosInstance.put(
      API_ENDPOINTS.AUTH.UPDATE_PROFILE,
      data
    );
    
    if (response.data.success && response.data.data) {
      // Update user data in localStorage
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(response.data.data));
    }
    
    return response.data;
  }

  // Change password
  async changePassword(data: ChangePasswordData): Promise<ApiResponse> {
    const response = await axiosInstance.put(
      API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
      data
    );
    return response.data;
  }

  // Get current user from localStorage
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    return userStr ? JSON.parse(userStr) : null;
  }

  // Get current token
  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEYS.TOKEN);
  }

  // Get user permissions
  getPermissions(): string[] {
    const permissionsStr = localStorage.getItem(STORAGE_KEYS.PERMISSIONS);
    return permissionsStr ? JSON.parse(permissionsStr) : [];
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Check if user has permission
  hasPermission(permission: string): boolean {
    const permissions = this.getPermissions();
    return permissions.includes(permission);
  }

  // Check if user has any of the permissions
  hasAnyPermission(permissions: string[]): boolean {
    const userPermissions = this.getPermissions();
    return permissions.some(permission => userPermissions.includes(permission));
  }

  // Check if user has all permissions
  hasAllPermissions(permissions: string[]): boolean {
    const userPermissions = this.getPermissions();
    return permissions.every(permission => userPermissions.includes(permission));
  }
}

export default new AuthService();
