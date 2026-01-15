// ============================================
// TOURS HOOK
// ============================================

import { useState, useEffect } from 'react';
import { tourService } from '../api';
import { Tour, TourFilters } from '../types';

export const useTours = (filters?: TourFilters) => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTours();
  }, [JSON.stringify(filters)]);

  const fetchTours = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await tourService.getTours(filters);
      
      if (response.success && response.data) {
        setTours(response.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Không thể tải danh sách tour');
    } finally {
      setIsLoading(false);
    }
  };

  const refetch = () => {
    fetchTours();
  };

  return {
    tours,
    isLoading,
    error,
    refetch,
  };
};

export const useTour = (tourId: number) => {
  const [tour, setTour] = useState<Tour | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tourId) {
      fetchTour();
    }
  }, [tourId]);

  const fetchTour = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await tourService.getTourById(tourId);
      
      if (response.success && response.data) {
        setTour(response.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Không thể tải thông tin tour');
    } finally {
      setIsLoading(false);
    }
  };

  const refetch = () => {
    fetchTour();
  };

  return {
    tour,
    isLoading,
    error,
    refetch,
  };
};
