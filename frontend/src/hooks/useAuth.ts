// ============================================
// AUTHENTICATION HOOK
// ============================================

import { useState, useEffect } from 'react';
import { authService } from '../api';
import { User, LoginCredentials, RegisterData } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [permissions, setPermissions] = useState<string[]>([]);

  // Initialize auth state
  useEffect(() => {
    const initAuth = () => {
      const currentUser = authService.getCurrentUser();
      const userPermissions = authService.getPermissions();
      
      if (currentUser) {
        setUser(currentUser);
        setPermissions(userPermissions);
        setIsAuthenticated(true);
      }
      
      setIsLoading(false);
    };

    initAuth();
  }, []);

  // Login
  const login = async (credentials: LoginCredentials) => {
    try {
      const response = await authService.login(credentials);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setPermissions(response.data.permissions);
        setIsAuthenticated(true);
        return { success: true, data: response.data };
      }
      
      return { success: false, message: response.message };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Đăng nhập thất bại',
      };
    }
  };

  // Register
  const register = async (data: RegisterData) => {
    try {
      const response = await authService.register(data);
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setPermissions(response.data.permissions || []);
        setIsAuthenticated(true);
        return { success: true, data: response.data };
      }
      
      return { success: false, message: response.message };
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Đăng ký thất bại',
      };
    }
  };

  // Logout
  const logout = () => {
    authService.logout();
    setUser(null);
    setPermissions([]);
    setIsAuthenticated(false);
  };

  // Refresh user data
  const refreshUser = async () => {
    try {
      const response = await authService.getProfile();
      
      if (response.success && response.data) {
        setUser(response.data.user);
        setPermissions(response.data.permissions);
      }
    } catch (error) {
      console.error('Failed to refresh user data:', error);
    }
  };

  // Check permission
  const hasPermission = (permission: string): boolean => {
    return permissions.includes(permission);
  };

  // Check any permission
  const hasAnyPermission = (permissionList: string[]): boolean => {
    return permissionList.some(permission => permissions.includes(permission));
  };

  // Check all permissions
  const hasAllPermissions = (permissionList: string[]): boolean => {
    return permissionList.every(permission => permissions.includes(permission));
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    permissions,
    login,
    register,
    logout,
    refreshUser,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
  };
};
