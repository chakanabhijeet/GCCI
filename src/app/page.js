"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, Minus, Globe } from "lucide-react";
import { images, stats, experts, news } from "@/data/home";
import { partners } from "@/data/partners";
import { values } from "@/data/values";

const GCCI_PILLARS = [
  {
    id: "advocacy",
    title: "Advocacy & Capability",
    subtitle: "Comprehensive TPM Health Check-ups and hands-on capability building.",
    href: "/services/advocacy-assessment",
  },
  {
    id: "automation",
    title: "Industry Automation",
    subtitle: "Custom Special Purpose Machines (SPMs) and AI-driven vision inspection.",
    href: "/services/industry-automation",
  },
  {
    id: "iot",
    title: "Maintenance, IoT & AI",
    subtitle: "IoT sensor integration with predictive AI/ML models and real-time OEE.",
    href: "/services/maintenance-it-iot-ai",
  },
  {
    id: "tpm-software",
    title: "TPM Software",
    subtitle: "Cloud-based TPM Digital Platform covering all eight TPM pillars.",
    href: "/services/tpm-software",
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

const HERO_SLIDES = [
  { src: "/images/gallery/img_22.webp", pos: "object-[center_35%]" },
  { src: "/images/gallery/img_4.webp", pos: "object-[center_35%]" },
  { src: "/images/gallery/img_37.webp", pos: "object-[center_35%]" },
  { src: "/images/gallery/img_38.webp", pos: "object-[center_35%]" },
  { src: "/images/gallery/img_40.webp", pos: "object-[center_75%]" },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [heroIdx, setHeroIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#4B14E8] selection:text-white scroll-smooth">
      {/* ================= HERO SECTION (KAIZEN.COM STYLE) ================= */}
      <section className="relative w-full overflow-hidden bg-[#3B0CA3] pt-20 pb-8 sm:min-h-[94vh] sm:pt-28 sm:pb-14 sm:flex sm:flex-col sm:justify-between">
        {/* Mobile: Full-width uncropped landscape slider */}
        <div className="relative aspect-[16/10] w-full overflow-hidden sm:hidden">
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={`mob-${slide.src}`}
              src={slide.src}
              alt={`GCCI Excellence ${idx + 1}`}
              className={`absolute inset-0 h-full w-full object-cover ${slide.pos} saturate-110 contrast-105 transition-opacity duration-1000 ${
                idx === heroIdx ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0CA3] via-transparent to-[#1E0B60]/40" />
        </div>

        {/* Desktop: Full-bleed background slider */}
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={`GCCI Excellence ${idx + 1}`}
            className={`hidden sm:block absolute inset-0 h-full w-full object-cover ${slide.pos} saturate-110 contrast-105 transition-opacity duration-1000 ${
              idx === heroIdx ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#1E0B60]/70 via-[#3B0CA3]/30 to-[#1E0B60]/25" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1E0B60]/60 via-transparent to-[#1E0B60]/30" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-4 sm:mt-auto pb-4 sm:pb-6">
          <div className="max-w-xl rounded-[22px] sm:rounded-[24px] bg-[#1E0B60]/55 backdrop-blur-md border border-white/15 p-5 sm:p-8 shadow-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-violet-200">
              <span className="h-px w-6 bg-violet-300/70" />
              <span>Continuous Improvement &amp; Lean Consulting</span>
            </div>
            <h1 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              The Culture
              <br />
              of <span className="font-bold">Impact</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed">
              Transforming Organizations Through Knowledge, Innovation, and
              Collaboration: measurable, human, practical.
            </p>
            <div className="mt-6">
              <Link
                href="/services/advocacy-assessment"
                className="inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/10 pl-6 pr-2 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20"
              >
                <span>Discover our services</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-[#4B14E8] text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Hero Strip */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-sm text-white/75">
            Consulting Services &nbsp;|&nbsp; Team Training &amp; Capability
            Building &nbsp;|&nbsp; Tech &amp; AI Solutions
          </p>
        </div>
      </section>

      {/* ================= PURPOSE TO PROGRESS (KAIZEN STACKED CARDS) ================= */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#4B14E8]">
                <span className="h-px w-6 bg-[#4B14E8]" />
                <span>Since 2017</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-5xl font-light tracking-tight text-slate-900 leading-tight">
                From{" "}
                <span className="text-[#4B14E8] font-normal">
                  purpose to progress
                </span>
                , where improvement evolves from daily habits to culture
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                GCCI is not just about small improvements. It&rsquo;s a
                continuous improvement mindset that sustains transformation
                through daily discipline and strategic leadership.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4B14E8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3c0ec4]"
              >
                <span>Explore GCCI Culture Model</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            {GCCI_PILLARS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 overflow-hidden rounded-[20px] border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all hover:shadow-lg"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#4B14E8]/10 to-transparent opacity-80"
                />
                <h3 className="relative text-2xl sm:text-3xl font-light text-slate-900 group-hover:text-[#4B14E8] transition-colors">
                  {item.title}
                </h3>
                <div className="relative flex items-center justify-between sm:justify-end gap-6">
                  <p className="text-sm sm:text-base text-slate-600 max-w-md">
                    {item.subtitle}
                  </p>
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white transition-transform group-hover:bg-[#4B14E8] group-hover:scale-105">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INSIGHTS / NEWS FROM THE FIELD ================= */}
      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#4B14E8]">
                <span className="h-px w-6 bg-[#4B14E8]" />
                <span>Real Projects &amp; Everyday Practice</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-5xl font-light tracking-tight text-slate-900">
                Insights From the Field
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-[#4B14E8] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3c0ec4]"
            >
              <span>See all insights</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {news.slice(0, 3).map((item, idx) => (
              <Link
                key={item.title}
                href="/news"
                className="group relative h-[380px] sm:h-[420px] overflow-hidden rounded-[20px] bg-[#1A1635] text-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between p-6"
              >
                <img
                  src={item.image || [images.hero, images.about1, images.about2][idx % 3]}
                  alt={item.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0A22] via-[#0D0A22]/40 to-transparent" />

                <div className="relative z-10 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-white/90">
                  <span className="h-px w-4 bg-white/70" />
                  <span>Article &bull; {item.date}</span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-normal leading-snug line-clamp-3">
                    {item.title}
                  </h3>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition group-hover:bg-[#4B14E8]">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= IMPACT STATS & EXPERTS ================= */}
      <section className="py-16 sm:py-24 bg-[#4712E3] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/80">
                <span className="h-px w-6 bg-white/60" />
                <span>Proven Impact</span>
              </div>
              <h2 className="mt-3 text-3xl sm:text-5xl font-light tracking-tight">
                Measurable results across industries
              </h2>
            </div>
            <p className="text-sm sm:text-base text-white/80 max-w-md">
              Our certified assessors and domain experts drive sustainable
              improvements on the shop floor.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:gap-6 grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-[20px] border border-white/20 bg-white/10 p-6 sm:p-8 backdrop-blur-sm"
              >
                <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                  {s.value}
                  {s.suffix}
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-white/80">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-white/20">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-6">
              Our Certified Domain Experts
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {experts.map((e) => (
                <div
                  key={e.name}
                  className="rounded-2xl border border-white/15 bg-white/10 p-5"
                >
                  <p className="font-semibold text-white">{e.name}</p>
                  <p className="mt-1 text-xs text-white/75">{e.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= BUSINESS PARTNERS ORBIT ================= */}
      <section className="overflow-hidden py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4B14E8]">
              TRUSTED WORLDWIDE
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-light tracking-tight text-slate-900">
              Our Business Partners
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              {partners.length} organizations trust GCCI. Hover over any logo to
              enlarge it.
            </p>
          </div>

          {/* Mobile: Double-row horizontal running marquee */}
          <div className="sm:hidden space-y-4 overflow-hidden -mx-4 px-2">
            {[
              { items: partners.slice(0, Math.ceil(partners.length / 2)), cls: "animate-marquee-left" },
              { items: partners.slice(Math.ceil(partners.length / 2)), cls: "animate-marquee-right" },
            ].map((row, rIdx) => (
              <div key={rIdx} className="flex w-max">
                <div className={`flex items-center gap-3 ${row.cls}`}>
                  {[...row.items, ...row.items].map((p, i) => (
                    <div
                      key={`${p.id}-${i}`}
                      className="flex h-16 w-24 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-black/5"
                    >
                      <img
                        src={p.logo}
                        alt={p.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet: Circular Orbit */}
          <div className="hidden sm:block orbit">
            <div aria-hidden className="orbit-glow absolute inset-0 rounded-full" />

            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              style={{
                width: "calc(var(--orbit) * 0.24)",
                height: "calc(var(--orbit) * 0.24)",
              }}
            >
              <div className="flex size-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#4B14E8] via-indigo-600 to-sky-500 text-center text-white ring-4 ring-white shadow-[0_0_0_14px_rgba(75,20,232,0.12),0_0_0_28px_rgba(75,20,232,0.06)]">
                <span
                  className="font-extrabold leading-none tracking-tight"
                  style={{ fontSize: "clamp(18px, calc(var(--orbit) * 0.06), 58px)" }}
                >
                  GCCI
                </span>
                <span
                  className="mt-1 px-2 font-medium leading-tight text-white/90"
                  style={{ fontSize: "clamp(8px, calc(var(--orbit) * 0.018), 15px)" }}
                >
                  Global Corporate
                  <br />
                  Council India
                </span>
                <span
                  className="mt-2 hidden rounded-full bg-white/20 px-3 py-0.5 font-semibold sm:inline-block"
                  style={{ fontSize: "clamp(9px, calc(var(--orbit) * 0.016), 13px)" }}
                >
                  {partners.length}+ Partners
                </span>
              </div>
            </div>

            {[
              { n: 8, r: 0.2, s: 0.115, dur: 60, dir: "normal", offset: 0 },
              { n: 14, r: 0.33, s: 0.098, dur: 90, dir: "reverse", offset: 8 },
              { n: 20, r: 0.445, s: 0.082, dur: 120, dir: "normal", offset: 22 },
            ].map((ring, ri) => {
              const items = partners.slice(ring.offset, ring.offset + ring.n);
              return (
                <div key={ri}>
                  <div
                    aria-hidden
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#4B14E8]/25 pointer-events-none"
                    style={{
                      width: `calc(var(--orbit) * ${ring.r * 2})`,
                      height: `calc(var(--orbit) * ${ring.r * 2})`,
                    }}
                  />
                  <div
                    className="orbit-ring"
                    style={{ "--dur": `${ring.dur}s`, "--dir": ring.dir }}
                  >
                    {items.map((p, i) => (
                      <div
                        key={p.id}
                        className="orbit-item"
                        style={{
                          "--angle": `${(360 / ring.n) * i + ri * 15}deg`,
                          "--r": `calc(var(--orbit) * ${ring.r})`,
                          "--size": `calc(var(--orbit) * ${ring.s})`,
                        }}
                      >
                        <div className="orbit-logo">
                          <div className="orbit-card relative size-full rounded-full bg-white shadow-md ring-1 ring-black/10 p-[16%]">
                            <img
                              src={p.logo}
                              alt={p.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= VALUES & FAQ ================= */}
      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {values.map((v, idx) => (
              <div
                key={v.title}
                className="rounded-[20px] bg-white p-7 shadow-sm border border-slate-200/70"
              >
                <span className="text-xs font-bold text-[#4B14E8]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4B14E8]">
                FAQ
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-light text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-[18px] border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left font-semibold text-slate-900 text-sm sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F8F9FC] text-[#4B14E8]">
                        {isOpen ? (
                          <Minus className="size-4" />
                        ) : (
                          <Plus className="size-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-6 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
