// src/app/(auth)/forgot-password/page.tsx
"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { authService } from "@/services/auth";
import { FloatingLabelInput } from "@/app/(components)/ui";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.error("Please enter your email");

    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);

      if (res.ok) {
        toast.success(res.message || "Password reset link sent!");
        router.push("/login");
      } else {
        toast.error(res.message || "Failed to send reset mail");
      }
    } catch (err) {
      console.error(err);
      toast.error("Network error, try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center text-white">
      <section className="w-full max-w-sm bg-transparent border border-crimson-500/40 p-6 rounded-xl backdrop-blur-sm shadow-lg">
        <h2 className="text-xl font-bold mb-2 text-center">Forgot Password</h2>
        <p className="text-gray-400 text-sm mb-6 text-center">
          Enter your email address and we'll send you a password reset link.
        </p>

        <form onSubmit={handleSend} className="space-y-5">
          <FloatingLabelInput
            id="email"
            type="email"
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-500 hover:bg-red-400 text-black font-semibold py-2 rounded-md transition"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          <p
            className="text-center text-sm text-red-400 cursor-pointer hover:underline"
            onClick={() => router.push("/login")}
          >
            Back to Login
          </p>
        </form>
      </section>
    </div>
  );
}