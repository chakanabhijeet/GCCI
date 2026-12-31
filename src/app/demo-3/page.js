"use client";

import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Globe,
  Layers,
  Mail,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { images, stats, experts, news } from "@/data/home";
import { partners } from "@/data/partners";
import { values } from "@/data/values";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Activity", href: "/activity" },
  { label: "News", href: "/news" },
  { label: "Training", href: "/training" },
];

const SERVICE_PILLARS = [
  {
    id: "advocacy",
    badge: "01 / Assessment",
    title: "Advocacy & Capability Development",
    summary:
      "Comprehensive TPM Health Check-ups and hands-on shop-floor coaching to empower operators and maintenance engineers.",
    highlights: [
      "61+ Plant Assessments & 122+ Activity Reports",
      "7+ Certified Health Check-up Assessors",
      "Autonomous & Planned Maintenance standardization",
    ],
    href: "/services/advocacy-assessment",
  },
  {
    id: "automation",
    badge: "02 / Automation",
    title: "Global Expertise & Industry Automation",
    summary:
      "Turnkey Special Purpose Machines (SPMs) and AI-driven vision inspection systems engineered for zero-defect manufacturing.",
    highlights: [
      "100% Surface Defect Detection via AI Vision",
      "Custom SPMs for assembly & machining lines",
      "Global OEM & robotics technology integration",
    ],
    href: "/services/industry-automation",
  },
  {
    id: "iot",
    badge: "03 / Industry 4.0",
    title: "Maintenance Software, IT, IoT & AI",
    summary:
      "Real-time IoT sensor integration and predictive ML models that eliminate unplanned downtime before failures occur.",
    highlights: [
      "Predictive maintenance & condition monitoring",
      "Live OEE & asset health analytics",
      "Seamless ERP / MES / CMMS connectivity",
    ],
    href: "/services/maintenance-it-iot-ai",
  },
  {
    id: "tpm-cloud",
    badge: "04 / SaaS Platform",
    title: "TPM Software (Subscription)",
    summary:
      "Next-generation cloud-based TPM Digital Platform covering all 8 pillars with mobile connectivity and executive dashboards.",
    highlights: [
      "All 8 TPM Pillars digitized in one workspace",
      "Real-time multi-plant executive dashboards",
      "Mobile app for instant shop-floor tagging",
    ],
    href: "/services/tpm-software",
  },
];

// Reusable Neumorphic Surface Classes
const neuCard =
  "bg-[#E6ECF5] shadow-[9px_9px_18px_#C3CDD9,-9px_-9px_18px_#FFFFFF] border border-white/60";
const neuCardSm =
  "bg-[#E6ECF5] shadow-[5px_5px_10px_#C3CDD9,-5px_-5px_10px_#FFFFFF] border border-white/60";
const neuInset =
  "bg-[#E6ECF5] shadow-[inset_5px_5px_10px_#C3CDD9,inset_-5px_-5px_10px_#FFFFFF] border border-white/40";

