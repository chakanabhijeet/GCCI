import { Target, Eye } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { mission, vision } from "@/data/about";

const items = [
  {
    icon: Target,
    title: "Our Mission",
    text: mission,
    bg: "bg-[#5B14F4] text-white",
    iconBg: "bg-white/20 text-white",
    textCls: "text-white/90",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: vision,
    bg: "bg-[#050914] text-white",
    iconBg: "bg-[#5B14F4]/30 text-violet-300",
    textCls: "text-slate-300",
  },
];

export default function MissionVision() {
  return (
    <section className="bg-[#F4F6F9] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.1}>
            <div
              className={`h-full rounded-[28px] ${it.bg} p-8 sm:p-10 shadow-lg transition-transform duration-300 hover:-translate-y-1.5`}
            >
              <span
                className={`mb-6 inline-flex size-12 items-center justify-center rounded-2xl ${it.iconBg}`}
              >
                <it.icon className="size-6" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">{it.title}</h2>
              <p className={`mt-4 text-base sm:text-lg leading-relaxed ${it.textCls}`}>
                {it.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
