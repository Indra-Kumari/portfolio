"use client";

import { motion } from "framer-motion";
import { useState } from "react";

type Status = { type: "idle" | "sending" | "ok" | "error"; message?: string };

export default function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      form.reset();
      setStatus({ type: "ok", message: "Thanks! Your message has been sent." });
    } catch (error) {
      const message = error instanceof Error && error.message ? error.message : "Something went wrong. Please try again.";
      setStatus({ type: "error", message });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
      <label className="block">
        <span className="mb-1 block text-sm">Name</span>
        <input name="name" required maxLength={100} autoComplete="name" className="field" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Email</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" className="field" />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm">Message</span>
        <textarea name="message" required maxLength={5000} rows={5} className="field" />
      </label>
      {/* Honeypot: hidden from people, often filled in by bots. */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <motion.button type="submit" disabled={status.type === "sending"} className="btn btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
        {status.type === "sending" ? "Sending…" : "Send message"}
      </motion.button>
      <p role="status" className={status.type === "error" ? "text-red-400" : "text-green-400"}>{status.message}</p>
    </form>
  );
}