export default function Demo3Page() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState("advocacy");
  const [showAllPartners, setShowAllPartners] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentService =
    SERVICE_PILLARS.find((s) => s.id === activeService) || SERVICE_PILLARS[0];

  return (
    <div className="min-h-screen bg-[#E6ECF5] text-slate-800 selection:bg-indigo-600 selection:text-white scroll-smooth">
      {/* ================= TOP SCROLL PROGRESS BAR ================= */}
      <div
        className="fixed top-0 left-0 z-[60] h-[4px] bg-gradient-to-r from-indigo-500 via-cyan-400 to-teal-400 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ================= NEUMORPHIC NAVBAR (HEADING: DEMO 3) ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#E6ECF5]/90 backdrop-blur-xl shadow-[0_6px_20px_rgba(195,205,217,0.65)] py-3"
            : "bg-[#E6ECF5]/70 backdrop-blur-md py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className={`rounded-2xl px-3 py-1.5 ${neuCardSm}`}>
              <img
                src="/images/logo/new_logo_gcci-removebg-preview.png"
                alt="GCCI Logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <span className="text-base font-bold tracking-wider uppercase text-indigo-950">
              Demo 3
            </span>
          </a>

          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full px-3 py-1.5 ${neuInset}`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#E6ECF5] hover:text-indigo-600 hover:shadow-[3px_3px_6px_#C3CDD9,-3px_-3px_6px_#FFFFFF] transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 py-2.5 text-xs font-semibold text-white shadow-[4px_4px_10px_#b8c4d4,-4px_-4px_10px_#ffffff] hover:brightness-110 transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden rounded-2xl p-2.5 text-slate-700 ${neuCardSm}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className={`lg:hidden mx-4 mt-3 rounded-3xl p-4 ${neuCard}`}>
            <div className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-white/50"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/contact"
                className="mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO: SOFT NEUMORPHIC SPLIT-SCREEN ================= */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div
                className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-bold tracking-wider uppercase text-indigo-700 mb-6 ${neuCardSm}`}
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-600" />
                <span>GCCI International LLP</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
                Inspiring{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Global Excellence
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm sm:text-base text-slate-600 leading-relaxed">
                Transforming organizations through knowledge, innovation and
                collaboration—delivering Total Productive Maintenance (TPM),
                industrial automation, IoT, AI and specialized training.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-7 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[6px_6px_14px_#b8c4d4,-6px_-6px_14px_#ffffff] hover:brightness-110 transition-all"
                >
                  <span>Explore Solutions</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="/contact"
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs sm:text-sm font-semibold text-slate-800 hover:text-indigo-600 transition-all ${neuCardSm}`}
                >
                  <span>Schedule Assessment</span>
                </a>
              </div>
            </div>

            {/* Right Neumorphic Framed HD Hero Visual + Live Stats */}
            <div className="lg:col-span-6">
              <div className={`rounded-3xl p-4 ${neuCard}`}>
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={images.hero}
                    alt="GCCI Industrial Excellence"
                    className="aspect-[16/10] w-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {stats.map((s, idx) => {
                    const val = s.since ? currentYear - s.since : s.value;
                    return (
                      <div
                        key={idx}
                        className={`rounded-2xl p-3 text-center ${neuInset}`}
                      >
                        <div className="text-xl sm:text-2xl font-extrabold text-indigo-600">
                          {val}
                          {s.suffix}
                        </div>
                        <div className="mt-0.5 text-[10px] font-medium text-slate-600 leading-tight">
                          {s.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE NEUMORPHIC BENTO SERVICES ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600">
                Core Capabilities
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                End-to-End Industrial Transformation
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              Select a pillar below to explore how GCCI International bridges
              shop-floor reliability with Industry 4.0 intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left 4 Tactile Pillar Buttons */}
            <div className="lg:col-span-5 space-y-4">
              {SERVICE_PILLARS.map((s) => {
                const isActive = s.id === activeService;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveService(s.id)}
                    className={`w-full text-left rounded-2xl p-5 transition-all duration-200 ${
                      isActive
                        ? `${neuInset} ring-2 ring-indigo-500/40`
                        : `${neuCardSm} hover:-translate-y-0.5`
                    }`}
                  >
                    <div
                      className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${
                        isActive ? "text-indigo-600" : "text-cyan-600"
                      }`}
                    >
                      {s.badge}
                    </div>
                    <div className="text-sm sm:text-base font-bold text-slate-900">
                      {s.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Extruded Detail Panel */}
            <div
              className={`lg:col-span-7 rounded-3xl p-8 sm:p-10 flex flex-col justify-between ${neuCard}`}
            >
              <div>
                <div
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold text-indigo-700 mb-5 ${neuInset}`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>{currentService.badge}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {currentService.title}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {currentService.summary}
                </p>

                <div className="mt-8 space-y-3">
                  {currentService.highlights.map((h, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 ${neuInset}`}
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold text-slate-800">
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-300/60 flex items-center justify-between">
                <a
                  href={currentService.href}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-700"
                >
                  <span>Learn more about this service</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HD VISUAL SHOWCASE + WHY GCCI ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className={`rounded-3xl p-8 sm:p-12 ${neuCard}`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600">
                  Why Choose GCCI
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  Built on Shop-Floor Reality, Powered by AI
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Since 2017, GCCI International has helped manufacturing leaders
                  eliminate chronic breakdowns, empower frontline teams, and
                  deploy custom automation &amp; vision inspection systems.
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className={`rounded-2xl p-4 ${neuInset}`}>
                    <Zap className="h-5 w-5 text-indigo-600 mb-2" />
                    <div className="text-sm font-bold text-slate-900">
                      100% Defect Detection
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      AI-driven vision inspection
                    </div>
                  </div>
                  <div className={`rounded-2xl p-4 ${neuInset}`}>
                    <ShieldCheck className="h-5 w-5 text-emerald-600 mb-2" />
                    <div className="text-sm font-bold text-slate-900">
                      8-Pillar TPM
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">
                      Cloud-based digital platform
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className={`rounded-2xl p-2 ${neuCardSm}`}>
                  <img
                    src={images.about}
                    alt="GCCI Consulting"
                    className="aspect-[4/3] w-full rounded-xl object-cover object-top"
                  />
                </div>
                <div className={`rounded-2xl p-2 ${neuCardSm}`}>
                  <img
                    src={images.about1}
                    alt="GCCI Engineering"
                    className="aspect-[4/3] w-full rounded-xl object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES NEUMORPHIC GRID ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600">
              Our Core Values
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Principles That Guide Every Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className={`group rounded-3xl p-7 hover:-translate-y-1 transition-all duration-300 ${neuCard}`}
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl text-indigo-600 mb-5 group-hover:scale-110 transition-transform ${neuInset}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {v.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {v.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ALL 42 BUSINESS PARTNERS ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600">
                Trusted Worldwide
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Our Business Partners ({partners.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowAllPartners(!showAllPartners)}
              className={`self-start sm:self-auto rounded-full px-6 py-2.5 text-xs font-bold text-slate-800 hover:text-indigo-600 transition-colors ${neuCardSm}`}
            >
              {showAllPartners ? "Show Marquee View" : "View All 42 in Grid"}
            </button>
          </div>

          {showAllPartners ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-5">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className={`flex h-22 items-center justify-center rounded-2xl p-3.5 hover:-translate-y-1 transition-all ${neuCardSm}`}
                >
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-12 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className={`rounded-3xl p-5 space-y-4 overflow-hidden ${neuInset}`}>
              <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="flex shrink-0 gap-5 py-2 animate-[d3-left_38s_linear_infinite] hover:[animation-play-state:paused]">
                  {[...partners.slice(0, 21), ...partners.slice(0, 21)].map((p, i) => (
                    <div
                      key={`d3-1-${p.id}-${i}`}
                      className={`flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl p-3 transition-transform hover:scale-105 ${neuCardSm}`}
                    >
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="max-h-12 max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="flex shrink-0 gap-5 py-2 animate-[d3-right_40s_linear_infinite] hover:[animation-play-state:paused]">
                  {[...partners.slice(21), ...partners.slice(21)].map((p, i) => (
                    <div
                      key={`d3-2-${p.id}-${i}`}
                      className={`flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl p-3 transition-transform hover:scale-105 ${neuCardSm}`}
                    >
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="max-h-12 max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <style jsx>{`
                @keyframes d3-left {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(-50%); }
                }
                @keyframes d3-right {
                  0% { transform: translateX(-50%); }
                  100% { transform: translateX(0); }
                }
              `}</style>
            </div>
          )}
        </div>
      </section>

      {/* ================= GLOBAL NETWORK (SOFT INDIGO-BLUE OVERLAY) ================= */}
      <section className="relative overflow-hidden py-24 text-white">
        <img
          src={images.earth}
          alt="Global Network"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-blue-900/75 to-cyan-900/75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold tracking-[0.22em] uppercase text-cyan-300">
            Global Network
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight mb-12">
            Building Alliances Beyond Borders
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {experts.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 p-6 flex flex-col items-center text-center hover:bg-white/20 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400/20 border border-cyan-300/40 text-cyan-200 mb-4">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">{exp.name}</h3>
                <p className="mt-1 text-xs text-white/80">{exp.role}</p>
                <span className="mt-3 text-[11px] font-semibold tracking-wider uppercase text-cyan-300">
                  {exp.place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LATEST NEWS & UPDATES ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-indigo-600">
                Latest Updates
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                News &amp; Milestones
              </h2>
            </div>
            <a
              href="/news"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
            >
              <span>View all news</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {news.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1 transition-all ${neuCard}`}
              >
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 mb-3">
                    {item.date}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <a
                  href="/news"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                >
                  <span>Read more</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SOFT NEUMORPHIC FOOTER ================= */}
      <footer className="bg-[#DCE4F0] text-slate-800 pt-16 pb-10 border-t border-white/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-300/70">
            <div className="md:col-span-5">
              <div className={`inline-block rounded-2xl px-3.5 py-2 mb-4 ${neuCardSm}`}>
                <img
                  src="/images/logo/new_logo_gcci-removebg-preview.png"
                  alt="GCCI Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="max-w-sm text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                Transforming organizations through knowledge, innovation and
                collaboration. TPM, industrial automation, IoT, AI and training.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-6 py-2.5 text-xs font-semibold text-white shadow-[4px_4px_10px_#b8c4d4,-4px_-4px_10px_#ffffff] hover:brightness-110 transition-all"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Get In Touch</span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-[11px] font-bold tracking-widest uppercase text-indigo-600 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-xs font-medium text-slate-600">
                {NAV_ITEMS.map((n) => (
                  <li key={n.label}>
                    <a href={n.href} className="hover:text-indigo-600 transition-colors">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-[11px] font-bold tracking-widest uppercase text-indigo-600 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-xs font-medium text-slate-600">
                {SERVICE_PILLARS.map((s) => (
                  <li key={s.id}>
                    <a href={s.href} className="hover:text-indigo-600 transition-colors">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
            <span>© {currentYear} GCCI International LLP. All rights reserved.</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-semibold text-indigo-600 hover:text-indigo-700 transition-all ${neuCardSm}`}
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
