import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  serviceType: 'outstation',
  journeyType: 'one-way',
  from: '',
  to: '',
  trip: '',
  pickupDate: '',
  returnDate: '',
  pickupTime: '',
  passengers: 1,
  fromSuggestions: [],
  toSuggestions: [],
  tripSuggestions: [],
  showFromSuggestions: false,
  showToSuggestions: false,
  showTripSuggestions: false,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    setServiceType: (state, action) => {
      state.serviceType = action.payload;
    },
    setJourneyType: (state, action) => {
      state.journeyType = action.payload;
    },
    setFrom: (state, action) => {
      state.from = action.payload;
    },
    setTo: (state, action) => {
      state.to = action.payload;
    },
    setTrip: (state, action) => {
      state.trip = action.payload;
    },
    setPickupDate: (state, action) => {
      state.pickupDate = action.payload;
    },
    setReturnDate: (state, action) => {
      state.returnDate = action.payload;
    },
    setPickupTime: (state, action) => {
      state.pickupTime = action.payload;
    },
    setPassengers: (state, action) => {
      state.passengers = action.payload;
    },
    setFromSuggestions: (state, action) => {
      state.fromSuggestions = action.payload;
    },
    setToSuggestions: (state, action) => {
      state.toSuggestions = action.payload;
    },
    setTripSuggestions: (state, action) => {
      state.tripSuggestions = action.payload;
    },
    setShowFromSuggestions: (state, action) => {
      state.showFromSuggestions = action.payload;
    },
    setShowToSuggestions: (state, action) => {
      state.showToSuggestions = action.payload;
    },
    setShowTripSuggestions: (state, action) => {
      state.showTripSuggestions = action.payload;
    },
  },
});

export const {
  setServiceType,
  setJourneyType,
  setFrom,
  setTo,
  setTrip,
  setPickupDate,
  setReturnDate,
  setPickupTime,
  setPassengers,
  setFromSuggestions,
  setToSuggestions,
  setTripSuggestions,
  setShowFromSuggestions,
  setShowToSuggestions,
  setShowTripSuggestions,
} = bookingSlice.actions;

export default bookingSlice.reducer;
