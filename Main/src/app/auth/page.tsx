"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signUpSchema,
  signInSchema,
  SignUpData,
  SignInData,
} from "@/lib/validation/auth";
import { useSignUp, useSignIn, useGoogleAuth } from "@/lib/hooks/useAuth";
import { useUserStore } from "@/lib/stores/userStore";
import { GoogleAuthService } from "@/lib/auth/google";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Mail, Lock, ArrowLeft, User, Shield, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { PasswordStrength } from "@/components/auth/PasswordStrength";
import { GoogleButton } from "@/components/auth/GoogleButton";

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [selectedRole, setSelectedRole] = useState<"customer" | "agent">(
    "customer"
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const signUp = useSignUp();
  const signIn = useSignIn();
  const googleAuth = useGoogleAuth();
  const { needsVerification, verificationEmail } = useUserStore();

  const signUpForm = useForm<SignUpData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      role: "customer",
    },
  });

  const signInForm = useForm<SignInData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      role: "customer",
    },
  });

  // Update role in forms when selection changes
  const handleRoleChange = (role: "customer" | "agent") => {
    setSelectedRole(role);
    signUpForm.setValue("role", role);
    signInForm.setValue("role", role);
  };

  const onSignUpSubmit = (data: SignUpData) => {
    signUp.mutate(data, {
      onSuccess: () => {
        // Redirect to verification page
        router.push("/auth/verify");
      },
    });
  };

  const onSignInSubmit = (data: SignInData) => {
    signIn.mutate(data, {
      onSuccess: () => {
        router.push("/dashboard");
      },
    });
  };

  const handleGoogleAuth = async () => {
    try {
      const { token } = await GoogleAuthService.signIn();

      googleAuth.mutate(
        { token, role: selectedRole },
        {
          onSuccess: (data) => {
            if (data.needsVerification) {
              router.push("/auth/verify");
            } else {
              router.push("/dashboard");
            }
          },
        }
      );
    } catch (error) {
      console.error("Google auth error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-3">
      <div className="w-full max-w-md">
        <div className="text-center mb-3">
          <Link
            href="/"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-700 mb-2"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <p className="text-gray-600">
            {mode === "signin"
              ? "Sign in to your account"
              : "Create your account to get started"}
          </p>
        </div>

        <Card className="py-5">
          <CardHeader className="py-0 my-0">
            <Tabs
              value={mode}
              onValueChange={(value) => setMode(value as "signin" | "signup")}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign In</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            {/* Role Selection */}
            <div className="space-y-3 mb-5">
              <Label className="text-base font-medium">Account Type</Label>
              <RadioGroup
                value={selectedRole}
                onValueChange={handleRoleChange}
                className="grid grid-cols-2 gap-4"
              >
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="customer" id="customer" />
                  <Label
                    htmlFor="customer"
                    className="flex items-center space-x-2 cursor-pointer flex-1"
                  >
                    <User className="w-4 h-4" />
                    <span>Customer</span>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="agent" id="agent" />
                  <Label
                    htmlFor="agent"
                    className="flex items-center space-x-2 cursor-pointer flex-1"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Agent</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Sign In Form */}
            {mode === "signin" && (
              <form
                onSubmit={signInForm.handleSubmit(onSignInSubmit)}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="Enter your email"
                      className="pl-10"
                      {...signInForm.register("email")}
                    />
                  </div>
                  {signInForm.formState.errors.email && (
                    <p className="text-sm text-red-500">
                      {signInForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signin-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signin-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      {...signInForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {signInForm.formState.errors.password && (
                    <p className="text-sm text-red-500">
                      {signInForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={signIn.isPending}
                >
                  {signIn.isPending ? "Signing In..." : "Sign In"}
                </Button>

                {signIn.error && (
                  <p className="text-sm text-red-500 text-center">
                    {signIn.error.message}
                  </p>
                )}
              </form>
            )}

            {/* Sign Up Form */}
            {mode === "signup" && (
              <form
                onSubmit={signUpForm.handleSubmit(onSignUpSubmit)}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email"
                      className="pl-10"
                      {...signUpForm.register("email")}
                    />
                  </div>
                  {signUpForm.formState.errors.email && (
                    <p className="text-sm text-red-500">
                      {signUpForm.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      className="pl-10 pr-10"
                      {...signUpForm.register("password")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {signUpForm.formState.errors.password && (
                    <p className="text-sm text-red-500">
                      {signUpForm.formState.errors.password.message}
                    </p>
                  )}
                </div>

                {/* Password Strength Indicator */}
                {signUpForm.watch("password") && (
                  <PasswordStrength password={signUpForm.watch("password")} />
                )}

                <div className="space-y-2">
                  <Label htmlFor="signup-confirm-password">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="signup-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm your password"
                      className="pl-10 pr-10"
                      {...signUpForm.register("confirmPassword")}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                  {signUpForm.formState.errors.confirmPassword && (
                    <p className="text-sm text-red-500">
                      {signUpForm.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={signUp.isPending}
                >
                  {signUp.isPending ? "Creating Account..." : "Sign Up"}
                </Button>

                {signUp.error && (
                  <p className="text-sm text-red-500 text-center">
                    {signUp.error.message}
                  </p>
                )}
              </form>
            )}

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">OR</span>
              </div>
            </div>

            {/* Google OAuth Button */}
            <GoogleButton
              onClick={handleGoogleAuth}
              loading={googleAuth.isPending}
              disabled={signUp.isPending || signIn.isPending}
            />

            {googleAuth.error && (
              <p className="text-sm text-red-500 text-center mt-2">
                {googleAuth.error.message}
              </p>
            )}
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            By continuing, you agree to our{" "}
            <a href="#" className="text-indigo-600 hover:text-indigo-700">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-indigo-600 hover:text-indigo-700">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
