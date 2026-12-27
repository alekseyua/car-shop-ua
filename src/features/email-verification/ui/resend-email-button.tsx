"use client";

import { useState } from "react";
import { resendVerification } from "../api/verify-email.api";

interface Props {
  email: string;
}

export function ResendEmailButton({ email }: Props) {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleResend = async () => {
    setLoading(true);

    try {
      const result = await resendVerification(email);

      if (result.ok) {
        setSent(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        disabled={loading || sent}
        onClick={handleResend}
        className="rounded-xl bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 cursor-pointer 
        disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading
          ? "Відправляємо..."
          : sent
            ? "Лист відправлений"
            : "Надіслати лист повторно"}
      </button>
    </div>
  );
}
