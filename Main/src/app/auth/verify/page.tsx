"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpVerifySchema, OtpVerifyData } from "@/lib/validation/auth";
import { useVerifyEmail, useResendOtp } from "@/lib/hooks/useAuth";
import { useUserStore } from "@/lib/stores/userStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";

export default function VerifyPage() {
  const router = useRouter();
  const { verificationEmail, needsVerification } = useUserStore();
  const [countdown, setCountdown] = useState(0);
  const codeInputRef = useRef<HTMLInputElement>(null);

  const verifyEmail = useVerifyEmail();
  const resendOtp = useResendOtp();

  const form = useForm<OtpVerifyData>({
    resolver: zodResolver(otpVerifySchema),
    defaultValues: {
      email: verificationEmail || "",
      code: "",
    },
  });

  // Redirect if no verification needed
  useEffect(() => {
    if (!needsVerification || !verificationEmail) {
      router.push("/auth");
    }
  }, [needsVerification, verificationEmail, router]);

  // Auto-focus code input
  useEffect(() => {
    codeInputRef.current?.focus();
  }, []);

  // Countdown timer for resend
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const onSubmit = (data: OtpVerifyData) => {
    verifyEmail.mutate(data, {
      onSuccess: () => {
        router.push("/dashboard");
      },
    });
  };

  const handleResend = () => {
    if (countdown > 0 || !verificationEmail) return;

    resendOtp.mutate(verificationEmail, {
      onSuccess: () => {
        setCountdown(60); // Start 60 second countdown
      },
    });
  };

  // Auto-submit when 6 digits are entered
  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    form.setValue("code", value);

    if (value.length === 6) {
      form.handleSubmit(onSubmit)();
    }
  };

  if (!needsVerification || !verificationEmail) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link
            href="/auth"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Sign In
          </Link>
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Check Your Email</h1>
          <p className="text-gray-600 mt-2">We've sent a 6-digit code to</p>
          <p className="text-gray-900 font-medium mt-1">{verificationEmail}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Verify Your Email</CardTitle>
            <CardDescription>
              Enter the verification code to complete your registration
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  ref={codeInputRef}
                  id="code"
                  type="text"
                  placeholder="000000"
                  maxLength={6}
                  className="text-center text-2xl tracking-widest font-semibold"
                  {...form.register("code")}
                  onChange={handleCodeChange}
                  autoComplete="one-time-code"
                />
                {form.formState.errors.code && (
                  <p className="text-sm text-red-500">
                    {form.formState.errors.code.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={
                  verifyEmail.isPending || form.watch("code").length !== 6
                }
              >
                {verifyEmail.isPending ? "Verifying..." : "Verify Email"}
              </Button>

              {verifyEmail.error && (
                <p className="text-sm text-red-500 text-center">
                  {verifyEmail.error.message || "Invalid or expired code"}
                </p>
              )}
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 mb-2">
                Didn't receive the code?
              </p>
              <Button
                type="button"
                variant="ghost"
                onClick={handleResend}
                disabled={countdown > 0 || resendOtp.isPending}
                className="text-indigo-600 hover:text-indigo-700"
              >
                {countdown > 0
                  ? `Resend in ${countdown}s`
                  : resendOtp.isPending
                  ? "Sending..."
                  : "Resend Code"}
              </Button>
              {resendOtp.isSuccess && (
                <p className="text-sm text-green-600 mt-2">
                  Code sent successfully!
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Make sure to check your spam folder if you don't see the email
          </p>
        </div>
      </div>
    </div>
  );
}
