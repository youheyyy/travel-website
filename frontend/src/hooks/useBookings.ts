// ============================================
// BOOKINGS HOOK
// ============================================

import { useState, useEffect } from 'react';
import { bookingService } from '../api';
import { Booking, BookingFilters } from '../types';

export const useBookings = (filters?: BookingFilters) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, [JSON.stringify(filters)]);

  const fetchBookings = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await bookingService.getBookings(filters);
      
      if (response.success && response.data) {
        setBookings(response.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Không thể tải danh sách booking');
    } finally {
      setIsLoading(false);
    }
  };

  const refetch = () => {
    fetchBookings();
  };

  return {
    bookings,
    isLoading,
    error,
    refetch,
  };
};

export const useMyBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await bookingService.getMyBookings();
      
      if (response.success && response.data) {
        setBookings(response.data);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Không thể tải danh sách booking của bạn');
    } finally {
      setIsLoading(false);
    }
  };

  const refetch = () => {
    fetchMyBookings();
  };

  return {
    bookings,
    isLoading,
    error,
    refetch,
  };
};
