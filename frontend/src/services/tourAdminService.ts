import axios from 'axios';
import { Tour, TourFormData, TourFilters, TourImage, ImageUploadData } from '../types/tour.types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const tourAdminService = {
    // Get all tours with optional filters
    getAllTours: async (filters?: TourFilters): Promise<{ data: Tour[]; count: number }> => {
        const params = new URLSearchParams();
        if (filters?.status) params.append('status', filters.status);
        if (filters?.category_id) params.append('category_id', filters.category_id.toString());
        if (filters?.destination_id) params.append('destination_id', filters.destination_id.toString());
        if (filters?.search) params.append('search', filters.search);
        if (filters?.limit) params.append('limit', filters.limit.toString());

        const response = await axios.get(`${API_URL}/tours?${params.toString()}`, {
            headers: getAuthHeader(),
        });
        return response.data;
    },

    // Get tour by ID
    getTourById: async (id: number): Promise<Tour> => {
        const response = await axios.get(`${API_URL}/tours/${id}`, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Create new tour
    createTour: async (data: TourFormData): Promise<Tour> => {
        const response = await axios.post(`${API_URL}/tours`, data, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Update tour
    updateTour: async (id: number, data: Partial<TourFormData>): Promise<Tour> => {
        const response = await axios.put(`${API_URL}/tours/${id}`, data, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Delete tour
    deleteTour: async (id: number): Promise<void> => {
        await axios.delete(`${API_URL}/tours/${id}`, {
            headers: getAuthHeader(),
        });
    },

    // Get tour images
    getTourImages: async (tourId: number): Promise<TourImage[]> => {
        const response = await axios.get(`${API_URL}/tours/${tourId}`, {
            headers: getAuthHeader(),
        });
        return response.data.data.images || [];
    },

    // Add image to tour
    addTourImage: async (data: ImageUploadData): Promise<TourImage> => {
        const response = await axios.post(`${API_URL}/tours/${data.tour_id}/images`, data, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Delete tour image
    deleteTourImage: async (imageId: number): Promise<void> => {
        await axios.delete(`${API_URL}/tours/images/${imageId}`, {
            headers: getAuthHeader(),
        });
    },

    // Get featured tours
    getFeaturedTours: async (limit: number = 6): Promise<Tour[]> => {
        const response = await axios.get(`${API_URL}/tours/featured?limit=${limit}`);
        return response.data.data;
    },

    // Search tours
    searchTours: async (
        searchTerm: string,
        filters?: { min_price?: number; max_price?: number; duration_days?: number }
    ): Promise<Tour[]> => {
        const params = new URLSearchParams({ q: searchTerm });
        if (filters?.min_price) params.append('min_price', filters.min_price.toString());
        if (filters?.max_price) params.append('max_price', filters.max_price.toString());
        if (filters?.duration_days) params.append('duration_days', filters.duration_days.toString());

        const response = await axios.get(`${API_URL}/tours/search?${params.toString()}`);
        return response.data.data;
    },
};

export default tourAdminService;

