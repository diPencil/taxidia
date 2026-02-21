import { useMutation, useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/client";
import { authApi } from "../api/auth";
import { useUserStore } from "../stores/userStore";
import {
  OtpRequestData,
  OtpVerifyData,
  SignUpData,
  SignInData,
  GoogleAuthData,
} from "../validation/auth";

export const useRequestOtp = () => {
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: OtpRequestData) => {
      setLoading(true);
      return apiClient.post("/auth/otp/request", data);
    },
    onSettled: () => setLoading(false),
  });
};

export const useVerifyOtp = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: OtpVerifyData) => {
      setLoading(true);
      return apiClient.post("/auth/otp/verify", data);
    },
    onSuccess: (data) => {
      setUser(data.user);
    },
    onSettled: () => setLoading(false),
  });
};

export const useLogout = () => {
  const logout = useUserStore((state) => state.logout);

  return useMutation({
    mutationFn: async () => {
      return apiClient.post("/auth/logout");
    },
    onSuccess: () => {
      logout();
    },
  });
};

export const useUser = () => {
  const { user, isAuthenticated, isLoading } = useUserStore();

  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      if (!isAuthenticated) return null;
      return apiClient.get("/user");
    },
    enabled: isAuthenticated,
    initialData: user,
  });
};

// Password-based authentication hooks
export const useSignUp = () => {
  const setNeedsVerification = useUserStore(
    (state) => state.setNeedsVerification
  );
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: SignUpData) => {
      setLoading(true);
      return authApi.signUp(data);
    },
    onSuccess: (data, variables) => {
      // After signup, user needs to verify email
      setNeedsVerification(variables.email);
    },
    onSettled: () => setLoading(false),
  });
};

export const useSignIn = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: SignInData) => {
      setLoading(true);
      return authApi.signIn(data);
    },
    onSuccess: (data) => {
      setUser(data.user);
    },
    onSettled: () => setLoading(false),
  });
};

export const useGoogleAuth = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setNeedsVerification = useUserStore(
    (state) => state.setNeedsVerification
  );
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: GoogleAuthData) => {
      setLoading(true);
      return authApi.googleAuth(data);
    },
    onSuccess: (data, variables) => {
      if (data.needsVerification) {
        // New user via Google needs email verification
        setNeedsVerification(data.email);
      } else {
        // Existing user can log in directly
        setUser(data.user);
      }
    },
    onSettled: () => setLoading(false),
  });
};

export const useVerifyEmail = () => {
  const setUser = useUserStore((state) => state.setUser);
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (data: OtpVerifyData) => {
      setLoading(true);
      return authApi.verifyEmail(data);
    },
    onSuccess: (data) => {
      setUser(data.user);
    },
    onSettled: () => setLoading(false),
  });
};

export const useResendOtp = () => {
  const setLoading = useUserStore((state) => state.setLoading);

  return useMutation({
    mutationFn: async (email: string) => {
      setLoading(true);
      return authApi.resendOtp(email);
    },
    onSettled: () => setLoading(false),
  });
};
