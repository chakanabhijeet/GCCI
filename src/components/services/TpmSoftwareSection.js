"use client";

import Link from "next/link";
import { Gauge, CheckCircle2, ArrowUpRight } from "lucide-react";

const SUB_SERVICES = [
  "Autonomous Maintenance Module (AM Steps, Checklists, Tags)",
  "Planned Maintenance Module (Schedules, Life Analysis, PM KPIs)",
  "Quality Maintenance Module (Defect Mapping, 4M, QC Tools)",
  "Kobetsu Kaizen Module (Kaizen, Cost Saving Projects)",
  "Focused Improvement Module (Chronic Loss Analysis, OEE)",
  "Training & Development Module (Skill Matrix, JH/JI Cards)",
  "Safety / Environment Module",
  "Digital Dashboards for TPC, TPI, TPA Reviews",
  "Mobile App for TPM Activities (Photos, Reports, Audits)",
  "Cloud-Based & Secure Subscription Platform",
];

export default function TpmSoftwareSection() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="fade-up relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-11 shadow-xl shadow-slate-200/60 border border-slate-200/80">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[#4712E3]/8 blur-3xl"
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4712E3] to-[#6B2CF5] text-white shadow-md shadow-[#4712E3]/25">
              <Gauge className="size-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                Cloud Digital Platform
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                TPM Software &ndash; Subscription Based
              </h2>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#4712E3] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#4712E3]/20 transition hover:bg-[#3a0ec0] hover:scale-[1.02]"
          >
            <span>Request Demo</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <p className="relative mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
          Comprehensive digital platform supporting all TPM pillars, available
          on annual/monthly subscription.
        </p>

        <p className="relative mt-8 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
          Sub-Services Included
        </p>

        <div className="relative grid gap-3 sm:grid-cols-2">
          {SUB_SERVICES.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-[#F8F9FC] p-4 transition-all hover:border-[#4712E3]/35 hover:bg-white hover:shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#4712E3]" />
              <span className="text-sm sm:text-base font-medium text-slate-800">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
