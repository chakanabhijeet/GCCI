import PageHeader from "@/components/common/PageHeader";
import { Check } from "lucide-react";
import { images } from "@/data/home";

const LEFT_GURUS = [
  { name: "Seo Yamaguchi San", role: "(TPM) - JIPM" },
  { name: "Murase San", role: "(TPM) - JIPM" },
  { name: "Prof. Shobi Shiba", role: "(Breakthrough, JICA)" },
  { name: "Furuhashi San", role: "(TPS, Lean, VSME) - JICA" },
  { name: "Suzuki San", role: "(TPM) - JIPM" },
  { name: "Sugiyura San", role: "(TPM) - JIPM" },
  { name: "Ichikawa San", role: "(TPM) - JIPM" },
  { name: "Nomura San", role: "(TPM) - JIPM" },
];

const RIGHT_GURUS = [
  { name: "Nakamura San", role: "(TPM) - JIPM" },
  { name: "Amakawa San", role: "(TPM) - JIPM" },
  { name: "Inamura San", role: "(TPM) - JIPM" },
  { name: "Kubota San", role: "(TPM) - JIPM" },
  { name: "Ishikawa San", role: "(TPM) - JIPM" },
  { name: "Takano San", role: "(TPM) - JIPM" },
  { name: "Miyamura San", role: "(TPM) - JIPM" },
  { name: "Yoko San", role: "(TPM) - JIPM" },
];

export const metadata = {
  title: "Activities",
  description:
    "Learning from Japanese excellence to drive global growth and continuous improvement.",
};

export default function ActivityPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="Japanese Excellence"
        title="Activities"
        crumbs={["Activity"]}
        description="Learning from Japanese excellence to drive global growth and continuous improvement."
        image="/images/activity/img_15.webp"
        imagePosition="object-[center_45%]"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Learning From Japanese Guru&rsquo;s
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#4712E3]">
              Corporate Business Management
            </p>
            <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-[#4712E3] to-sky-400" />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-4 space-y-3">
              {LEFT_GURUS.map((g, i) => (
                <div
                  key={g.name}
                  className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4712E3]/40 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3] group-hover:bg-[#4712E3] group-hover:text-white transition-colors">
                      <Check className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#4712E3] transition-colors">
                        {g.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{g.role}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-300 group-hover:text-[#4712E3]/50 transition-colors">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>

            {/* Center Image Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-sm">
                <div
                  aria-hidden
                  className="absolute -inset-4 rounded-[36px] bg-gradient-to-br from-[#4712E3]/20 via-violet-400/15 to-sky-400/20 blur-2xl"
                />
                <div className="relative rounded-[28px] bg-white p-4 shadow-2xl shadow-[#4712E3]/15 border border-[#4712E3]/15">
                  <div className="overflow-hidden rounded-[20px] bg-slate-100">
                    <img
                      src="/images/activity/guru.webp"
                      alt="Learning From Japanese Gurus"
                      className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between px-1">
                    <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                      Japanese Mentorship
                    </p>
                    <span className="rounded-full bg-[#4712E3]/10 px-3 py-1 text-[11px] font-bold text-[#4712E3]">
                      16+ Gurus
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-4 space-y-3">
              {RIGHT_GURUS.map((g, i) => (
                <div
                  key={g.name}
                  className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4712E3]/40 hover:shadow-lg"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3] group-hover:bg-[#4712E3] group-hover:text-white transition-colors">
                      <Check className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#4712E3] transition-colors">
                        {g.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">{g.role}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold text-slate-300 group-hover:text-[#4712E3]/50 transition-colors">
                    {String(i + 9).padStart(2, "0")}
                  </span>
                </div>
              ))}
            </div>
          </div>
          {/* Bottom Highlights Strip */}
          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {[
              { title: "Gemba-First Discipline", desc: "Hands-on shop-floor coaching and visual management." },
              { title: "JIPM & JICA Standards", desc: "Global TPM, TQM, Lean, and TPS methodologies." },
              { title: "Sustained Culture", desc: "Empowering teams for continuous, measurable improvement." },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm"
              >
                <p className="text-sm font-bold text-[#4712E3]">{item.title}</p>
                <p className="mt-1.5 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
