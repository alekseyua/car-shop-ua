"use client";

import { useState } from "react";
import { useAuthStore } from "../model/auth.store";
import { startGoogleLink } from "../api/auth.api";

export function LinkGoogleButton() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLinkGoogle() {
    if (!accessToken) {
      setError("Сначала войдите в аккаунт");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { url } = await startGoogleLink(accessToken);
      window.location.assign(url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Не удалось начать привязку",
      );
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-sm">
      <button
        type="button"
        disabled={loading}
        onClick={handleLinkGoogle}
        className="
          group relative flex w-full items-center justify-center gap-3
          rounded-xl border border-gray-200 bg-white px-5 py-3.5
          text-sm font-semibold text-gray-700 shadow-sm
          transition-all duration-200
          hover:border-gray-300 hover:bg-gray-50 hover:shadow-md cursor-pointer
          active:scale-[0.98]
          disabled:cursor-not-allowed disabled:opacity-60
          dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100
          dark:hover:border-gray-600 dark:hover:bg-gray-800
        "
      >
        {loading ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />
        ) : (
          <svg
            className="h-5 w-5 shrink-0"
            viewBox="0 0 48 48"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#FFC107"
              d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.9 6.1-15z"
            />
            <path
              fill="#4CAF50"
              d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20 20 0 0 0 24 44z"
            />
            <path
              fill="#1976D2"
              d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.2H5.8a20 20 0 0 0 0 17.6z"
            />
            <path
              fill="#EA4335"
              d="M24 12.9c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.9 29.5 5 24 5A20 20 0 0 0 5.8 15.2l6.8 5.2c1.6-4.9 6.1-7.5 11.4-7.5z"
            />
          </svg>
        )}

        <span>
          {loading ? "Переход к Google..." : "Привязать аккаунт Google"}
        </span>
      </button>

      {error && (
        <p
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
        >
          <span>⚠</span>
          {error}
        </p>
      )}

      <p className="mt-2 text-center text-xs text-gray-500 dark:text-gray-400">
        Привяжите Google для быстрого входа в аккаунт
      </p>
    </div>
  );
}
