export interface User {
  uid: string;
  phoneNumber: string;
  displayName?: string | null;
  email?: string | null;
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  authLoading: boolean;
  otpLoading: boolean;
  registerLoading: boolean;
  error: string | null;
  verificationId: string | null;
  isNewUser: boolean;
}
