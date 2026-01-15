// ============================================
// BOOKING REDUX SLICE
// ============================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Booking, BookingFilters } from '../types';

interface BookingState {
  bookings: Booking[];
  selectedBooking: Booking | null;
  filters: BookingFilters;
  isLoading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  bookings: [],
  selectedBooking: null,
  filters: {},
  isLoading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload;
      state.error = null;
    },
    setSelectedBooking: (state, action: PayloadAction<Booking | null>) => {
      state.selectedBooking = action.payload;
    },
    setFilters: (state, action: PayloadAction<BookingFilters>) => {
      state.filters = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearBookings: (state) => {
      state.bookings = [];
      state.selectedBooking = null;
      state.error = null;
    },
  },
});

export const {
  setBookings,
  setSelectedBooking,
  setFilters,
  setLoading,
  setError,
  clearBookings,
} = bookingSlice.actions;

export default bookingSlice.reducer;
