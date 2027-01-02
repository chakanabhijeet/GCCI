import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { ArrowUpRight, Cpu, Layers, ShieldCheck, Activity } from "lucide-react";
import { images } from "@/data/home";

const SERVICES = [
  {
    slug: "advocacy-assessment",
    icon: ShieldCheck,
    eyebrow: "01 / ADVOCACY & CAPABILITY",
    title: "Advocacy & Capability Development",
    image: "/images/services/service_hero.webp",
    description:
      "Operational excellence, TPM Health Check-ups, maturity assessments, and structured learning inspired by Japanese management gurus.",
  },
  {
    slug: "industry-automation",
    icon: Cpu,
    eyebrow: "02 / AUTOMATION & VISION",
    title: "Global Expertise & Industry Automation",
    image: "/images/services/automation_hero.webp",
    description:
      "Custom Special Purpose Machines (SPMs), smart manufacturing integration, and AI-driven vision inspection for 100% surface defect detection.",
  },
  {
    slug: "maintenance-it-iot-ai",
    icon: Activity,
    eyebrow: "03 / PREDICTIVE & IOT",
    title: "Maintenance Software, IT, IoT & AI",
    image: "/images/services/service3.webp",
    description:
      "CMMS, preventive maintenance scheduling, spare parts inventory tracking, IoT sensor telemetry, and AI/ML predictive maintenance.",
  },
  {
    slug: "tpm-software",
    icon: Layers,
    eyebrow: "04 / DIGITAL PLATFORM",
    title: "TPM Software (Subscription)",
    image: "/images/services/service_hero_2.webp",
    description:
      "Cloud-based digital platform covering all 8 TPM pillars—Autonomous Maintenance, Planned Maintenance, Quality, and Kobetsu Kaizen—with mobile app support.",
  },
];

export const metadata = {
  title: "Services",
  description:
    "Explore GCCI International LLP services: TPM consulting, industrial automation, IoT/AI predictive maintenance, and cloud-based TPM software.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="What We Do"
        title="End-to-End Industrial Transformation"
        crumbs={["Services"]}
        description="Structured lean consulting, industrial automation, and digital TPM platforms tailored for modern manufacturing."
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group overflow-hidden rounded-[24px] bg-white shadow-sm border border-slate-200/80 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                        {s.eyebrow}
                      </span>
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#4712E3]/10 text-[#4712E3] transition-colors group-hover:bg-[#4712E3] group-hover:text-white">
                        <s.icon className="size-5" />
                      </span>
                    </div>
                    <h2 className="mt-4 text-2xl font-semibold text-slate-900 group-hover:text-[#4712E3] transition-colors">
                      {s.title}
                    </h2>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                      {s.description}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#4712E3]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
