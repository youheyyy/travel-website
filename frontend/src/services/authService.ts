import api from './api';

export interface User {
  user_id: number;
  username: string;
  email: string;
  full_name: string;
  phone: string;
  avatar_url?: string;
  status: 'active' | 'inactive' | 'suspended';
  email_verified: boolean;
  role_id: number;
  role_name: string;
  role_description?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  full_name: string;
  phone: string;
}

export interface UpdateProfileData {
  full_name?: string;
  phone?: string;
  avatar_url?: string;
}

export interface ChangePasswordData {
  current_password: string;
  new_password: string;
}

class AuthService {
  // Register new user
  async register(data: RegisterData) {
    const response = await api.post('/auth/register', data);
    if (response.data.success && response.data.data.token) {
      this.setToken(response.data.data.token);
      this.setUser(response.data.data.user);
    }
    return response.data;
  }

  // Login
  async login(credentials: LoginCredentials) {
    const response = await api.post('/auth/login', credentials);
    if (response.data.success && response.data.data.token) {
      this.setToken(response.data.data.token);
      this.setUser(response.data.data.user);
    }
    return response.data;
  }

  // Logout
  logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_permissions');
    localStorage.removeItem('user'); // Old key for compatibility
    window.location.href = '/login';
  }

  // Get profile
  async getProfile() {
    const response = await api.get('/auth/profile');
    if (response.data.success) {
      this.setUser(response.data.data.user);
    }
    return response.data;
  }

  // Update profile
  async updateProfile(data: UpdateProfileData) {
    const response = await api.put('/auth/profile', data);
    if (response.data.success) {
      this.setUser(response.data.data);
    }
    return response.data;
  }

  // Change password
  async changePassword(data: ChangePasswordData) {
    const response = await api.put('/auth/change-password', data);
    return response.data;
  }

  // Token management
  setToken(token: string) {
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  // User management
  setUser(user: User) {
    localStorage.setItem('user_data', JSON.stringify(user));
    localStorage.setItem('user', JSON.stringify(user)); // Keep for compatibility
  }

  getUser(): User | null {
    const userStr = localStorage.getItem('user_data') || localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Check if user has permission
  hasPermission(permission: string): boolean {
    const user = this.getUser();
    // This would need to be enhanced with actual permission checking
    // For now, just check if user exists
    return !!user;
  }
}

export default new AuthService();
