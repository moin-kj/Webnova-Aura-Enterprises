"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { FiLock, FiMail } from "react-icons/fi";
import { supabase } from "../../lib/supabase/client";

function LoginForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const sendPasswordReset = async () => {
    setError("");
    setResetSent(false);

    if (!email) {
      setError("Enter your email address first.");
      return;
    }

    setResetLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/callback`,
    });
    setResetLoading(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setResetSent(true);
  };

  return (
    <main className="grid min-h-screen place-items-center bg-[#F4F7F5] px-4 py-10">
      <div className="w-full max-w-[440px] rounded-[24px] border border-black/[0.06] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] sm:p-8">
        <div>
          <p className="text-[13px] font-bold uppercase text-[#20B15A]">Secure Access</p>
          <h1 className="mt-2 text-[30px] font-bold">Admin Login</h1>
          <p className="mt-2 text-[14px] text-black/50">
            Sign in with an authorized owner or admin account.
          </p>
        </div>

        {searchParams.get("reason") === "unauthorized" && (
          <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
            This account is not authorized for the dashboard.
          </div>
        )}

        <form
          onSubmit={async (event) => {
            event.preventDefault();
            setLoading(true);
            setError("");

            const { error: signInError } = await supabase.auth.signInWithPassword({
              email,
              password,
            });

            if (signInError) {
              setError(signInError.message);
              setLoading(false);
              return;
            }

            const {
              data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
              setError("The sign-in session could not be established.");
              setLoading(false);
              return;
            }

            const { data: adminUser, error: allowlistError } = await supabase
              .from("admin_users")
              .select("email, role, active")
              .eq("email", user.email)
              .eq("active", true)
              .maybeSingle();

            if (allowlistError || !adminUser) {
              await supabase.auth.signOut();
              setError(
                "This authenticated account is not authorized for the dashboard."
              );
              setLoading(false);
              return;
            }

            window.location.assign(searchParams.get("next") || "/admin");
          }}
          className="mt-8 space-y-5"
        >
          <label className="block text-[13px] font-semibold">
            Email address
            <div className="mt-2 flex h-[52px] items-center gap-3 rounded-xl border border-black/10 px-4 focus-within:border-[#20B15A] focus-within:ring-4 focus-within:ring-[#20B15A]/10">
              <FiMail className="text-black/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="owner@demo.example"
                className="min-w-0 flex-1 outline-none"
              />
            </div>
          </label>

          <label className="block text-[13px] font-semibold">
            Password
            <div className="mt-2 flex h-[52px] items-center gap-3 rounded-xl border border-black/10 px-4 focus-within:border-[#20B15A] focus-within:ring-4 focus-within:ring-[#20B15A]/10">
              <FiLock className="text-black/40" />
              <input
                type="password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="min-w-0 flex-1 outline-none"
              />
            </div>
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] text-red-700">
              {error}
            </p>
          )}
          {resetSent && (
            <p className="rounded-xl bg-[#D7F5DC] px-4 py-3 text-[13px] text-[#168445]">
              Password reset email sent. Check your inbox.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="h-[54px] w-full rounded-xl bg-[#20B15A] text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(32,177,90,0.18)] transition-colors hover:bg-[#189B4E] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
          <button
            type="button"
            onClick={sendPasswordReset}
            disabled={resetLoading}
            className="w-full text-[13px] font-semibold text-[#168445] hover:underline disabled:opacity-60"
          >
            {resetLoading ? "Sending reset email..." : "Forgot password?"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#F4F7F5]" />}>
      <LoginForm />
    </Suspense>
  );
}
