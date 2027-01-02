import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  title,
  crumbs = [],
  description,
  eyebrow,
  image,
  imagePosition = "object-[center_20%]",
  pattern,
}) {
  return (
    <section
      className={`relative isolate overflow-hidden bg-[#4712E3] text-white pt-28 pb-20 sm:pt-36 sm:pb-28 ${
        image ? "min-h-[300px] sm:min-h-[360px] flex items-center" : ""
      }`}
      style={{
        clipPath:
          "polygon(0 0, 100% 0, 100% calc(100% - 64px), calc(100% - 180px) 100%, 0 100%)",
      }}
    >
      {image && (
        <>
          <img
            src={image}
            alt={title}
            className={`absolute inset-0 -z-20 h-full w-full object-cover ${imagePosition} scale-[1.02] saturate-110 contrast-105 transition-transform duration-1000`}
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1E0B60]/60 via-[#3B0CA3]/15 to-transparent"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(71,18,227,0.22),transparent_60%)]"
          />
        </>
      )}

      {/* Pure CSS/SVG Decorative Patterns */}
      {pattern === "dots" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-20 -top-20 size-96 rounded-full bg-sky-400/20 blur-3xl" />
          <svg
            viewBox="0 0 900 360"
            className="absolute right-0 top-0 h-full w-auto opacity-40"
            fill="none"
          >
            <path
              d="M140 360 C260 220, 360 90, 580 -30"
              stroke="white"
              strokeWidth="22"
              strokeLinecap="round"
              strokeDasharray="1 34"
            />
            <path
              d="M280 380 C400 230, 520 120, 760 0"
              stroke="#38BDF8"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray="1 28"
            />
            <path
              d="M440 380 C540 250, 650 160, 880 50"
              stroke="white"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="1 22"
            />
            <path
              d="M580 380 C670 280, 760 210, 940 120"
              stroke="#C4B5FD"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="1 18"
            />
          </svg>
        </div>
      )}

      {pattern === "geometric" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-16 -top-16 size-80 rounded-full bg-sky-400/20 blur-3xl" />
          <div
            className="absolute -right-10 top-0 h-full w-80 sm:w-[420px] bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-sm border-l border-white/20"
            style={{ clipPath: "polygon(28% 0, 100% 0, 72% 100%, 0 100%)" }}
          />
          <div
            className="absolute right-20 top-8 h-full w-64 sm:w-80 bg-gradient-to-tr from-sky-400/25 to-violet-300/10"
            style={{ clipPath: "polygon(32% 0, 100% 0, 68% 100%, 0 100%)" }}
          />
          <div
            className="absolute right-48 bottom-0 h-44 w-56 bg-white/10"
            style={{ clipPath: "polygon(25% 0, 100% 0, 75% 100%, 0 100%)" }}
          />
        </div>
      )}

      {pattern === "rings" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -right-24 -top-24 size-[460px] rounded-full bg-violet-400/15 blur-3xl" />
          <div className="absolute -right-20 -top-24 size-[440px] rounded-full border border-white/20">
            <div className="absolute inset-8 rounded-full border border-dashed border-sky-300/35" />
            <div className="absolute inset-16 rounded-full border border-white/20" />
            <div className="absolute inset-28 rounded-full bg-gradient-to-br from-white/10 to-transparent" />
            <span className="absolute left-6 top-1/2 size-3 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.9)]" />
            <span className="absolute bottom-14 left-20 size-2.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
          </div>
        </div>
      )}
      {/* 3D Folded Corner Flap */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[64px] w-[180px] bg-gradient-to-tl from-[#220773] via-[#340B9C] to-[#5B24F5] shadow-[-8px_-8px_20px_rgba(15,5,55,0.35)]"
        style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="fade-up flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-white/75"
        >
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          {crumbs.map((c, i) => (
            <span key={`${c}-${i}`} className="flex items-center gap-1.5">
              <ChevronRight className="size-3.5 text-white/50" />
              <span className="text-white">{c}</span>
            </span>
          ))}
        </nav>

        {eyebrow && (
          <div className="fade-up mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-violet-200" style={{ "--d": "0.05s" }}>
            <span className="h-px w-6 bg-violet-300/70" />
            <span>{eyebrow}</span>
          </div>
        )}

        <h1
          className="fade-up mt-4 max-w-4xl text-3xl font-light tracking-tight sm:text-5xl lg:text-6xl leading-[1.12] bg-gradient-to-r from-white via-white to-violet-200 bg-clip-text text-transparent"
          style={{ "--d": "0.1s" }}
        >
          {title}
        </h1>

        {description && (
          <p
            className="fade-up mt-5 max-w-2xl text-base sm:text-lg text-white/85 leading-relaxed"
            style={{ "--d": "0.2s" }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
