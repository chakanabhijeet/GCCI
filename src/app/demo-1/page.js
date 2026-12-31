"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  MapPin,
  Mail,
  Plus,
  Minus,
  Menu,
  X,
  Globe,
  ArrowUp,
} from "lucide-react";
import { images, stats, experts, news } from "@/data/home";
import { partners } from "@/data/partners";
import { values } from "@/data/values";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", hasDropdown: true, href: "/about" },
  { label: "Services", hasDropdown: true, active: true, href: "/services" },
  { label: "Activity", href: "/activity" },
  { label: "News", href: "/news" },
  { label: "Training", href: "/training" },
  { label: "Contact Us", href: "/contact" },
];

const GCCI_PILLARS = [
  {
    id: "advocacy",
    label: "Advocacy & Capability Development",
    eyebrow: "ADVOCACY & CAPABILITY DEVELOPMENT",
    bullets: [
      "Comprehensive TPM Health Check-ups and maturity assessments across plant operations.",
      "Hands-on capability building to empower frontline operators and maintenance teams.",
    ],
  },
  {
    id: "automation",
    label: "Global Expertise & Industry Automation",
    eyebrow: "GLOBAL EXPERTISE & INDUSTRY AUTOMATION",
    bullets: [
      "Custom Special Purpose Machines (SPMs) and smart manufacturing integration.",
      "AI-driven vision inspection systems for 100% surface defect detection.",
    ],
  },
  {
    id: "iot",
    label: "Maintenance Software, IT, IoT & AI",
    eyebrow: "MAINTENANCE SOFTWARE, IT, IOT & AI",
    bullets: [
      "IoT-based sensor integration for critical machines with predictive AI/ML models.",
      "Real-time OEE monitoring to prevent breakdowns and optimize equipment reliability.",
    ],
  },
  {
    id: "tpm-software",
    label: "TPM Software (Subscription)",
    eyebrow: "TPM SOFTWARE (SUBSCRIPTION)",
    bullets: [
      "Next-generation cloud-based TPM Digital Platform covering all eight TPM pillars.",
      "Real-time executive dashboards, mobile app connectivity, and automated analytics.",
    ],
  },
];

const FAQS = [
  {
    q: "What does GCCI International specialize in?",
    a: "GCCI International transforms organizations through knowledge, innovation, and collaboration—delivering TPM consulting, industrial automation, IoT/AI predictive maintenance, and specialized training.",
  },
  {
    q: "How does the Cloud-Based TPM Software work?",
    a: "Our subscription-based TPM Digital Platform covers all eight TPM pillars with real-time dashboards, mobile app connectivity, and cloud analytics for multi-plant visibility.",
  },
  {
    q: "What industries benefit from GCCI's Vision Inspection & SPMs?",
    a: "Steel tube and strip processing lines, automotive, manufacturing, and assembly plants use our custom SPMs and AI-driven vision systems for 100% surface defect detection.",
  },
  {
    q: "How can we schedule a TPM Health Check-up Assessment?",
    a: "Reach out via our Contact page to connect with our 7+ certified Health Check-up Assessors who have completed 61+ assessments and 122+ activity reports.",
  },
];

