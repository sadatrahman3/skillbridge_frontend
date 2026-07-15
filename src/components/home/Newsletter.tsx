"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section className="section-padding bg-primary">
      <div className="container-main">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white/10 p-8 text-center backdrop-blur md:p-12">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to grow your business?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Join thousands of professionals who use SkillBridge to showcase their services and find new clients.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-xl border-0 px-5 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <Send className="h-4 w-4" />
              Subscribe
            </button>
          </form>

          {status === "success" && (
            <p className="mt-4 text-sm font-medium text-white">
              Thank you for subscribing!
            </p>
          )}

          <Link
            href="/items/add"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-primary transition-colors hover:bg-slate-100"
          >
            List Your Service Today
          </Link>
        </div>
      </div>
    </section>
  );
}
