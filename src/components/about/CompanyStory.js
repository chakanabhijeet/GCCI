import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import { story, timeline } from "@/data/about";
import { images } from "@/data/home";

export default function CompanyStory() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#5B14F4]">
              COMPANY HISTORY
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Global Corporate Council India – GCCI / GCCI International LLP
            </h2>
            <div className="mt-6 space-y-5 text-base sm:text-lg leading-relaxed text-slate-600">
              {story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-8 lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-xl border border-slate-100">
              <Image
                src={images.about1}
                alt="GCCI team"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-[24px] bg-[#F4F6F9] p-6 sm:p-8 border border-slate-200/70">
              <ol className="relative space-y-6 border-l-2 border-[#5B14F4]/25 pl-6">
                {timeline.map((t) => (
                  <li key={t.year} className="relative">
                    <span className="absolute -left-[33px] top-1.5 size-4 rounded-full border-4 border-[#F4F6F9] bg-[#5B14F4]" />
                    <p className="text-xl font-bold text-[#5B14F4]">{t.year}</p>
                    <p className="font-semibold text-slate-900">{t.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{t.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
