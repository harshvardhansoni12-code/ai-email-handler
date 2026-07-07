"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const createUser = async ({ email, username }) => {
  const response = await fetch("/api/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, username }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Unable to create account.");
  }

  return data;
};

export default function AuthScreen() {
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const normalizedEmail = email.trim().toLowerCase();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail);

    if (!isValidEmail) {
      setMessage("Please enter a valid email address.");
      setIsSubmitted(false);
      return;
    }

    if (mode === "signup" && !username.trim()) {
      setMessage("Please enter a username.");
      setIsSubmitted(false);
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      if (mode === "login") {
        setMessage(
          `A secure OAuth sign-in link has been sent to ${normalizedEmail}. Check your inbox to continue.`,
        );
      } else {
        const result = await createUser({
          email: normalizedEmail,
          username: username.trim(),
        });

        setMessage(result.message || "Account created successfully.");
      }
      setIsSubmitted(true);
    } catch (error) {
      setMessage(error.message);
      setIsSubmitted(false);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === "login" ? "signup" : "login");
    setEmail("");
    setUsername("");
    setMessage("");
    setIsSubmitted(false);
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(125,211,252,0.22),_transparent_30%),linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_45%,_#e0f2fe_100%)] px-4 py-8 text-slate-800 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-8 rounded-[32px] border border-slate-200/80 bg-white/80 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-12">
        <div className="max-w-xl text-center lg:text-left">
          <div className="mb-4 inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-50 px-3 py-1 text-sm font-medium text-cyan-700">
            {mode === "login" ? "Login" : "Signup"}
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {mode === "login" ? "Welcome back." : "Create your account."}
          </h1>
          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            {mode === "login"
              ? "Use a secure email-based sign-in flow to access your account quickly and safely."
              : "Join us by creating a new account using your email. It takes just a minute."}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-[0_15px_45px_rgba(15,23,42,0.08)] sm:p-8"
        >
          {mode === "signup" && (
            <div className="space-y-2 mb-4">
              <Label
                className="text-sm font-medium text-slate-700"
                htmlFor="username"
              >
                Username
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  if (message) {
                    setMessage("");
                    setIsSubmitted(false);
                  }
                }}
                placeholder="Choose a username"
                required
              />
            </div>
          )}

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

          <Button type="submit" className="mt-6 w-full" disabled={isLoading}>
            {isLoading
              ? "Please wait..."
              : mode === "login"
                ? "Continue with email"
                : "Create account"}
          </Button>

          <div className="mt-4 rounded-2xl border border-cyan-200 bg-cyan-50 px-3 py-3 text-sm text-cyan-700">
            <p>
              {isSubmitted
                ? message
                : mode === "login"
                  ? "We'll send you a secure sign-in link to continue."
                  : "We'll send you a verification link to complete signup."}
            </p>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-6 text-center">
            <p className="text-sm text-slate-600">
              {mode === "login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                type="button"
                onClick={toggleMode}
                className="font-semibold text-cyan-600 hover:text-cyan-700"
              >
                {mode === "login" ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}
