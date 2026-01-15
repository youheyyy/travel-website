import api from './api';

export interface Category {
  category_id: number;
  category_name: string;
  description?: string;
  icon?: string;
  created_at: string;
  updated_at: string;
}

class CategoryService {
  // Get all categories
  async getAllCategories() {
    const response = await api.get('/tour-categories');
    return response.data;
  }

  // Get category by ID
  async getCategoryById(id: number) {
    const response = await api.get(`/tour-categories/${id}`);
    return response.data;
  }

  // Create category (requires authentication)
  async createCategory(categoryData: Partial<Category>) {
    const response = await api.post('/tour-categories', categoryData);
    return response.data;
  }

  // Update category (requires authentication)
  async updateCategory(id: number, categoryData: Partial<Category>) {
    const response = await api.put(`/tour-categories/${id}`, categoryData);
    return response.data;
  }

  // Delete category (requires authentication)
  async deleteCategory(id: number) {
    const response = await api.delete(`/tour-categories/${id}`);
    return response.data;
  }
}

export default new CategoryService();

