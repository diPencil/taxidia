import { apiClient } from "./client";
import type {
  SignUpData,
  SignInData,
  GoogleAuthData,
  OtpVerifyData,
} from "../validation/auth";

export const authApi = {
  // Sign up with email and password
  signUp: async (data: SignUpData) => {
    return apiClient.post("/auth/register", {
      email: data.email,
      password: data.password,
      role: data.role,
    });
  },

  // Sign in with email and password
  signIn: async (data: SignInData) => {
    return apiClient.post("/auth/login", {
      email: data.email,
      password: data.password,
      role: data.role,
    });
  },

  // Google OAuth authentication
  googleAuth: async (data: GoogleAuthData) => {
    return apiClient.post("/auth/google", {
      token: data.token,
      role: data.role,
    });
  },

  // Verify email with OTP
  verifyEmail: async (data: OtpVerifyData) => {
    return apiClient.post("/auth/verify-email", {
      email: data.email,
      code: data.code,
    });
  },

  // Resend OTP
  resendOtp: async (email: string) => {
    return apiClient.post("/auth/resend-otp", { email });
  },

  // Logout
  logout: async () => {
    return apiClient.post("/auth/logout");
  },

  // Get current user
  getCurrentUser: async () => {
    return apiClient.get("/user");
  },
};
