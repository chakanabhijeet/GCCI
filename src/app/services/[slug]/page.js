import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import AdvocacyTabs from "@/components/services/AdvocacyTabs";
import AutomationTabs from "@/components/services/AutomationTabs";
import MaintenanceIotTabs from "@/components/services/MaintenanceIotTabs";
import TpmSoftwareSection from "@/components/services/TpmSoftwareSection";
import { Check } from "lucide-react";
import { images } from "@/data/home";

const SERVICE_DETAILS = {
  "advocacy-assessment": {
    title: "Services",
    eyebrow: "Advocacy / Assessment / Capability Development / Recognition of Competitiveness",
    image: "/images/services/service_hero.webp",
    description:
      "Advocacy / Assessment / Capability Development / Recognition of Competitiveness",
    highlights: [],
  },
  "industry-automation": {
    title: "Services",
    eyebrow: "Liaison Global Expertise / Technology Support / Industry Automation",
    image: "/images/services/automation_hero.webp",
    description:
      "Liaison Global Expertise / Technology Support / Industry Automation",
    highlights: [],
  },
  "maintenance-it-iot-ai": {
    title: "Services",
    eyebrow: "Maintenance Software / IT Support / IoT / AI",
    image: "/images/services/service3.webp",
    description: "Maintenance Software / IT Support / IoT / AI",
    highlights: [],
  },
  "tpm-software": {
    title: "Services",
    eyebrow: "TPM Software - Subscription Based",
    image: "/images/services/service_hero_2.webp",
    description: "TPM Software - Subscription Based",
    highlights: [],
  },
};

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug] || {
    title: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    eyebrow: "GCCI Service",
    image: images.hero,
    description:
      "Tailored industrial consulting, automation, and digital transformation solutions from GCCI International LLP.",
    highlights: [
      "Global best-practice methodologies",
      "Certified domain experts and assessors",
      "Measurable operational excellence outcomes",
    ],
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow={service.eyebrow}
        title={service.title}
        crumbs={[
          "Services",
          slug === "advocacy-assessment"
            ? "Advocacy & Capability"
            : slug === "industry-automation"
              ? "Global Expertise & Automation"
              : slug === "maintenance-it-iot-ai"
                ? "Maintenance, IT, IoT & AI"
                : slug === "tpm-software"
                  ? "TPM Software (Subscription)"
                  : service.title,
        ]}
        description={service.description}
        image={service.image}
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        {slug === "advocacy-assessment" ? (
          <AdvocacyTabs />
        ) : slug === "industry-automation" ? (
          <AutomationTabs />
        ) : slug === "maintenance-it-iot-ai" ? (
          <MaintenanceIotTabs />
        ) : slug === "tpm-software" ? (
          <TpmSoftwareSection />
        ) : (
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[28px] bg-white shadow-sm border border-slate-200/80">
            <div className="relative aspect-[21/9] w-full overflow-hidden bg-slate-100">
              <img
                src={service.image}
                alt={service.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                KEY CAPABILITIES
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-900">
                What&rsquo;s Included
              </h2>
              <ul className="mt-8 space-y-4">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-base sm:text-lg text-slate-700"
                  >
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#4712E3] text-white">
                      <Check className="size-4" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-[#4712E3] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4712E3]/25 transition-all hover:bg-[#3a0ec0]"
                >
                  Request a Consultation &rarr;
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition-all hover:bg-slate-50"
                >
                  All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
        )}
      </section>
    </div>
  );
}
