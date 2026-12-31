"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  ChevronRight,
  Search,
  Menu,
  X,
  Check,
  Globe,
  ArrowUp,
  Mail,
} from "lucide-react";
import { images, stats, experts, news } from "@/data/home";
import { partners } from "@/data/partners";
import { values } from "@/data/values";

const NAV_ITEMS = [
  { label: "HOME", href: "/" },
  { label: "ABOUT US", href: "/about", hasDropdown: true },
  { label: "SERVICES", href: "/services", hasDropdown: true },
  { label: "ACTIVITY", href: "/activity" },
  { label: "NEWS", href: "/news" },
  { label: "TRAINING", href: "/training" },
  { label: "CONTACT", href: "/contact" },
];

const PROCESS_STAGES = [
  {
    days: "14 days",
    title: "YOUR UNIQUE SCOPE",
    headerBg: "from-[#24C2CE] to-[#21A6B8]",
    phase: "GCCI LISTEN & CHALLENGE",
    bullets: [
      "On-site TPM & operational review",
      "Link to business strategy",
      "Define goals and OEE objectives",
      "Quantifiable ROI benefits",
    ],
  },
  {
    days: "14 Days",
    title: "ALIGN",
    headerBg: "from-[#21A6B8] to-[#237B96]",
    phase: "GCCI FACILITATE & ADVISE",
    bullets: [
      "Leaders aligned on the same page",
      "Common Lean & TPM understanding",
      "Engage Cross-Functional Team",
      "Identify quick wins",
      "Define clear responsibilities",
    ],
  },
  {
    days: "60 Days",
    title: "DISCOVER",
    headerBg: "from-[#237B96] to-[#1E5078]",
    phase: "GCCI LEADS",
    bullets: [
      "Understand current asset state",
      "Analyze equipment & maintenance effectiveness",
      "Plan to deliver with SMART goals",
      "Discovery Phase Health Check-up Report",
    ],
  },
  {
    days: "180 Days",
    title: "TRANSFORM",
    headerBg: "from-[#1E5078] to-[#1B2854]",
    phase: "GCCI LEADS",
    bullets: [
      "Focused improvement on key assets",
      "Establish Lean foundations & 5S",
      "Build autonomous maintenance & SMED",
      "Automation, IoT & AI integration",
    ],
  },
  {
    days: "180 Days",
    title: "SUSTAIN",
    headerBg: "from-[#1B2854] to-[#131C3D]",
    phase: "GCCI SUSTAINS",
    bullets: [
      "Coach leaders to sustain system",
      "Deploy Cloud TPM Software",
      "Standardize digital audits",
      "Continuous OEE improvement",
    ],
  },
];

const FAQS = [
  {
    q: "What is Total Productive Maintenance (TPM)?",
    a: "TPM is a holistic approach to asset performance involving all employees—operational and maintenance—working as one team to improve Overall Equipment Effectiveness (OEE) and eliminate unplanned breakdowns.",
  },
  {
    q: "What does GCCI International specialize in?",
    a: "GCCI International transforms organizations through knowledge, innovation, and collaboration—delivering TPM consulting, industrial automation, IoT/AI predictive maintenance, and specialized training.",
  },
  {
    q: "How does GCCI's Cloud-Based TPM Software work?",
    a: "Our subscription-based TPM Digital Platform covers all eight TPM pillars with real-time dashboards, mobile app connectivity, and cloud analytics for multi-plant visibility.",
  },
  {
    q: "What industries benefit from GCCI's Vision Inspection & SPMs?",
    a: "Steel tube and strip processing lines, automotive, manufacturing, and assembly plants use our custom SPMs and AI-driven vision systems for 100% surface defect detection.",
  },
  {
    q: "How long does a TPM & Automation transformation take?",
    a: "Organizations typically see measurable reductions in downtime within the first 60–90 days, with full autonomous maintenance and digital TPM sustenance compounding over 6–12 months.",
  },
];

