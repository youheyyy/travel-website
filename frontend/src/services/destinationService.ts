import api from './api';

export interface Destination {
  destination_id: number;
  name: string;
  country: string;
  city: string;
  description: string;
  image_url: string;
  is_popular: boolean;
  created_at: string;
  updated_at: string;
}

export interface DestinationFilters {
  is_popular?: boolean;
  country?: string;
}

class DestinationService {
  // Get all destinations
  async getAllDestinations(filters?: DestinationFilters) {
    const response = await api.get('/destinations', { params: filters });
    return response.data;
  }

  // Get popular destinations
  async getPopularDestinations() {
    const response = await api.get('/destinations/popular');
    return response.data;
  }

  // Get destination by ID
  async getDestinationById(id: number) {
    const response = await api.get(`/destinations/${id}`);
    return response.data;
  }

  // Create destination (requires authentication)
  async createDestination(destinationData: Partial<Destination>) {
    const response = await api.post('/destinations', destinationData);
    return response.data;
  }

  // Update destination (requires authentication)
  async updateDestination(id: number, destinationData: Partial<Destination>) {
    const response = await api.put(`/destinations/${id}`, destinationData);
    return response.data;
  }

  // Delete destination (requires authentication)
  async deleteDestination(id: number) {
    const response = await api.delete(`/destinations/${id}`);
    return response.data;
  }
}

export default new DestinationService();
