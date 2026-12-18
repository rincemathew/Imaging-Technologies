"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

type FormData = {
  name: string;
  hospital: string;
  phone: string;
  email: string;
  message: string;
};

type Status = {
  type: "" | "success" | "error";
  text: string;
};

const initial: FormData = {
  name: "",
  hospital: "",
  phone: "",
  email: "",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initial);
  const [status, setStatus] = useState<Status>({ type: "", text: "" });
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus({
        type: "success",
        text: "Thank you! We'll contact you shortly.",
      });
      setForm(initial);
    } catch {
      setStatus({
        type: "error",
        text: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "border border-gray-300 rounded-xl p-4 focus:outline-none focus:border-[var(--main-color)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          className={inputClass}
        />
        <input
          type="text"
          name="hospital"
          placeholder="Hospital / Clinic"
          value={form.hospital}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
          className={inputClass}
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </div>

      <textarea
        rows={5}
        name="message"
        placeholder="How can we help you?"
        value={form.message}
        onChange={handleChange}
        required
        className={`w-full ${inputClass}`}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[var(--main-color)] text-white py-4 rounded-xl font-bold hover:opacity-90 transition disabled:opacity-60"
      >
        {loading ? "Sending..." : "Submit Request"}
      </button>

      {status.text && (
        <p
          role="status"
          className={
            status.type === "success" ? "text-green-600" : "text-red-600"
          }
        >
          {status.text}
        </p>
      )}
    </form>
  );
}