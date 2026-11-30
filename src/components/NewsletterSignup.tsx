"use client";
import { useState } from "react";

type Props = {
  /** "dark" for cream-on-brown panels, "light" for cream backgrounds. */
  variant?: "dark" | "light";
  /** Where this instance lives, for logging. */
  source?: string;
  heading?: string;
  blurb?: string;
};

export default function NewsletterSignup({
  variant = "dark",
  source = "unknown",
  heading = "The Transfer Letter",
  blurb = "Every other week: a deadline worth knowing, something I learned from this cycle, and one thing most applicants get wrong. Free, and built to stay that way.",
}: Props) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const dark = variant === "dark";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(data?.error ?? "Could not subscribe");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setMessage("Could not subscribe");
      setStatus("error");
    }
  }

  return (
    <div
      className={`rounded-2xl p-8 md:p-10 ${
        dark ? "bg-[#2a1408]" : "bg-[#f0e8d8] border border-[#e8d5b5]"
      }`}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="w-2 h-2 rounded-full bg-[#7a9e7e] animate-pulse shrink-0" />
        <span className="text-xs text-[#7a9e7e] font-medium uppercase tracking-widest">
          Free · Every other week
        </span>
      </div>

      <h3
        className={`font-serif text-3xl md:text-4xl font-semibold leading-tight mb-3 ${
          dark ? "text-[#f0e8d8]" : "text-[#2a1408]"
        }`}
      >
        {heading}
      </h3>

      <p className={`text-sm leading-relaxed mb-6 max-w-xl ${dark ? "text-[#c9b8a8]" : "text-[#8a6050]"}`}>
        {blurb}
      </p>

      {status === "success" ? (
        <div
          className={`rounded-xl px-5 py-4 text-sm ${
            dark ? "bg-[#1e1208] text-[#c9b8a8]" : "bg-[#faf7f0] text-[#8a6050] border border-[#e8d5b5]"
          }`}
        >
          <span className={`font-serif text-base ${dark ? "text-[#f0e8d8]" : "text-[#2a1408]"}`}>
            You&apos;re on the list.
          </span>{" "}
          Next issue goes out in a couple of weeks.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-xl">
          <label htmlFor={`newsletter-email-${source}`} className="sr-only">
            Email address
          </label>
          <input
            id={`newsletter-email-${source}`}
            required
            type="email"
            autoComplete="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`flex-1 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7ab4d4] ${
              dark
                ? "bg-[#1e1208] border border-[#3d2414] text-[#f0e8d8] placeholder:text-[#8a6050]"
                : "bg-[#faf7f0] border border-[#e8d5b5] text-[#2a1408] placeholder:text-[#b0927a]"
            }`}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="bg-[#7ab4d4] text-[#1e1208] text-sm px-7 py-3 font-semibold hover:bg-[#8fc4e4] transition-colors rounded-full disabled:opacity-60 whitespace-nowrap"
          >
            {status === "loading" ? "Signing up..." : "Subscribe"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-red-400 text-sm mt-3">
          {message}. You can also email me at pranavyk@gmail.com.
        </p>
      )}

      {status !== "success" && (
        <p className={`text-xs mt-4 ${dark ? "text-[#8a6050]" : "text-[#b0927a]"}`}>
          No spam, unsubscribe in one click. I never share student details.
        </p>
      )}
    </div>
  );
}
