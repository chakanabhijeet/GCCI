import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { whyUs } from "@/data/about";
import { images } from "@/data/home";

export default function WhyUs() {
  return (
    <section className="bg-[#F4F6F9] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:gap-14 px-4 sm:px-6 lg:px-8 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-xl border border-slate-200/70">
          <Image
            src={images.about2}
            alt="GCCI at work"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5B14F4]">
            WHY CHOOSE US
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What Makes GCCI Different
          </h2>
          <ul className="mt-8 space-y-4">
            {whyUs.map((w) => (
              <li
                key={w}
                className="flex items-start gap-3.5 text-base sm:text-lg text-slate-700"
              >
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#5B14F4] text-white">
                  <Check className="size-4" />
                </span>
                <span>{w}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