export default function Demo1Page() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("advocacy");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentTab =
    GCCI_PILLARS.find((t) => t.id === activeTab) || GCCI_PILLARS[0];
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#5B14F4] selection:text-white scroll-smooth">
      {/* ================= TOP SCROLL PROGRESS BAR ================= */}
      <div
        className="fixed top-0 left-0 z-[60] h-[4px] bg-gradient-to-r from-[#5B14F4]/65 via-violet-400/65 to-sky-400/65 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      {/* ================= FLOATING GLASSMORPHIC NAVBAR (HEADING: DEMO 1) ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Heading: Demo 1 + Crisp Wide GCCI Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="rounded-lg bg-white px-2.5 py-1 shadow-md ring-1 ring-black/10">
              <img
                src="/images/logo/new_logo_gcci-removebg-preview.png"
                alt="GCCI Logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <span
              className={`text-sm font-bold tracking-wider uppercase whitespace-nowrap ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              Demo - Kaizen Institute
            </span>
          </a>

          {/* Center Glassmorphic Pill Nav */}
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full px-3 py-1.5 backdrop-blur-md border transition-all ${
              scrolled
                ? "bg-slate-900/5 border-slate-200/80 text-slate-700"
                : "bg-white/15 border-white/20 text-white"
            }`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href || "#"}
                className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  item.active
                    ? scrolled
                      ? "text-[#5B14F4] bg-[#5B14F4]/10"
                      : "text-sky-300 bg-white/10"
                    : scrolled
                    ? "hover:bg-slate-900/5 hover:text-slate-950"
                    : "hover:bg-white/15 text-white/90 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="h-3 w-3 opacity-70" />
                )}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href="#alliances"
              aria-label="Global alliances"
              className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md border transition-colors ${
                scrolled
                  ? "bg-slate-900/5 border-slate-200 text-slate-700 hover:bg-slate-900/10"
                  : "bg-white/15 border-white/20 text-white hover:bg-white/25"
              }`}
            >
              <MapPin className="h-4 w-4" />
            </a>
            <button
              type="button"
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium backdrop-blur-md border transition-colors ${
                scrolled
                  ? "bg-slate-900/5 border-slate-200 text-slate-700 hover:bg-slate-900/10"
                  : "bg-white/15 border-white/20 text-white hover:bg-white/25"
              }`}
            >
              <span>EN</span>
              <ChevronDown className="h-3 w-3 opacity-70" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden rounded-full p-2 backdrop-blur-md border ${
              scrolled
                ? "bg-slate-900/5 border-slate-200 text-slate-800"
                : "bg-white/15 border-white/20 text-white"
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mx-4 mt-2 rounded-2xl bg-white/95 backdrop-blur-xl p-4 shadow-xl border border-slate-200">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href || "#"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* ================= SECTION 1: HERO (CLEAR GCCI HERO IMAGE) ================= */}
      <section className="relative overflow-hidden text-white pt-40 pb-28 sm:pt-48 sm:pb-36 [clip-path:polygon(0_0,100%_0,100%_86%,86%_100%,0_100%)]">
        <img
          src={images.hero}
          alt="GCCI Industrial Excellence"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#6b1535]/75 via-[#3d1c59]/70 to-[#23254d]/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-white/90 mb-5">
            <span className="h-[1.5px] w-6 bg-white/80" />
            <span>GCCI International</span>
          </div>

          <h1 className="max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] drop-shadow-sm">
            Inspiring Global
            <br />
            Excellence
          </h1>

          <div className="mt-12 flex justify-end">
            <p className="max-w-md text-sm sm:text-base text-white/95 leading-relaxed drop-shadow-sm">
              Transforming organizations through knowledge, innovation and
              collaboration across TPM, industrial automation, IoT, AI and
              training.
            </p>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: WHY CHOOSE GCCI ================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
                <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
                <span>Why Choose GCCI</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-tight leading-[1.18] text-slate-900">
                Reactive maintenance is the{" "}
                <span className="font-semibold text-[#5B14F4]">
                  industry default.
                </span>{" "}
                We help you lead.
              </h2>
              <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                Since 2017, GCCI International has partnered with manufacturing
                leaders to embed{" "}
                <strong className="font-semibold text-slate-900">
                  Total Productive Maintenance (TPM), custom automation, and
                  IoT/AI intelligence
                </strong>{" "}
                into daily operations—turning reliability into a measurable
                competitive advantage.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-xl border border-slate-100">
                <img
                  src={images.about}
                  alt="GCCI Consulting & Engineering"
                  className="h-80 w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: GCCI STATS COUNTER ================= */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
                <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
                <span>Proven Track Record</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight leading-tight text-slate-900">
                Reliable operations.{" "}
                <span className="font-semibold text-[#5B14F4]">Measurable</span>{" "}
                impact.
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((s, idx) => {
                const val = s.since ? currentYear - s.since : s.value;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.05)] border border-slate-100"
                  >
                    <div className="text-3xl sm:text-4xl font-normal text-[#5B14F4] tracking-tight">
                      {val}
                      {s.suffix}
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-snug">
                      {s.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: INTERACTIVE SERVICES PILLARS ================= */}
      <section className="py-20 bg-slate-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>Our Core Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-10">
            Building a{" "}
            <span className="font-semibold text-[#5B14F4]">
              world-class industrial
            </span>{" "}
            system
          </h2>

          <div className="overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_rgba(15,23,42,0.08)] border border-slate-100 grid grid-cols-1 md:grid-cols-12">
            {/* Left Violet Sidebar */}
            <div className="md:col-span-4 bg-[#5B14F4] p-6 sm:p-8 flex flex-col justify-center gap-2">
              {GCCI_PILLARS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`group relative flex items-center text-left px-4 py-3 rounded-lg text-sm transition-all ${
                      isActive
                        ? "font-semibold text-white bg-white/10"
                        : "font-normal text-white/75 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span
                      className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full transition-all ${
                        isActive ? "bg-white" : "bg-transparent"
                      }`}
                    />
                    <span className="pl-2">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Content Panel */}
            <div className="md:col-span-8 p-8 sm:p-12 flex flex-col justify-center min-h-[280px]">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-5">
                <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
                <span>{currentTab.eyebrow}</span>
              </div>
              <ul className="space-y-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {currentTab.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-800" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: OUR CORE VALUES ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>Our Core Values</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-10">
            Principles that{" "}
            <span className="font-semibold text-[#5B14F4]">drive excellence</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white p-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:border-[#5B14F4]/30 transition-colors"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5B14F4]/10 text-[#5B14F4] mb-5">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2">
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

      {/* ================= SECTION 6: BUSINESS PARTNERS ================= */}
      <section className="py-20 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>Trusted Worldwide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-10">
            Our{" "}
            <span className="font-semibold text-[#5B14F4]">
              Business Partners
            </span>
          </h2>

          <div className="relative overflow-hidden rounded-2xl bg-slate-900/5 p-2">
            {/* Row 1: First 21 partners scrolling left */}
            <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex shrink-0 gap-4 py-2 animate-[marquee-left_40s_linear_infinite] hover:[animation-play-state:paused]">
                {[...partners.slice(0, 21), ...partners.slice(0, 21)].map((p, idx) => (
                  <div
                    key={`r1-${p.id}-${idx}`}
                    className="flex h-22 w-36 shrink-0 items-center justify-center rounded-xl bg-white p-3.5 shadow-sm border border-slate-100 transition-transform duration-300 hover:scale-105 hover:shadow-md hover:border-[#5B14F4]/30"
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

            {/* Row 2: Remaining 21 partners scrolling right */}
            <div className="mt-4 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex shrink-0 gap-4 py-2 animate-[marquee-right_42s_linear_infinite] hover:[animation-play-state:paused]">
                {[...partners.slice(21), ...partners.slice(21)].map((p, idx) => (
                  <div
                    key={`r2-${p.id}-${idx}`}
                    className="flex h-22 w-36 shrink-0 items-center justify-center rounded-xl bg-white p-3.5 shadow-sm border border-slate-100 transition-transform duration-300 hover:scale-105 hover:shadow-md hover:border-[#5B14F4]/30"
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
          </div>

          <style jsx>{`
            @keyframes marquee-left {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            @keyframes marquee-right {
              0% { transform: translateX(-50%); }
              100% { transform: translateX(0); }
            }
          `}</style>
        </div>
      </section>

      {/* ================= SECTION 6B: GLOBAL NETWORK (EARTH BACKGROUND) ================= */}
      <section className="relative overflow-hidden py-24 text-white">
        <img
          src={images.earth}
          alt="Global Network"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/75" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-sky-400 mb-3">
            Global Network
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-12">
            Building Alliances Beyond Borders
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {experts.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 flex flex-col items-center text-center hover:bg-white/15 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-500/30 border border-indigo-400/40 text-sky-300 mb-4">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">{exp.name}</h3>
                <p className="mt-1 text-xs text-white/75">{exp.role}</p>
                <span className="mt-3 text-[11px] font-semibold tracking-wider uppercase text-sky-400">
                  {exp.place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: LATEST NEWS & HIGHLIGHTS ================= */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>Latest News &amp; Results</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-10">
            See how GCCI transforms operations
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { item: news[0], img: images.about1 },
              { item: news[2], img: images.about2 },
            ].map(({ item, img }, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] p-8 flex flex-col justify-between text-white shadow-lg cursor-pointer"
              >
                <img
                  src={img}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-slate-900/20" />
                <div className="relative flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/90">
                  <span className="h-[1.5px] w-5 bg-white/80" />
                  <span>{item.date}</span>
                </div>
                <div className="relative">
                  <h3 className="text-xl sm:text-2xl font-normal leading-snug group-hover:translate-x-1 transition-transform">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/85 line-clamp-2">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 8: MID-PAGE CTA BANNER ================= */}
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl min-h-[380px] sm:min-h-[430px] p-10 sm:p-14 flex flex-col justify-end text-white shadow-xl">
            <img
              src={images.cta}
              alt="GCCI Partnership"
              className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#5B14F4]/60 via-transparent to-transparent" />
            <div className="relative">
              <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-white/85 mb-4">
                <span className="h-[1.5px] w-5 bg-white/75" />
                <span>Lean &amp; Smart Solutions</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
                From intentions to results
              </h2>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="max-w-md text-sm text-white/90 leading-relaxed">
                  Partner with GCCI International to embed routines,
                  automation, and AI that compound into lasting performance.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-3 self-start rounded-full bg-white/15 backdrop-blur-md border border-white/25 pl-5 pr-2 py-2 text-xs font-medium text-white hover:bg-white/25 transition-colors"
                >
                  <span>Talk to an expert</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5B14F4] text-white">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 9: FAQ ACCORDION ================= */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900 mb-10">
            What you need to know
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl bg-slate-100/80 border border-slate-200/60 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-100"
                  >
                    <span>{item.q}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#5B14F4]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-slate-500" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 10: TRANSFORMATION METHODOLOGY ================= */}
      <section id="methodology" className="py-20 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#5B14F4] mb-4">
            <span className="h-[1.5px] w-5 bg-[#5B14F4]" />
            <span>How We Deliver</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-900">
              Our{" "}
              <span className="font-semibold text-[#5B14F4]">
                4-Step Transformation
              </span>{" "}
              Methodology
            </h2>
            <p className="max-w-md text-xs sm:text-sm text-slate-600 leading-relaxed">
              A proven, structured approach that moves manufacturing plants from
              reactive firefighting to autonomous, AI-enabled excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Diagnostic & Health Check-up",
                desc: "On-site TPM maturity assessment by certified assessors to benchmark OEE, losses, and maintenance gaps.",
              },
              {
                step: "02",
                title: "Capability Building",
                desc: "Hands-on training for operators and engineers across all 8 TPM pillars to build ownership on the shop floor.",
              },
              {
                step: "03",
                title: "Automation, IoT & AI",
                desc: "Deploying custom SPMs, vision inspection systems, and IoT/ML predictive maintenance on critical assets.",
              },
              {
                step: "04",
                title: "Digital TPM Sustenance",
                desc: "Rolling out GCCI's cloud-based TPM Software for real-time dashboards, audits, and continuous improvement.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group relative rounded-2xl bg-white p-7 shadow-sm border border-slate-100 hover:border-[#5B14F4]/40 hover:shadow-lg transition-all"
              >
                <div className="text-3xl font-bold text-[#5B14F4]/20 group-hover:text-[#5B14F4] transition-colors mb-4">
                  {item.step}
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 11: NEWSLETTER & FOOTER ================= */}
      <footer className="relative bg-[#5B14F4] text-white pt-24 pb-16 [clip-path:polygon(6%_0,100%_0,100%_100%,0_100%,0_10%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-white/15">
            <div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight">
                Stay updated
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-white/80">
                Receive GCCI International updates on TPM, Automation, and AI.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2.5 self-start rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#5B14F4] shadow-md hover:bg-slate-100 transition-colors"
            >
              <span>Contact Us</span>
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-white/15">
            <div className="lg:col-span-4">
              <div className="inline-block rounded-xl bg-white px-3 py-1.5 shadow-md">
                <img
                  src="/images/logo/new_logo_gcci-removebg-preview.png"
                  alt="GCCI Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <p className="mt-4 max-w-sm text-xs sm:text-sm text-white/80 leading-relaxed">
                Transforming organizations through knowledge, innovation and
                collaboration. Delivering TPM, industrial automation, IoT, AI
                and training worldwide.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/activity" className="hover:text-white transition-colors">Activity</a></li>
                <li><a href="/news" className="hover:text-white transition-colors">News</a></li>
                <li><a href="/gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="/training" className="hover:text-white transition-colors">Training Program</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li><a href="/services/advocacy-assessment" className="hover:text-white transition-colors">Advocacy &amp; Capability Development</a></li>
                <li><a href="/services/industry-automation" className="hover:text-white transition-colors">Global Expertise &amp; Industry Automation</a></li>
                <li><a href="/services/maintenance-it-iot-ai" className="hover:text-white transition-colors">Maintenance Software, IT, IoT &amp; AI</a></li>
                <li><a href="/services/tpm-software" className="hover:text-white transition-colors">TPM Software (Subscription)</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
                Organization
              </h3>
              <ul className="space-y-2.5 text-xs text-white/75">
                <li><a href="/about" className="hover:text-white transition-colors">Company History</a></li>
                <li><a href="/about/directors" className="hover:text-white transition-colors">Our Director</a></li>
                <li><a href="/about/journey" className="hover:text-white transition-colors">Our Journey</a></li>
                <li><a href="/about/awards" className="hover:text-white transition-colors">Awards &amp; Certifications</a></li>
                <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <span>© {currentYear} GCCI International LLP. All rights reserved.</span>
            <span>Inspiring Global Excellence</span>
          </div>
        </div>
      </footer>

      {/* ================= FLOATING ACTION PILLS ================= */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5">
        {scrolled && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 backdrop-blur-xl text-[#5B14F4] shadow-[0_8px_24px_rgba(91,20,244,0.14)] ring-1 ring-slate-200/80 hover:bg-white hover:-translate-y-0.5 transition-all duration-200"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href="/contact"
          className="inline-flex items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-xl pl-4 pr-2 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_8px_24px_rgba(91,20,244,0.16)] ring-1 ring-[#5B14F4]/20 hover:ring-[#5B14F4]/40 hover:-translate-y-0.5 transition-all duration-200"
        >
          <span>Contact Us</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#5B14F4] text-white">
            <Mail className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </div>
  );
}
