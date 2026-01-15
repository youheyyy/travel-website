import api from './api';

export interface BlogPost {
  post_id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image: string;
  author_id: number;
  author_name?: string;
  category_id?: number;
  category_name?: string;
  status: 'draft' | 'published' | 'archived';
  published_at?: string;
  view_count: number;
  created_at: string;
  updated_at: string;
  tags?: string[];
}

export interface BlogFilters {
  status?: string;
  category_id?: number;
  author_id?: number;
  search?: string;
  limit?: number;
  offset?: number;
}

class BlogService {
  // Get all blog posts
  async getAllPosts(filters?: BlogFilters) {
    const response = await api.get('/blog', { params: filters });
    return response.data;
  }

  // Get published posts
  async getPublishedPosts(limit?: number, offset?: number) {
    const params: any = { status: 'published' };
    if (limit) params.limit = limit;
    if (offset) params.offset = offset;
    const response = await api.get('/blog', { params });
    return response.data;
  }

  // Get post by ID
  async getPostById(id: number) {
    const response = await api.get(`/blog/${id}`);
    return response.data;
  }

  // Get post by slug
  async getPostBySlug(slug: string) {
    const response = await api.get(`/blog/slug/${slug}`);
    return response.data;
  }

  // Search posts
  async searchPosts(query: string) {
    const response = await api.get('/blog/search', { params: { q: query } });
    return response.data;
  }

  // Get posts by category
  async getPostsByCategory(categoryId: number) {
    const response = await api.get('/blog', { params: { category_id: categoryId } });
    return response.data;
  }

  // Create post (requires authentication)
  async createPost(postData: Partial<BlogPost>) {
    const response = await api.post('/blog', postData);
    return response.data;
  }

  // Update post (requires authentication)
  async updatePost(id: number, postData: Partial<BlogPost>) {
    const response = await api.put(`/blog/${id}`, postData);
    return response.data;
  }

  // Delete post (requires authentication)
  async deletePost(id: number) {
    const response = await api.delete(`/blog/${id}`);
    return response.data;
  }

  // Increment view count
  async incrementViewCount(id: number) {
    const response = await api.post(`/blog/${id}/view`);
    return response.data;
  }
}

export default new BlogService();
