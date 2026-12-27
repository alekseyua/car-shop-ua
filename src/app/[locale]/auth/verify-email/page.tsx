import { VerifyEmailPageContent } from "@/src/features/email-verification/ui/verify-email-page-content";
import { Suspense } from "react";

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <Suspense fallback={<p>Завантаження...</p>}>
        <VerifyEmailPageContent />
      </Suspense>
    </main>
  );
}
