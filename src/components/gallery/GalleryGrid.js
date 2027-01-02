"use client";

import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";

const CATEGORIES = [
  "All",
  "JIPM Assessments",
  "Events & Seminars",
  "Japan & Plant Visits",
  "Analysis & Reviews",
];

const GALLERY_ITEMS = [
  {
    src: "/images/gallery/img_22.webp",
    title: "JIPM Assessment with Sensei Ichikawa San & Sensei Nomura San",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_4.webp",
    title: "COCA COLA JIPM Assessment with Japanese Sensei",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_29.webp",
    title: "Conducting MAKIGAMI Analysis in Rucha Engineers",
    category: "Analysis & Reviews",
  },
  {
    src: "/images/gallery/img_31.webp",
    title: "Conducting MAKIGAMI Analysis in Rucha Engineers",
    category: "Analysis & Reviews",
  },
  {
    src: "/images/gallery/img_42.webp",
    title: "5S Seminar Conducted at RIJ Engineering Pvt Ltd.",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event1.webp",
    title: "Event Conducted by GCCI at Coimbatore",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event2.webp",
    title: "Event Conducted by GCCI at Coimbatore",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event3.webp",
    title: "Event Conducted by GCCI at Aurangabad",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event4.webp",
    title: "Event Conducted by GCCI at Aurangabad",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event5.webp",
    title: "Event Conducted by GCCI at Ahmedabad",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/event6.webp",
    title: "Event Conducted by GCCI at Ahmedabad",
    category: "Events & Seminars",
  },
  {
    src: "/images/gallery/img_33.webp",
    title: "TPM Kick off at MMForgings",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_37.webp",
    title: "ABI Showa tech JIPM Assessment",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_38.webp",
    title: "JIPM Assessment Harsha Engg. International",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_39.webp",
    title: "TPM Review at WAR ROOM",
    category: "Analysis & Reviews",
  },
  {
    src: "/images/gallery/img_40.webp",
    title: "Lean Tour Japan",
    category: "Japan & Plant Visits",
  },
  {
    src: "/images/gallery/img_11.webp",
    title: "Business Excellence Assessment in SAIL",
    category: "JIPM Assessments",
  },
  {
    src: "/images/gallery/img_41.webp",
    title: "NIPPON Steel - Japan Plant Visit",
    category: "Japan & Plant Visits",
  },
  {
    src: "/images/gallery/img_18.webp",
    title: "TPM Facilitators course (CII)",
    category: "Events & Seminars",
  },
];

export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i + 1) % filtered.length);
      if (e.key === "ArrowLeft")
        setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex, filtered.length]);

  const current = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
      {/* Category Filter Pills */}
      <div className="mb-10 sm:mb-12 flex flex-wrap justify-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                active
                  ? "bg-[#4712E3] text-white shadow-lg shadow-[#4712E3]/25"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#4712E3]/40 hover:text-[#4712E3]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Masonry Gallery Grid (natural aspect ratios, zero cropping) */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative block w-full break-inside-avoid text-left overflow-hidden rounded-[22px] bg-slate-200 border border-slate-200/80 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#4712E3]/20"
          >
            <img
              src={item.src}
              alt={item.title}
              className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
            />

            {/* Top-right Expand Icon */}
            <span className="absolute top-3.5 right-3.5 flex size-9 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-md opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105">
              <Expand className="size-4" />
            </span>

            {/* Gradient Caption Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E0B60]/90 via-[#1E0B60]/25 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
              <span className="mb-1.5 inline-block self-start rounded-full bg-[#4712E3] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                {item.category}
              </span>
              <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                {item.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {current && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050914]/90 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[24px] bg-[#0F1322] border border-white/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md hover:bg-[#4712E3] transition"
            >
              <X className="size-5" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={current.src}
                alt={current.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-5 sm:p-6 text-white">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-300">
                  {current.category} &bull; {lightboxIndex + 1} /{" "}
                  {filtered.length}
                </span>
                <p className="mt-1 text-base sm:text-lg font-semibold">
                  {current.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filtered.length) % filtered.length
                    )
                  }
                  aria-label="Previous"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#4712E3] transition"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filtered.length)
                  }
                  aria-label="Next"
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 hover:bg-[#4712E3] transition"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
