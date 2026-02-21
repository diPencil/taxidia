"use client";

import { useMemo } from "react";
import { Check, X } from "lucide-react";

interface PasswordStrengthProps {
  password: string;
}

interface Requirement {
  label: string;
  test: (password: string) => boolean;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const requirements: Requirement[] = [
    {
      label: "At least 8 characters",
      test: (pwd) => pwd.length >= 8,
    },
    {
      label: "One uppercase letter",
      test: (pwd) => /[A-Z]/.test(pwd),
    },
    {
      label: "One lowercase letter",
      test: (pwd) => /[a-z]/.test(pwd),
    },
    {
      label: "One number",
      test: (pwd) => /[0-9]/.test(pwd),
    },
  ];

  const strength = useMemo(() => {
    if (!password) return { level: 0, label: "", color: "" };

    const passed = requirements.filter((req) => req.test(password)).length;
    const percentage = (passed / requirements.length) * 100;

    if (percentage < 50) {
      return {
        level: percentage,
        label: "Weak",
        color: "bg-red-500",
      };
    } else if (percentage < 100) {
      return {
        level: percentage,
        label: "Medium",
        color: "bg-yellow-500",
      };
    } else {
      return {
        level: percentage,
        label: "Strong",
        color: "bg-green-500",
      };
    }
  }, [password]);

  if (!password) return null;

  return (
    <div className="space-y-2">
      {/* Strength Bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-600">Password strength</span>
          <span
            className={`font-medium ${
              strength.label === "Weak"
                ? "text-red-600"
                : strength.label === "Medium"
                ? "text-yellow-600"
                : "text-green-600"
            }`}
          >
            {strength.label}
          </span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${strength.color}`}
            style={{ width: `${strength.level}%` }}
          />
        </div>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        {requirements.map((req, index) => {
          const passed = req.test(password);
          return (
            <div key={index} className="flex items-center gap-2 text-xs">
              {passed ? (
                <Check className="w-3 h-3 text-green-600" />
              ) : (
                <X className="w-3 h-3 text-gray-400" />
              )}
              <span className={passed ? "text-green-600" : "text-gray-500"}>
                {req.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
