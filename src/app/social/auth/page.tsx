"use client";

import { useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

function SocialAuthContent() {
  const searchParams = useSearchParams();

  useEffect(() => {
    console.log("SocialAuth: Mounted. URL is", window.location.href);
    const token = searchParams.get("token");
    const username = searchParams.get("username");
    const email = searchParams.get("email");
    const _id = searchParams.get("_id");

    console.log("SocialAuth: Extracted token:", token ? "YES" : "NO");

    if (token) {
      console.log("SocialAuth: Setting localStorage...");
      // Create data object
      const authData = { token, username, email, _id };

      // 1. Always set localStorage as the most reliable fallback across windows
      localStorage.setItem("token", token);
      if (username) localStorage.setItem("username", username);
      if (_id) localStorage.setItem("userId", _id);
      if (email) localStorage.setItem("email", email);

      console.log("SocialAuth: Attempting to postMessage to opener");
      // 2. Try to post message to opener
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage(authData, "*");
      } 
      
      console.log("SocialAuth: Closing popup...");
      // 3. Try to close the popup after a brief delay to ensure postMessage is sent
      setTimeout(() => {
        window.close();
      }, 100);

      // 4. If window didn't close (opened manually), redirect after a short delay
      setTimeout(() => {
        const storedRedirect = sessionStorage.getItem("postAuthRedirect");
        if (storedRedirect) {
          sessionStorage.removeItem("postAuthRedirect");
          console.log("SocialAuth: Window didn't close, redirecting to", storedRedirect);
          window.location.href = storedRedirect;
        } else {
          console.log("SocialAuth: Window didn't close, redirecting to home manually.");
          window.location.href = "/profile";
        }
      }, 1000);
    } else {
      console.error("SocialAuth: No token found in URL!");
    }
  }, [searchParams]);

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-[#0a0a0a] text-white p-4">
      <div className="text-center max-w-lg">
        {searchParams.get("token") ? (
          <>
            <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-crimson-500 border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"></div>
            <p className="text-lg font-semibold">Completing authentication...</p>
          </>
        ) : (
          <>
            <p className="text-xl font-bold text-red-500 mb-2">Authentication Error</p>
            <p className="text-gray-300 mb-4">No token found in the callback URL.</p>
            <div className="bg-gray-800 p-3 rounded text-left text-xs break-all overflow-auto max-h-40">
              <span className="text-gray-400">URL: </span>
              {typeof window !== 'undefined' ? window.location.href : 'Loading...'}
            </div>
            <button 
              onClick={() => window.close()} 
              className="mt-6 px-4 py-2 bg-crimson-500 rounded font-semibold"
            >
              Close Window
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function SocialAuthCallback() {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-full items-center justify-center bg-[#0a0a0a] text-white">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-crimson-500 border-r-transparent align-[-0.125em]"></div>
        </div>
      </div>
    }>
      <SocialAuthContent />
    </Suspense>
  );
}
