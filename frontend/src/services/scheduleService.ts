import axios from 'axios';
import { TourSchedule, ScheduleFormData } from '../types/tour.types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Get auth token from localStorage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const scheduleService = {
    // Get all schedules with optional filters
    getSchedules: async (filters?: {
        tour_id?: number;
        status?: string;
        from_date?: string;
        to_date?: string;
    }): Promise<TourSchedule[]> => {
        const params = new URLSearchParams();
        if (filters?.tour_id) params.append('tour_id', filters.tour_id.toString());
        if (filters?.status) params.append('status', filters.status);
        if (filters?.from_date) params.append('from_date', filters.from_date);
        if (filters?.to_date) params.append('to_date', filters.to_date);

        const response = await axios.get(`${API_URL}/schedules?${params.toString()}`, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Get schedule by ID
    getScheduleById: async (id: number): Promise<TourSchedule> => {
        const response = await axios.get(`${API_URL}/schedules/${id}`, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Create new schedule
    createSchedule: async (data: ScheduleFormData): Promise<TourSchedule> => {
        const response = await axios.post(`${API_URL}/schedules`, data, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Update schedule
    updateSchedule: async (id: number, data: Partial<ScheduleFormData>): Promise<TourSchedule> => {
        const response = await axios.put(`${API_URL}/schedules/${id}`, data, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Delete schedule
    deleteSchedule: async (id: number): Promise<void> => {
        await axios.delete(`${API_URL}/schedules/${id}`, {
            headers: getAuthHeader(),
        });
    },

    // Get upcoming schedules for a tour
    getUpcomingSchedules: async (tourId: number, limit: number = 10): Promise<TourSchedule[]> => {
        const response = await axios.get(`${API_URL}/schedules/upcoming/${tourId}?limit=${limit}`, {
            headers: getAuthHeader(),
        });
        return response.data.data;
    },

    // Check availability
    checkAvailability: async (
        scheduleId: number,
        requiredSlots: number
    ): Promise<{ is_available: boolean; remaining_slots: number }> => {
        const response = await axios.get(
            `${API_URL}/schedules/${scheduleId}/availability?slots=${requiredSlots}`,
            {
                headers: getAuthHeader(),
            }
        );
        return response.data.data;
    },
};

export default scheduleService;

