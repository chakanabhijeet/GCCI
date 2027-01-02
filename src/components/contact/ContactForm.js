"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    try {
      const res = await fetch(
        "https://formsubmit.co/gcci.training.enquiries@gmail.com",
        {
          method: "POST",
          body: new FormData(form),
        }
      );
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputCls =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8F9FC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#4712E3] focus:bg-white focus:ring-2 focus:ring-[#4712E3]/15";
  const labelCls =
    "block text-[11px] font-bold uppercase tracking-widest text-slate-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_subject" value="New Contact Enquiry - GCCI" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Company Name</label>
          <input
            type="text"
            name="company_name"
            placeholder="Company Name"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Name</label>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="jane@example.com"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Phone Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="+91 98765 43210"
            required
            className={inputCls}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Country</label>
          <input
            type="text"
            name="country"
            placeholder="India"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Address</label>
          <input
            type="text"
            name="address"
            placeholder="Full Address"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Message</label>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your project..."
          required
          className={inputCls}
        />
      </div>

      {status === "success" && (
        <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
          <span>Thank you! Your message has been sent.</span>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-center gap-2.5 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-800">
          <AlertCircle className="size-4 shrink-0 text-rose-600" />
          <span>Something went wrong. Please try again.</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4712E3] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4712E3]/25 transition-all hover:bg-[#3a0ec0] hover:scale-[1.02] disabled:opacity-60"
      >
        <span>{status === "submitting" ? "Sending..." : "Send Message"}</span>
        <Send className="size-4" />
      </button>
    </form>
  );
}
