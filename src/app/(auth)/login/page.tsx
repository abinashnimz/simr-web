"use client";

import React, { useState, Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { Toaster, toast } from "sonner";
import { ExButton, FloatingLabelInput } from "@/app/(components)/ui";
import { authService } from "@/services/auth";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Ensure the message is coming from our own domain
      if (event.origin !== window.location.origin) return;

      const data = event.data;
      if (data && data.token) {
        toast.success(`Welcome ${data.username || ""}!`);
        // The token is already saved in localStorage by the social auth callback
        const finalRedirect = redirectUrl ? decodeURIComponent(redirectUrl) : "/profile";
        router.push(finalRedirect);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === "token" && event.newValue) {
        // Social auth sets localStorage which triggers this event in the parent window
        const username = localStorage.getItem("username") || "";
        toast.success(`Welcome ${username}!`);
        const finalRedirect = redirectUrl ? decodeURIComponent(redirectUrl) : "/profile";
        router.push(finalRedirect);
      }
    };

    window.addEventListener("message", handleMessage);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("message", handleMessage);
      window.removeEventListener("storage", handleStorage);
    };
  }, [router]);

  // Basic client-side validation
  function validate() {
    if (!email) {
      toast.error("Please enter your email");
      return false;
    }
    // simple email-ish check
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email");
      return false;
    }
    if (!password) {
      toast.error("Please enter your password");
      return false;
    }
    return true;
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {

      if (process.env.NEXT_PUBLIC_MOCK_AUTH === "true") {
        localStorage.setItem("token", "mock-token");
        localStorage.setItem("username", "MockUser");
        // toast.success("Mock login successful!");
        router.push("/dashboard");
        return;
      }

      //  Real API call path using authService
      const res = await authService.login(email, password);


      if (!res.ok) {
        // Backend returns either { message, type } or validation details.
        const message =
          res.message ||
          res.details?.[0]?.message ||
          "Login failed. Please check your credentials.";
        toast.error(message);
        setLoading(false);
        return;
      }

      // Successful login — backend returns token, username, _id, and potentially other details
      // Safely access res.data by defaulting to an empty object
      const data = res.data || { token: "" };
      const { token } = data;

      // Check for flat structure OR nested 'user' object
      // Some APIs return { token, user: { email, ... } } or { token, email, ... }
      const userObj = (data as any).user || data;
      const resUsername = userObj.username || (data as any).username;
      const resEmail = userObj.email || (data as any).email;
      const fullName = userObj.fullName || (data as any).fullName;
      const country = userObj.country || (data as any).country;

      if (!token) {
        toast.error("No token received from server.");
        setLoading(false);
        return;
      }

      // Save token securely for future requests (localStorage for simplicity)
      localStorage.setItem("token", token);
      localStorage.setItem("username", resUsername ?? "");

      // Store userId if available (needed for tournament details API)
      const userId = (data as any)._id || (userObj as any)._id;
      if (userId) {
        localStorage.setItem("userId", userId);
      }

      // Store additional details if available (for join tournament)
      if (resEmail) localStorage.setItem("email", resEmail);
      if (fullName) localStorage.setItem("fullName", fullName);
      if (country) localStorage.setItem("country", country);

      toast.success(`Welcome ${resUsername ?? ""}!`);
      // redirect
      const finalRedirect = redirectUrl ? decodeURIComponent(redirectUrl) : "/profile";
      router.push(finalRedirect);
    } catch (err: any) {
      console.error("Login error:", err);
      toast.error(err?.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }





  return (
    <>
      <Toaster position="top-right" />

        <section className="w-full max-w-sm bg-transparent border border-crimson-500/40 p-6 rounded-xl backdrop-blur-sm shadow-lg">
          <h2 className="text-xl font-bold mb-5">Log In</h2>

          <div className="w-full mb-6">
            <button
              type="button"
              onClick={() => {
                if (redirectUrl) {
                  sessionStorage.setItem('postAuthRedirect', decodeURIComponent(redirectUrl));
                }
                toast.info('Redirecting to Google...');
                window.location.href = 'https://apis.xesports.pro/v1/user/auth/google';
              }}
              className="w-full flex items-center justify-center gap-3 bg-white text-black py-2.5 rounded-md font-semibold hover:bg-gray-100 transition shadow-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
              Continue with Google
            </button>
          </div>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-white/20"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#16031a] px-2 text-white/50">Or continue with email</span>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <FloatingLabelInput
              id="email"
              type="email"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <FloatingLabelInput
              id="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              endAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-white/60 hover:text-white z-20"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              }
            />

            <div className="flex items-center gap-2 text-sm">
              <button
                type="button"
                onClick={() => router.push("/forgot-password")}
                className="text-sm text-crimson-500 underline hover:opacity-90"
              >
                Forgot Password?
              </button>
            </div>

            <div className="flex place-content-center">
              <ExButton type="submit">LOG IN</ExButton>
            </div>

            <div className="border-t border-white/10 pt-4 text-sm text-center text-white/70">
              New here?{" "}
              <Link
                href={redirectUrl ? `/signup?redirect=${encodeURIComponent(redirectUrl)}` : "/signup"}
                className="text-crimson-500 underline"
              >
                Sign Up!
              </Link>
            </div>
          </form>
        </section>
      </>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}