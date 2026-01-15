// ============================================
// TOUR REDUX SLICE
// ============================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Tour, TourFilters } from '../types';

interface TourState {
  tours: Tour[];
  selectedTour: Tour | null;
  filters: TourFilters;
  isLoading: boolean;
  error: string | null;
}

const initialState: TourState = {
  tours: [],
  selectedTour: null,
  filters: {},
  isLoading: false,
  error: null,
};

const tourSlice = createSlice({
  name: 'tour',
  initialState,
  reducers: {
    setTours: (state, action: PayloadAction<Tour[]>) => {
      state.tours = action.payload;
      state.error = null;
    },
    setSelectedTour: (state, action: PayloadAction<Tour | null>) => {
      state.selectedTour = action.payload;
    },
    setFilters: (state, action: PayloadAction<TourFilters>) => {
      state.filters = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearTours: (state) => {
      state.tours = [];
      state.selectedTour = null;
      state.error = null;
    },
  },
});

export const {
  setTours,
  setSelectedTour,
  setFilters,
  setLoading,
  setError,
  clearTours,
} = tourSlice.actions;

export default tourSlice.reducer;
