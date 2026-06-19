import type { AppDispatch } from '../store';
import { auth, db } from '../../firebase/config';
import { 
  RecaptchaVerifier, 
  signInWithPhoneNumber, 
  signOut
} from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import {
  setAuthLoading,
  setOtpLoading,
  setRegisterLoading,
  setError,
  setVerificationId,
  setUser,
  setIsNewUser,
  clearAuth
} from '../slices/authSlice';
import type { User } from '../../types';

// Setup Recaptcha
export const setupRecaptcha = async () => {
  if (!window.recaptchaVerifier) {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {
        size: "invisible",
      }
    );

    await window.recaptchaVerifier.render();
  }

  return window.recaptchaVerifier;
};

// Send OTP
export const sendOTP =
  (phoneNumber: string) =>
  async (dispatch: AppDispatch) => {
    try {
      dispatch(setError(null));

      const appVerifier = await setupRecaptcha();

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );

      window.confirmationResult = confirmationResult;

      dispatch(setVerificationId(confirmationResult.verificationId));
    } catch (error: any) {
      console.error("Error sending OTP:", error);
      dispatch(setError(error.message || "Failed to send OTP"));
    }
  };

// Verify OTP and check user existence
export const verifyOTP = (otp: string) => async (dispatch: AppDispatch) => {
  try {
    dispatch(setOtpLoading(true));
    
    if (!window.confirmationResult) {
      throw new Error("No confirmation result found. Please request OTP again.");
    }

    const result = await window.confirmationResult.confirm(otp);
    const user = result.user;
    
    await checkUserExistence(user, dispatch);
    dispatch(setOtpLoading(false));
  } catch (error: any) {
    console.error("Error verifying OTP: ", error);
    dispatch(setError(error.message || 'Invalid OTP'));
  }
};

// Check if user exists in Firestore
const checkUserExistence = async (firebaseUser: FirebaseUser, dispatch: AppDispatch) => {
  try {
    const userDocRef = doc(db, 'users', firebaseUser.uid);
    const userDocSnap = await getDoc(userDocRef);

    if (userDocSnap.exists()) {
      // User exists, login
      const userData = userDocSnap.data() as User;
      dispatch(setUser({
        ...userData,
        uid: firebaseUser.uid,
        phoneNumber: firebaseUser.phoneNumber || '',
      }));
      dispatch(setIsNewUser(false));
    } else {
      // New user, redirect to registration
      dispatch(setUser({
        uid: firebaseUser.uid,
        phoneNumber: firebaseUser.phoneNumber || '',
      }));
      dispatch(setIsNewUser(true));
    }
  } catch (error: any) {
    dispatch(setError(error.message || 'Error checking user data'));
  }
};

// Register new user
export const registerUser = (userData: { displayName: string; email: string }) => async (dispatch: AppDispatch, getState: any) => {
  try {
    dispatch(setRegisterLoading(true));
    const { user } = getState().auth;
    
    if (!user || !user.uid) {
      throw new Error("No authenticated user found");
    }

    const newUser: User = {
      uid: user.uid,
      phoneNumber: user.phoneNumber,
      displayName: userData.displayName,
      email: userData.email,
      createdAt: new Date().toISOString()
    };

    const userDocRef = doc(db, 'users', user.uid);
    await setDoc(userDocRef, newUser);

    dispatch(setUser(newUser));
    dispatch(setIsNewUser(false));
    dispatch(setRegisterLoading(false));
  } catch (error: any) {
    dispatch(setError(error.message || 'Registration failed'));
  }
};

// Logout
export const logoutUser = () => async (dispatch: AppDispatch) => {
  try {
    dispatch(setAuthLoading(true));

    await signOut(auth);

    dispatch(clearAuth());
    dispatch(setAuthLoading(false));
  } catch (error: any) {
    dispatch(setError(error.message || 'Logout failed'));
  }
};

// Listen to Auth State
export const listenAuthState = () => (dispatch: AppDispatch) => {
  dispatch(setAuthLoading(true));

  const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
    if (firebaseUser) {
      await checkUserExistence(firebaseUser, dispatch);
    } else {
      dispatch(clearAuth());
    }

    dispatch(setAuthLoading(false));
  });

  return unsubscribe;
};
