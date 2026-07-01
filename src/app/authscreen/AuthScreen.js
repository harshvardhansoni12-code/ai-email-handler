"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AuthScreen() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!isValidEmail) {
      setMessage("Please enter a valid email address.");
      setIsSubmitted(false);
      return;
    }

    setMessage(
      `A secure OAuth sign-in link has been sent to ${normalizedEmail}. Check your inbox to continue.`,
    );
    setIsSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.22),_transparent_30%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_45%,_#e0f2fe_100%)] px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-12">
        <div className="max-w-xl text-center lg:text-left">
          <div className="mb-4 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
            OAuth Email Login
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Continue with your email.
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Use a secure email-based sign-in flow to access your account quickly
            and safely.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_15px_45px_rgba(15,23,42,0.08)] sm:p-8"
        >
          <div className="space-y-2">
            <Label
              className="text-sm font-medium text-slate-700"
              htmlFor="email"
            >
              Email address
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (message) {
                  setMessage("");
                  setIsSubmitted(false);
                }
              }}
              placeholder="you@example.com"
              required
            />
          </div>

          <Button type="submit" className="mt-6 w-full">
            Continue with email
          </Button>

          <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50 px-3 py-3 text-sm text-cyan-700">
            <p>
              {isSubmitted
                ? message
                : "We’ll send you a secure sign-in link to continue."}
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
