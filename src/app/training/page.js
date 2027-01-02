import PageHeader from "@/components/common/PageHeader";
import {
  MapPin,
  Calendar,
  Clock,
  Award,
  CheckCircle2,
  ArrowUpRight,
  FileText,
} from "lucide-react";

const MODULES = [
  {
    num: "MODULE 01",
    title: "PROGRAM COVERAGE",
    items: [
      "Corporate and Plant level TPM Management Strategies & Systems for TPM advancement.",
      "Policy Management & Strategies towards Vision, Mission.",
      "TPM Synchronization with various Business Processes",
      "TPM Hybrid Org. structure and its approach",
      "Hoshin Kanri-with Chain linking function",
      "TPM objectives & all Pillar objectives, KPI and KAI, review mechanism.",
    ],
  },
  {
    num: "MODULE 02",
    title: "THE KEY OFFERING INCLUDED",
    items: [
      "An Opportunity to learn an introductory session about Evolution and deepening of TPM Based on Fusion of TPM and TPS",
      "5-week Online follow-up Course worth of Rs. 1,20,000",
      "Course Certificate issued by GCCI TPM Consulting Company",
      "Training Course Material with Exercise Formats and Stationaries",
      "Accommodation in a 5-star equivalent Hotel Morning Break Fast + Lunch + Dinner + 2 Tea & Evening 1 High Tea",
      "Pocket Planner diary + File or Bag for Document Storage",
    ],
  },
  {
    num: "MODULE 03",
    title: "WHY LEARN WITH GCCI",
    items: [
      "The design of this training program and course is an influential course envisioned to impart thorough knowledge to all delegates the practical approach & implementation skills necessary to implement strategies at various levels.",
      "Subjects are led by leaders who involved and supported Various academic researches at Global level in the forefront.",
      "Join with a global community & network with peers across the Indian & Global experts who implement TPM.",
      "Subject scheduled is suited to the needs of your organization. Earn a certificate to evidence your learning.",
    ],
  },
];

const FACULTY_STATS = [
  { value: "7,21,000+", label: "Man Hrs. Conducted" },
  { value: "1,06,000+", label: "People Trained" },
  { value: "52", label: "JIPM Awards Supported" },
];

export const metadata = {
  title: "Training Program",
  description:
    "Business Transformation Leaders Course (TPM BTLC) by GCCI International LLP.",
};

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="GCCI International LLP"
        title="Business Transformation Leaders Course (TPM BTLC)"
        crumbs={["Training Program"]}
        description="“Vision without action is a dream. Action without Vision is a nightmare.” ~ Japanese Proverb"
        image="/images/training/img_30.webp"
        imagePosition="object-[center_35%]"
      />

      {/* Event Info Strip */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex items-center gap-3.5 rounded-2xl bg-[#F8F9FC] p-4 border border-slate-200/70">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3]">
                <MapPin className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  JC Residency, Chokkikulam, Madurai, TN
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#F8F9FC] p-4 border border-slate-200/70">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3]">
                <Calendar className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Dates
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  09th to 13th Mar. 2026
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 rounded-2xl bg-[#F8F9FC] p-4 border border-slate-200/70">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3]">
                <Clock className="size-5" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                  Schedule
                </p>
                <p className="text-sm font-semibold text-slate-900">
                  9.00 AM &ndash; 5.00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Faculty Profile */}
      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="rounded-[28px] bg-white p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-200/80">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              {/* Left: Clean 4:5 Portrait Image Card */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-sm lg:max-w-none">
                  <div
                    aria-hidden
                    className="absolute -inset-3 rounded-[30px] bg-gradient-to-br from-[#4712E3]/20 to-sky-400/20 blur-2xl"
                  />
                  <div className="relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-slate-100 shadow-xl">
                    <img
                      src="/images/training/temple.webp"
                      alt="Japanese Excellence - TPM BTLC"
                      className="aspect-[4/5] w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E0B60]/90 via-[#1E0B60]/40 to-transparent p-5 text-white">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-violet-200">
                        Japanese Excellence
                      </p>
                      <p className="mt-1 text-sm font-medium text-white/95">
                        TPM &amp; TPS Breakthrough Leadership
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Overview + Faculty + CTAs */}
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                  Global Partners for End to End Business Solutions
                </p>
                <h2 className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
                  5-Day Intensive Workshop Followed By 5-Week Online Follow-Up Course
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
                  GCCI introduced for the 2nd time in history the latest insights
                  by Japanese concepts to learn the breakthrough strategical
                  skills to take off TPM advancement in the organization.
                </p>

                {/* Faculty Profile */}
                <div className="mt-7 rounded-2xl bg-[#EFE6FD]/60 border border-[#4712E3]/20 p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#4712E3] text-white">
                      <Award className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                        Faculty Profile
                      </p>
                      <p className="mt-1 text-lg font-bold text-slate-900">
                        Yuvaraj Sithaiyan
                      </p>
                      <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                        Special Award + Consistency Award + Excellence Awards
                        mentor across national and global manufacturing plants.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3 pt-4 border-t border-[#4712E3]/15">
                    {FACULTY_STATS.map((st) => (
                      <div key={st.label}>
                        <p className="text-lg sm:text-2xl font-extrabold text-[#4712E3]">
                          {st.value}
                        </p>
                        <p className="text-[11px] sm:text-xs font-medium text-slate-600">
                          {st.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLSe5rGZ6b-64oLPySbqbYj7aPTFooTgZ52d4OQFLEB32L8ULBA/viewform?usp=header"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4712E3] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4712E3]/25 transition-all hover:bg-[#3a0ec0] hover:scale-[1.02]"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                  <a
                    href="/training_program_1.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#4712E3] bg-white px-8 py-3.5 text-sm font-semibold text-[#4712E3] transition-all hover:bg-[#EFE6FD]"
                  >
                    <FileText className="size-4" />
                    <span>View Brochure</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Training Modules */}
          <div className="space-y-8">
            {MODULES.map((mod) => (
              <div
                key={mod.num}
                className="grid gap-6 lg:grid-cols-12 rounded-[28px] bg-white p-7 sm:p-10 shadow-sm border border-slate-200/80 items-start"
              >
                <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#4712E3] to-[#6B2CF5] p-6 sm:p-8 text-white shadow-lg shadow-[#4712E3]/15">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/75">
                    {mod.num}
                  </p>
                  <h3 className="mt-2 text-xl sm:text-2xl font-bold leading-snug">
                    {mod.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 space-y-3.5 lg:pl-4">
                  {mod.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-[#F8F9FC] p-4 transition-colors hover:border-[#4712E3]/35 hover:bg-white"
                    >
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#4712E3]" />
                      <span className="text-sm sm:text-base text-slate-700 leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
