"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "@/src/i18n/navigation";
import { verifyEmail } from "../api/verify-email.api";

export default function VerifyEmail() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!token) {
      setError("Посилання для підтвердження відсутнє");
      setLoading(false);
      return;
    }

    let active = true;

    const confirmEmail = async () => {
      try {
        const result = await verifyEmail(token);

        if (!active) return;

        if (!result.ok) {
          throw new Error(
            typeof result.error === "string"
              ? result.error
              : "Помилка підтвердження",
          );
        }

        setSuccess(true);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Помилка підтвердження email",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    confirmEmail();

    return () => {
      active = false;
    };
  }, [token]);

  return (
    <div className="flex  items-center justify-center px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-md">
        {loading ? (
          <p>Перевіряємо вашу електронну пошту...</p>
        ) : success ? (
          <>
            <div className="mb-4 text-5xl">✅</div>

            <h1 className="mb-3 text-2xl font-bold text-black">
              Email підтверджено!
            </h1>

            <p className="mb-6 text-gray-600">
              Тепер ви можете увійти у свій обліковий запис.
            </p>

            <button
              onClick={() => router.push("/login")}
              className="w-full rounded-md bg-red-600 py-3 text-white hover:bg-red-700"
            >
              Увійти
            </button>
          </>
        ) : (
          <>
            <div className="mb-4 text-5xl">❌</div>

            <h1 className="mb-3 text-xl font-bold text-black">
              Не вдалося підтвердити email
            </h1>

            <p className="mb-6 text-gray-600">{error}</p>
            <button
              onClick={() => router.push("/login")}
              className="w-full rounded-md bg-red-600 py-3 text-white"
            >
              Повернутися до входу
            </button>
          </>
        )}
      </div>
    </div>
  );
}
