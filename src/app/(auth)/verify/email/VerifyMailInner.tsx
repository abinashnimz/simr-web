// src/app/(auth)/verify/email/VerifyMailInner.tsx
// COMMENTED OUT - Email verification is skipped in current registration flow
// Keeping for future reference if email verification is needed

/*
"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { authService } from "@/services/auth";

export default function VerifyMailInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("Verifying your email...");

  // Prevent double-firing in React Strict Mode
  const hasFired = useRef(false);

  useEffect(() => {
    if (hasFired.current) return;

    const token = searchParams.get("token");
    if (!token) {
      setStatus("error");
      setMessage("Invalid verification link.");
      return;
    }

    hasFired.current = true;
    verifyToken(token);
  }, [searchParams]);

  async function verifyToken(token: string) {
    try {
      const res = await authService.verifyEmail(token);

      if (res.ok) {
        setStatus("success");
        setMessage(res.message || "Email verified successfully!");
        toast.success("Email verified! Redirecting...");
        setTimeout(() => router.push("/login"), 2000);
      } else {
        // Check if user is already verified
        if (res.message?.toLowerCase().includes("user already verified")) {
          setStatus("success");
          setMessage("User already verified. Redirecting to login...");
          toast.success("User already verified! Redirecting...");
          setTimeout(() => router.push("/login"), 2000);
        } else {
          setStatus("error");
          setMessage(res.message || "Verification failed.");
          toast.error(res.message || "Verification failed.");
        }
      }
    } catch (error: any) {
      console.error("Verification error:", error);
      setStatus("error");
      setMessage("An error occurred during verification.");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center text-white p-4">
      <div className="max-w-md w-full bg-[#1c1b29] p-8 rounded-xl shadow-lg text-center">
        {status === "loading" && (
          <>
            <div className="text-4xl mb-4 animate-spin">⏳</div>
            <h2 className="text-2xl font-bold mb-2">Verifying...</h2>
            <p className="text-gray-400">{message}</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="text-4xl mb-4">✅</div>
            <h2 className="text-2xl font-bold mb-2 text-green-400">Success!</h2>
            <p className="text-gray-300 mb-6">{message}</p>
            <button
              onClick={() => router.push("/login")}
              className="bg-[#ff4d6d] hover:bg-[#ff3355] text-white px-6 py-2 rounded-md transition"
            >
              Go to Login
            </button>
          </>
        )}

        {status === "error" && (
          <>
            <div className="text-4xl mb-4">❌</div>
            <h2 className="text-2xl font-bold mb-2 text-crimson-500">Error</h2>
            <p className="text-gray-300 mb-6">{message}</p>
            <button
              onClick={() => router.push("/login")}
              className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-2 rounded-md transition"
            >
              Back to Login
            </button>
          </>
        )}
      </div>
    </div>
  );
}
*/

// Placeholder component to prevent errors
export default function VerifyMailInner() {
  return (
    <div className="flex items-center justify-center text-white p-10">
      <p>Email verification is currently disabled.</p>
    </div>
  );
}