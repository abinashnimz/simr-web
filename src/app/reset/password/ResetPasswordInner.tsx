// src/app/reset/password/ResetPasswordInner.tsx
"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import { authService } from "@/services/auth";

export default function ResetPasswordInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigationTimer = useRef<NodeJS.Timeout | null>(null);

  // ✅ Extract token from URL query (?token=...)
  useEffect(() => {
    const t = searchParams.get("token");
    setToken(t);
  }, [searchParams]);

  // Cleanup navigation timer on unmount
  useEffect(() => {
    return () => {
      if (navigationTimer.current) {
        clearTimeout(navigationTimer.current);
      }
    };
  }, []);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      toast.error("Token is missing or invalid.");
      return;
    }
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirm) {
      toast.error("Passwords do not match!");
      return;
    }

    setLoading(true);

    try {
      const res = await authService.resetPassword(token, password);

      if (res.ok) {
        toast.success(res.message || "Password reset successfully");
        navigationTimer.current = setTimeout(() => {
          router.push("/login");
        }, 900);
        return;
      }

      // Handle specific error cases if needed, though authService returns generic structure
      // Assuming 401 handling is done via message check or we can enhance authService later
      // For now, we trust the message from backend

      toast.error(res.message || "Reset failed. Try again.");

      if (res.message?.toLowerCase().includes("expired") || res.message?.toLowerCase().includes("invalid")) {
        navigationTimer.current = setTimeout(() => router.push("/forgot-password"), 1200);
      }

    } catch (err) {
      console.error("Reset error:", err);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🔄</div>
          <p>Redirecting to password reset...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0f1a] p-4">
      <div className="w-full max-w-md bg-[#1c1b29] text-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-4 text-center">Reset Password</h2>

        {!token && (
          <p className="text-sm text-gray-300 mb-4">
            No token found in the URL. Paste the reset token here (from your email) or request a new link.
          </p>
        )}

        <form onSubmit={handleReset} className="space-y-4">
          {/* manual token (shown when no token available) */}
          {!token && (
            <div>
              <label className="block text-sm mb-1">Reset Token</label>
              <input
                value={token ?? ""}
                onChange={(e) => setToken(e.target.value || null)}
                placeholder="paste token here"
                className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 focus:outline-none"
              />
            </div>
          )}

          <div className="relative">
            <label className="block text-sm mb-1">New password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-9 text-white/60 hover:text-white"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div>
            <label className="block text-sm mb-1">Confirm password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat new password"
              className="w-full px-3 py-2 rounded-md bg-transparent border border-gray-600 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-500 hover:bg-red-400 text-black font-semibold py-2 rounded-md transition disabled:opacity-60"
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
}