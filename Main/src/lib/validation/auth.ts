import { z } from "zod";

// Password-based authentication schemas
export const signUpSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
    role: z.enum(["customer", "agent"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(["customer", "agent"]),
});

// OTP-based authentication schemas (backward compatibility)
export const otpRequestSchema = z.object({
  email: z.string().email("Invalid email address"),
  type: z.enum(["email", "phone"]).default("email"),
  role: z.enum(["customer", "agent"]).default("customer"),
});

export const otpVerifySchema = z.object({
  email: z.string().email("Invalid email address"),
  code: z
    .string()
    .min(6, "Code must be 6 digits")
    .max(6, "Code must be 6 digits"),
});

// Google OAuth schema
export const googleAuthSchema = z.object({
  token: z.string(),
  role: z.enum(["customer", "agent"]).default("customer"),
});

// Types
export type SignUpData = z.infer<typeof signUpSchema>;
export type SignInData = z.infer<typeof signInSchema>;
export type OtpRequestData = z.infer<typeof otpRequestSchema>;
export type OtpVerifyData = z.infer<typeof otpVerifySchema>;
export type GoogleAuthData = z.infer<typeof googleAuthSchema>;
