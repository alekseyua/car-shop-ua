import { useState } from "react";
import { VerificationStatus } from "./types";
import { verifyEmail } from "../api/verify-email.api";



export const useVerifyEmail = () => {
  const [status, setStatus] = useState<VerificationStatus>("idle");

  const [message, setMessage] = useState("");

  const verify = async (token: string) => {
    setStatus("loading");
    setMessage("");

    const result = await verifyEmail(token);

    if (result.ok) {
      setStatus("success");
      setMessage(result.data.message);
      return;
    }

    setStatus("error");
    setMessage(
      typeof result.error === "string"
        ? result.error
        : "Не удалось подтвердить email",
    );
  };

  return {
    status,
    message,
    verify,
  };
};