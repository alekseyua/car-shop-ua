import { api } from "@/src/shared/api/client";

export interface VerifyEmailResponse {
  message: string;
}
export interface ResendVerificationResponse {
  message: string;
}

export const verifyEmail = async (token: string) => {
  return api<VerifyEmailResponse>("/auth/verify-email", {
    method: "POST",
    body: JSON.stringify({ token }),
    skipAuth: true,
  });
};

export const resendVerification = async (email: string) => {
  return api<ResendVerificationResponse>("/auth/resend-verification", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
};