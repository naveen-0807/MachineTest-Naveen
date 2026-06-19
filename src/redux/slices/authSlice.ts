import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from '../../types';

const initialState: AuthState = {
  user: null,
  authLoading: true,
  otpLoading: false,
  registerLoading: false,
  error: null,
  verificationId: null,
  isNewUser: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthLoading: (state, action: PayloadAction<boolean>) => {
      state.authLoading = action.payload;
    },

    setOtpLoading: (state, action: PayloadAction<boolean>) => {
      state.otpLoading = action.payload;
    },

    setRegisterLoading: (state, action: PayloadAction<boolean>) => {
      state.registerLoading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.otpLoading = false;
      state.registerLoading = false;
      state.authLoading = false;
    },

    setVerificationId: (state, action: PayloadAction<string | null>) => {
      state.verificationId = action.payload;
      state.otpLoading = false;
      state.error = null;
    },

    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.authLoading = false;
      state.registerLoading = false;
      state.error = null;
    },

    setIsNewUser: (state, action: PayloadAction<boolean>) => {
      state.isNewUser = action.payload;
    },

    clearAuth: (state) => {
      state.user = null;
      state.authLoading = false;
      state.otpLoading = false;
      state.registerLoading = false;
      state.error = null;
      state.verificationId = null;
      state.isNewUser = false;
    },
  },
});
export const {
  setAuthLoading,
  setOtpLoading,
  setRegisterLoading,
  setError,
  setVerificationId,
  setUser,
  setIsNewUser,
  clearAuth
} = authSlice.actions;

export default authSlice.reducer;
