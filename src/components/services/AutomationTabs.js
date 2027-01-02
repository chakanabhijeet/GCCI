"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Globe,
  Cpu,
  Bot,
  Eye,
  Cog,
  Factory,
  Wrench,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const TABS = [
  {
    id: "liaison",
    num: "01",
    icon: Globe,
    label: "Liaison - Global Expertise",
    description:
      "Connecting Indian industries with global OEMs and world-class technology partners.",
    subServices: [
      "International Technology Partnership Facilitation",
      "Liaison with Global Equipment Manufacturers",
      "Expert Exchange & Knowledge Transfer Programs",
      "Global Vendor Identification & Technical Evaluation",
      "Joint Technology Development Support",
      "Import Assistance for Specialized Industrial Machinery",
    ],
  },
  {
    id: "tech-support",
    num: "02",
    icon: Cpu,
    label: "Technology Support",
    description:
      "Advanced technical solutions to upgrade plant performance and adopt modern manufacturing technology.",
    subServices: [
      "Technology Upgradation Consulting",
      "Custom Machine Design Support",
      "Smart Manufacturing Integration (IoT / IIoT / MES / OEE)",
      "Process Engineering & Digital Transformation",
      "Feasibility Studies & ROI Analysis",
      "Machine Health Diagnostics & Performance Monitoring",
    ],
  },
  {
    id: "automation",
    num: "03",
    icon: Bot,
    label: "Industry Automation",
    description:
      "Automation solutions for quality, productivity, safety, and operational reliability.",
    subServices: [
      "PLC/SCADA Automation",
      "Robotics Integration",
      "End-of-Line Automation Solutions",
      "AI-Based Automated Quality Control",
      "Metrology Automation",
      "Automated Conveyor Systems",
    ],
  },
  {
    id: "vision",
    num: "04",
    icon: Eye,
    label: "Vision Inspection Systems",
    description:
      "AI-driven inspection systems for zero-defect manufacturing.",
    subServices: [
      "Inline Vision Inspection",
      "Surface Defect Detection",
      "Dimensional Accuracy Verification",
      "High-Speed Camera Inspection",
      "Barcode & OCR Verification",
      "AI/ML Defect Classification",
    ],
  },
  {
    id: "spm",
    num: "05",
    icon: Cog,
    label: "Special Purpose Machines (SPM)",
    description:
      "Custom-built automation machines designed for unique plant requirements.",
    subServices: [
      "Tailor-Made SPM Design",
      "Automated Assembly & Testing",
      "Servo-Controlled Systems",
      "Auto-Gauging / Auto-Feeding",
      "Machine Retrofit & Upgrade",
      "Mechanical + Electrical Integration",
    ],
  },
  {
    id: "steel-mill",
    num: "06",
    icon: Factory,
    label: "Steel Tube & Strip Mill Equipment Support",
    description:
      "Comprehensive solutions for tube mill and strip processing lines.",
    subServices: [
      "Equipment Selection Support",
      "Tube Mill Line Assistance",
      "Coil Handling & Slitting Lines",
      "NDT System Integration",
      "Online Thickness Monitoring",
      "Process Optimization",
    ],
  },
  {
    id: "processing",
    num: "07",
    icon: Wrench,
    label: "Processing Machines - Manufacturing Support",
    description:
      "End-to-end support for developing and optimizing processing machines.",
    subServices: [
      "Vendor Coordination",
      "Processing Line Design",
      "Tooling & Fixture Development",
      "Automation Upgrades",
      "OEE Improvement",
      "AMC & Obsolescence Management",
    ],
  },
];

export default function AutomationTabs() {
  const [active, setActive] = useState("liaison");
  const current = TABS.find((t) => t.id === active) || TABS[0];
  const ActiveIcon = current.icon;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* 7 Tab Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
        {TABS.map((tab) => {
          const isActive = tab.id === active;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`group relative overflow-hidden rounded-[22px] p-5 text-left transition-all duration-300 border ${
                isActive
                  ? "bg-gradient-to-br from-[#4712E3] to-[#6B2CF5] text-white border-[#4712E3] shadow-xl shadow-[#4712E3]/25 -translate-y-1"
                  : "bg-white text-slate-900 border-slate-200/80 shadow-sm hover:-translate-y-0.5 hover:border-[#4712E3]/40 hover:shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`inline-flex size-10 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-[#4712E3]/10 text-[#4712E3] group-hover:bg-[#4712E3] group-hover:text-white"
                  }`}
                >
                  <Icon className="size-5" />
                </span>
                <span
                  className={`text-xs font-bold tracking-widest ${
                    isActive ? "text-white/75" : "text-slate-400"
                  }`}
                >
                  {tab.num}
                </span>
              </div>
              <p className="text-sm font-bold leading-snug">{tab.label}</p>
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
                Capability {current.num}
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
