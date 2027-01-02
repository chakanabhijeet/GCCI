import { Check } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { focusAreas, practices, benefits } from "@/data/about";

export default function WhatWeDo() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#5B14F4]">
            WHAT WE DO
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A Consortium of Global Expertise
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Training workshops and deployment support for a wide array of best
            practices and business strategies.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="group h-full rounded-[24px] bg-[#F4F6F9] p-7 border border-slate-200/70 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl">
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#5B14F4]/10 text-[#5B14F4] transition-colors group-hover:bg-[#5B14F4] group-hover:text-white">
                  <f.icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {f.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
            Our teams guide clients through
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {practices.map((p) => (
              <span
                key={p}
                className="rounded-full bg-[#F4F6F9] border border-slate-200 px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-700"
              >
                {p}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-12">
          <div className="grid gap-4 rounded-[24px] border border-slate-200 bg-[#F4F6F9] p-6 sm:p-8 sm:grid-cols-3">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#5B14F4]/15 text-[#5B14F4]">
                  <Check className="size-4" />
                </span>
                <span className="text-sm sm:text-base font-semibold text-slate-800">
                  {b}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
