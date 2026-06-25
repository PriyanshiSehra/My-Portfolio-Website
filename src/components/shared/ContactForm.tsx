"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const onSubmit = async (data: FormData) => {
    setStatus("sending");
    // EmailJS integration placeholder — you'll add your service ID, template ID, and public key
    try {
      await new Promise((r) => setTimeout(r, 1500));
      setStatus("sent");
      reset();
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  const inputClass =
    "w-full bg-surface border border-white/10 rounded-lg px-4 py-3 text-text placeholder:text-text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/25 transition-all duration-200 font-body text-sm";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-lg">
      <div>
        <input
          {...register("name", { required: "Name is required" })}
          placeholder="Your name"
          className={inputClass}
        />
        {errors.name && (
          <p className="text-personal text-xs mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email",
            },
          })}
          placeholder="Your email"
          className={inputClass}
        />
        {errors.email && (
          <p className="text-personal text-xs mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("subject", { required: "Subject is required" })}
          placeholder="Subject"
          className={inputClass}
        />
        {errors.subject && (
          <p className="text-personal text-xs mt-1">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <textarea
          {...register("message", { required: "Message is required" })}
          placeholder="Your message..."
          rows={5}
          className={inputClass + " resize-none"}
        />
        {errors.message && (
          <p className="text-personal text-xs mt-1">{errors.message.message}</p>
        )}
      </div>

      <MagneticButton
        className="w-full py-3 bg-accent text-bg font-display font-semibold rounded-lg hover:opacity-90 transition-opacity"
      >
        {status === "sending"
          ? "Sending..."
          : status === "sent"
            ? "Sent!"
            : status === "error"
              ? "Error — retry?"
              : "Send Message"}
      </MagneticButton>
    </form>
  );
}