export default function Demo2Page() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showAllPartners, setShowAllPartners] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-700 selection:bg-[#24C2CE] selection:text-white scroll-smooth">
      {/* ================= TOP SCROLL PROGRESS BAR ================= */}
      <div
        className="fixed top-0 left-0 z-[60] h-[3px] bg-gradient-to-r from-[#24C2CE] via-sky-400 to-[#1B2854] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      {/* ================= TOP UTILITY BAR ================= */}
      <div className="bg-white border-b border-slate-200 py-2">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <a
              href="/contact"
              className="rounded bg-[#1B2854] px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-white hover:bg-[#263873] transition-colors"
            >
              Portal
            </a>
            <div className="hidden sm:flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ..."
                className="h-7 w-48 border border-slate-300 px-2.5 text-xs text-slate-700 outline-none focus:border-[#24C2CE]"
              />
              <button
                type="button"
                className="h-7 bg-[#24C2CE] px-3 text-[11px] font-semibold tracking-wider uppercase text-white hover:bg-[#1daab5] transition-colors flex items-center gap-1"
              >
                <Search className="h-3 w-3" />
                <span>Search</span>
              </button>
            </div>
          </div>
          <div className="text-xs font-medium text-[#1B2854]">
            GCCI International LLP
          </div>
        </div>
      </div>

      {/* ================= MAIN DEEP NAVY NAVBAR (HEADING: DEMO 2) ================= */}
      <header className="sticky top-0 z-50 bg-[#1B2854] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <div className="rounded bg-white px-2.5 py-1 shadow-sm">
              <img
                src="/images/logo/new_logo_gcci-removebg-preview.png"
                alt="GCCI Logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <span className="text-lg font-bold tracking-wider uppercase text-white">
              Demo TMX Lean Solutions 
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative flex items-center gap-1 px-3.5 py-2 text-[11px] font-semibold tracking-wider uppercase text-white/90 hover:text-[#24C2CE] transition-colors after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-[2px] after:scale-x-0 after:bg-[#24C2CE] after:transition-transform hover:after:scale-x-100"
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDown className="h-3 w-3 opacity-70" />}
              </a>
            ))}
            <a
              href="/contact"
              className="ml-3 inline-flex items-center gap-1.5 rounded bg-[#24C2CE] px-4 py-2 text-[11px] font-bold tracking-wider uppercase text-white shadow-sm hover:bg-[#1daab5] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Get In Touch</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded p-2 text-white hover:bg-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#152044] border-t border-white/10 px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded px-3 py-2 text-xs font-semibold tracking-wider uppercase text-white/90 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ================= SLATE BLUE SUB-HEADER BAR ================= */}
      <div className="bg-[#3D528C] text-white py-2.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <span className="text-sm font-medium">
            Total Productive Maintenance (TPM) &amp; Industrial Excellence
          </span>
          <span className="text-[11px] text-[#8EE6ED]">
            GCCI International &gt; Solutions &gt; Total Productive Maintenance (TPM)
          </span>
        </div>
      </div>

      {/* ================= HERO BANNER (CLEAR HD IMAGE) ================= */}
      <section className="relative overflow-hidden min-h-[420px] sm:min-h-[480px] flex items-center text-white">
        <img
          src={images.hero}
          alt="GCCI Industrial Excellence"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2854]/75 via-[#1B2854]/30 to-transparent" />

        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="max-w-2xl text-2xl sm:text-4xl font-normal tracking-wide uppercase leading-snug">
            Total Productive Maintenance &amp; Smart Manufacturing Consulting
          </h1>
          <p className="mt-3 max-w-xl text-sm text-white/90">
            Transforming organizations through knowledge, innovation and
            collaboration across TPM, industrial automation, IoT, AI and training.
          </p>
          <a
            href="/contact"
            className="mt-6 inline-block rounded bg-[#24C2CE] px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white shadow hover:bg-[#1daab5] transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>

      {/* ================= EDITORIAL OVERVIEW + STATS ================= */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="inline-block border-b-2 border-[#24C2CE] pb-2 text-2xl sm:text-3xl font-semibold text-[#1B2854] mb-10">
            Inspiring Global Excellence With GCCI International
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6 space-y-8">
              <div>
                <h3 className="inline-block border-b-2 border-[#24C2CE] pb-1.5 text-lg font-semibold text-[#1B2854] mb-3">
                  Technology-Enabled Approach
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  As Industry 4.0 technology sweeps the world, factories become
                  more interconnected and reliability becomes mission-critical.
                  GCCI goes beyond preventing breakdowns—combining TPM, custom
                  automation, and IoT/AI predictive analytics.
                </p>
              </div>

              <div>
                <h3 className="inline-block border-b-2 border-[#24C2CE] pb-1.5 text-lg font-semibold text-[#1B2854] mb-3">
                  Proven Track Record
                </h3>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  {stats.map((s, idx) => {
                    const val = s.since ? currentYear - s.since : s.value;
                    return (
                      <div
                        key={idx}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="text-2xl font-bold text-[#1B2854]">
                          {val}
                          {s.suffix}
                        </div>
                        <div className="mt-1 text-xs text-slate-600">
                          {s.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <a
                href="/services/tpm-software"
                className="inline-block rounded-lg bg-[#2D3B73] px-7 py-3.5 text-center text-sm font-semibold text-white shadow hover:bg-[#1B2854] transition-colors"
              >
                Explore Cloud TPM Software
              </a>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <div>
                <h3 className="inline-block border-b-2 border-[#24C2CE] pb-1.5 text-lg font-semibold text-[#1B2854] mb-3">
                  Why the GCCI Approach is Different
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  Since 2017, GCCI International has taken a practical,
                  shop-floor-first approach—emphasizing Focused Improvement,
                  Autonomous Maintenance, Planned Maintenance, and hands-on
                  capability development.
                </p>
              </div>

              <div>
                <h3 className="inline-block border-b-2 border-[#24C2CE] pb-1.5 text-lg font-semibold text-[#1B2854] mb-3">
                  Embracing Industry 4.0 &amp; AI
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  From custom Special Purpose Machines (SPMs) and AI-driven
                  vision inspection systems to IoT sensor integration and
                  cloud-based TPM platforms, we turn plant data into measurable
                  OEE gains.
                </p>
              </div>
            </div>
          </div>

          {/* Side-by-Side Clear HD Images (Full Subject Framing) */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="overflow-hidden rounded-xl shadow-md border border-slate-200 bg-slate-100">
              <img
                src={images.about}
                alt="GCCI Consulting"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md border border-slate-200 bg-slate-100">
              <img
                src={images.about1}
                alt="GCCI Engineering"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5-STAGE PROCESS TIMELINE ================= */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="inline-block border-b-2 border-[#24C2CE] pb-2 text-2xl sm:text-3xl font-semibold text-[#1B2854]">
            The GCCI Process for Total Productive Maintenance
          </h2>
          <p className="mt-3 text-sm text-slate-600 mb-10">
            At GCCI International, every transformation follows our proven
            5-stage roadmap:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <div key={idx} className="flex flex-col">
                {/* Day Circle */}
                <div className="mb-3 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#1B2854] bg-white text-[11px] font-bold text-[#1B2854] text-center leading-tight">
                    {stage.days}
                  </span>
                </div>

                {/* Card */}
                <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col">
                  <div
                    className={`bg-gradient-to-r ${stage.headerBg} px-4 py-3 text-center text-xs font-bold tracking-wider uppercase text-white`}
                  >
                    {stage.title}
                  </div>
                  <ul className="flex-1 space-y-2 p-4 text-xs text-slate-700">
                    {stage.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1B2854]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bg-[#1B2854] px-3 py-2 text-center text-[10px] font-semibold tracking-wider uppercase text-[#24C2CE] flex items-center justify-center gap-1">
                    <span>{stage.phase}</span>
                    <ChevronRight className="h-3 w-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MINT CALLOUT + CORE VALUES ================= */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-emerald-200 bg-[#EFF9F6] p-8 mb-14">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold tracking-wider uppercase text-emerald-700 mb-3">
                  Maximising the Effectiveness of Your Maintenance &amp;
                  Engineering Teams
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Are preventative maintenance programs delivering the best
                      return on effort?
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Are you using predictive maintenance tools (IoT &amp; AI)
                      effectively?
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Is the mix of pro-active and reactive maintenance right?
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      Do you have the right maintenance and engineering
                      structure?
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="inline-block border-b-2 border-[#24C2CE] pb-2 text-2xl sm:text-3xl font-semibold text-[#1B2854] mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div
                  key={idx}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-xs hover:border-[#24C2CE] transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B2854] text-[#24C2CE] mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#1B2854] mb-2">
                    {v.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {v.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ALL 42 BUSINESS PARTNERS (3D ROTATING ORBIT + GRID) ================= */}
      <section className="py-20 bg-slate-50 border-y border-slate-200 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="inline-block border-b-2 border-[#24C2CE] pb-2 text-2xl sm:text-3xl font-semibold text-[#1B2854]">
                Our Business Partners
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-slate-600">
                Trusted by 40+ leading manufacturing &amp; industrial organizations
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllPartners(!showAllPartners)}
              className="self-start sm:self-auto rounded border border-[#1B2854] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#1B2854] hover:bg-[#1B2854] hover:text-white transition-colors"
            >
              {showAllPartners ? "3D Perspective Wall" : `View All ${partners.length} in Flat Grid`}
            </button>
          </div>

          {showAllPartners ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 gap-4">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className="group relative flex h-24 items-center justify-center rounded-xl bg-white p-4 border border-slate-200 shadow-xs hover:border-[#24C2CE] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#24C2CE] scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-t-xl" />
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="relative py-8 [perspective:1400px]">
              {/* 3D Tilted Glass Showcase Wall (All 42 Partners, No Circles) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4 [transform:rotateX(12deg)] hover:[transform:rotateX(0deg)] transition-transform duration-700 ease-out">
                {partners.map((p, idx) => (
                  <div
                    key={p.id}
                    className="group relative flex h-24 items-center justify-center overflow-hidden rounded-xl bg-white p-3.5 border border-slate-200/90 shadow-[0_10px_25px_-8px_rgba(27,40,84,0.14)] transition-all duration-300 hover:-translate-y-2 hover:scale-105 hover:border-[#24C2CE] hover:shadow-[0_18px_35px_-10px_rgba(36,194,206,0.35)]"
                    style={{
                      animationDelay: `${(idx % 7) * 80}ms`,
                    }}
                  >
                    {/* Top Cyan Accent Bar */}
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1B2854] via-[#24C2CE] to-[#1B2854] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {/* Subtle Diagonal Shine */}
                    <div className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:animate-[shine_0.8s_ease]" />
                    <img
                      src={p.logo}
                      alt={p.name}
                      className="max-h-13 max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ================= GLOBAL NETWORK (EARTH BACKGROUND) ================= */}
      <section className="relative overflow-hidden py-20 text-white">
        <img
          src={images.earth}
          alt="Global Network"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1B2854]/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#24C2CE] mb-2">
            Global Network
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-10">
            Building Alliances Beyond Borders
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {experts.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white/10 backdrop-blur-md border border-white/15 p-5 flex flex-col items-center text-center"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#24C2CE]/20 text-[#24C2CE] mb-3">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">{exp.name}</h3>
                <p className="mt-1 text-xs text-white/75">{exp.role}</p>
                <span className="mt-2 text-[11px] font-semibold uppercase text-[#24C2CE]">
                  {exp.place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ACCORDION ================= */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="inline-block border-b-2 border-[#24C2CE] pb-2 text-2xl sm:text-3xl font-semibold text-[#1B2854] mb-8">
            Frequently Asked Questions About GCCI &amp; TPM
          </h2>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border-l-4 border-[#24C2CE] bg-slate-100/80 rounded-r-lg overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#1B2854] hover:bg-slate-200/60 transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="bg-white px-5 py-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= DEEP NAVY 3-COLUMN FOOTER ================= */}
      <footer className="bg-[#1B2854] text-white pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#24C2CE]/35">
            {/* Column 1: Brand */}
            <div className="md:col-span-4">
              <div className="inline-block rounded-lg bg-white px-3 py-1.5 shadow-sm mb-4">
                <img
                  src="/images/logo/new_logo_gcci-removebg-preview.png"
                  alt="GCCI Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-5">
                Transforming organizations through knowledge, innovation and
                collaboration across TPM, industrial automation, IoT, AI and
                training.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded bg-[#24C2CE] px-5 py-2.5 text-xs font-bold tracking-wider uppercase text-white hover:bg-[#1daab5] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Contact Us</span>
              </a>
            </div>

            {/* Column 2: Latest News */}
            <div className="md:col-span-5 md:border-l md:border-[#24C2CE]/25 md:pl-8">
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#24C2CE] mb-4">
                Latest Updates
              </h3>
              <ul className="space-y-3 text-xs text-white/85">
                {news.map((n, i) => (
                  <li key={i}>
                    <a
                      href="/news"
                      className="group flex items-start gap-2 hover:text-[#24C2CE] transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#24C2CE] group-hover:translate-x-0.5 transition-transform" />
                      <span>{n.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Information */}
            <div className="md:col-span-3 md:border-l md:border-[#24C2CE]/25 md:pl-8">
              <h3 className="text-xs font-bold tracking-wider uppercase text-[#24C2CE] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-xs text-white/85">
                <li><a href="/" className="hover:text-[#24C2CE] transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-[#24C2CE] transition-colors">About Us</a></li>
                <li><a href="/services" className="hover:text-[#24C2CE] transition-colors">Services</a></li>
                <li><a href="/activity" className="hover:text-[#24C2CE] transition-colors">Activity</a></li>
                <li><a href="/gallery" className="hover:text-[#24C2CE] transition-colors">Gallery</a></li>
                <li><a href="/training" className="hover:text-[#24C2CE] transition-colors">Training Program</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <span>© {currentYear} GCCI International LLP. All rights reserved.</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#24C2CE]/40 px-4 py-1.5 text-[#24C2CE] hover:bg-[#24C2CE] hover:text-white transition-colors"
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
