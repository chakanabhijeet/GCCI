"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  Server,
  Wifi,
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const TABS = [
  {
    id: "maintenance",
    num: "01",
    icon: Wrench,
    label: "Maintenance Software Solutions",
    description:
      "Digitizing maintenance operations to improve equipment reliability, uptime, and cost control.",
    subServices: [
      "Computerized Maintenance Management System (CMMS)",
      "Preventive Maintenance Scheduling",
      "Breakdown & Root Cause Analysis Tracking",
      "Spare Parts Inventory Management",
      "Digital Work Orders & Mobile Maintenance Apps",
      "Maintenance Performance Dashboards (MTTR, MTBF, %PM)",
      "AMC & Warranty Tracking System",
      "Integration with ERP, SCADA, PLC",
    ],
  },
  {
    id: "it-support",
    num: "02",
    icon: Server,
    label: "IT Support Services",
    description:
      "Complete IT enablement for manufacturing and operational excellence.",
    subServices: [
      "IT Infrastructure Setup & Maintenance",
      "Server & Network Management",
      "Data Backup, Recovery & Security Solutions",
      "User Access, Email & ERP Support",
      "Industrial Systems IT Integration",
      "On-Site & Remote IT Helpdesk",
      "Cybersecurity Compliance Support",
      "Hardware/Software Installation & AMC",
    ],
  },
  {
    id: "iot",
    num: "03",
    icon: Wifi,
    label: "IoT (Internet of Things) Solutions",
    description:
      "Smart connectivity for machines, data visibility, and real-time performance monitoring.",
    subServices: [
      "IoT Device Integration with Plant Equipment",
      "Cloud-Based Data Logging",
      "OEE Real-Time Monitoring Systems",
      "Machine Condition Monitoring",
      "Predictive Maintenance Using IoT Sensors",
      "Utility Monitoring Systems",
      "Custom IoT Dashboards",
      "Edge Device Integration with TPM Software",
    ],
  },
  {
    id: "ai-ml",
    num: "04",
    icon: BrainCircuit,
    label: "AI & Machine Learning Solutions",
    description:
      "AI-driven analytics to improve efficiency, quality, and decision-making.",
    subServices: [
      "AI-Powered Predictive Maintenance Models",
      "AI-Based Quality Defect Detection",
      "Real-Time Anomaly Detection",
      "Production Forecasting Algorithms",
      "Advanced TPM / TQM / Lean Analytics",
      "Energy Optimization using AI",
      "AI Chatbot for TPM Support",
      "AI-Enabled OEE & Loss Analysis",
    ],
  },
  {
    id: "digital-tx",
    num: "05",
    icon: Sparkles,
    label: "Digital Transformation for Operational Excellence",
    description:
      "End-to-end digitalization aligned with TPM, Lean, TQM, and Business Excellence.",
    subServices: [
      "Paperless Manufacturing",
      "Digital SOPs & Audit Systems",
      "Digital Skill Matrix Tracking",
      "Workflow Automation",
      "Mobile Apps for Kaizen & 5S",
      "Role-Based Dashboards",
      "MES / ERP / SCADA Integration",
    ],
  },
];

export default function MaintenanceIotTabs() {
  const [active, setActive] = useState("maintenance");
  const current = TABS.find((t) => t.id === active) || TABS[0];
  const ActiveIcon = current.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* 5 Tab Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`group relative overflow-hidden rounded-[22px] p-4 sm:p-5 text-left transition-all duration-300 border ${
                isActive
                  ? "bg-gradient-to-br from-[#4712E3] to-[#6B2CF5] text-white border-[#4712E3] shadow-xl shadow-[#4712E3]/25 -translate-y-1"
                  : "bg-white text-slate-900 border-slate-200/80 shadow-sm hover:-translate-y-0.5 hover:border-[#4712E3]/40 hover:shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`inline-flex size-9 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#4712E3]/10 text-[#4712E3] group-hover:bg-[#4712E3] group-hover:text-white"
                  }`}
                >
                  <Icon className="size-4" />
                </span>
                <span
                  className={`text-xs font-bold tracking-widest ${
                    isActive ? "text-white/75" : "text-slate-400"
                  }`}
                >
                  {tab.num}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold leading-snug">
                {tab.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Active Tab Content Card */}
      <div
        key={current.id}
        className="fade-up mt-8 relative overflow-hidden rounded-[28px] bg-white p-7 sm:p-11 shadow-xl shadow-slate-200/60 border border-slate-200/80"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[#4712E3]/8 blur-3xl"
        />

        <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4712E3] to-[#6B2CF5] text-white shadow-md shadow-[#4712E3]/25">
              <ActiveIcon className="size-6" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                Solution {current.num}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {current.label}
              </h2>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#4712E3] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#4712E3]/20 transition hover:bg-[#3a0ec0] hover:scale-[1.02]"
          >
            <span>Enquire Now</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <p className="relative mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
          {current.description}
        </p>

        <p className="relative mt-8 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
          Sub-Services Included
        </p>

        <div className="relative grid gap-3 sm:grid-cols-2">
          {current.subServices.map((item) => (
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
