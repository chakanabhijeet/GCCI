import PageHeader from "@/components/common/PageHeader";
import AboutCta from "@/components/about/AboutCta";
import { Calendar } from "lucide-react";

const NEWS_ITEMS = [
  {
    date: "June 09, 2025",
    title: "GCCI Launches Cloud-Based TPM Software (Subscription Model)",
    summary:
      "GCCI has introduced a next-generation TPM Digital Platform covering all eight TPM pillars with real-time dashboards, mobile app connectivity, and cloud-based analytics.",
    image: "/images/news/news_hero.webp",
    href: "/services/tpm-software",
  },
  {
    date: "Aug 22, 2020",
    title: "New Partnership for Global Industrial Technology Integration",
    summary:
      "GCCI has established collaborative channels with international OEMs and technology experts for automation and smart manufacturing solutions.",
    image: "/images/news/img_4.webp",
    href: "/services/industry-automation",
  },
  {
    date: "Aug 20, 2020",
    title: "Successful Commissioning of Vision Inspection System",
    summary:
      "GCCI recently supported the design and implementation of an AI-driven vision inspection solution for steel tube and strip processing lines, enabling 100% surface defect detection and automated quality control.",
    image: "/images/news/img_9.webp",
    href: "/services/industry-automation",
  },
  {
    date: "Aug 20, 2020",
    title: "Custom SPM (Special Purpose Machine) Development Completed",
    summary:
      "Our engineering team successfully coordinated the development of tailor-made SPMs for assembly and machining applications, improving cycle time, safety, and productivity at multiple client plants.",
    image: "/images/news/img_13.webp",
    href: "/services/industry-automation",
  },
  {
    date: "Aug 20, 2020",
    title: "GCCI Expands IoT & AI Offerings for Predictive Maintenance",
    summary:
      "GCCI now provides IoT-based sensor integration for critical machines along with AI/ML predictive maintenance models that help clients prevent breakdowns and optimize equipment reliability.",
    image: "/images/news/img_11.webp",
    href: "/services/maintenance-it-iot-ai",
  },
  {
    date: "Aug 20, 2020",
    title: "New Consulting Assignments in TPM, Lean & Business Excellence",
    summary:
      "GCCI has initiated new consulting projects across India covering: TPM Pillar Deployment, Lean Manufacturing, TQM & QC Tools Training, and Business Excellence Frameworks. This expansion reflects growing trust in GCCI's expertise.",
    image: "/images/news/img_14.webp",
    href: "/services/advocacy-assessment",
  },
  {
    date: "Aug 20, 2020",
    title: "GCCI's Maintenance Software Rollout at Multiple Plants",
    summary:
      "Our CMMS-based Maintenance Management Software has been successfully implemented in several factories, enabling digital maintenance scheduling, spares control, and OEE tracking.",
    image: "/images/news/img_24.webp",
    href: "/services/maintenance-it-iot-ai",
  },
  {
    date: "Aug 20, 2020",
    title: "New R&D Initiative for Steel Tube & Strip Mill Solutions",
    summary:
      "GCCI is developing advanced solutions for steel tube and strip mill equipment, including integration support for NDT systems and smart processing lines.",
    image: "/images/news/img_25.webp",
    href: "/services/industry-automation",
  },
  {
    date: "Aug 20, 2020",
    title: "Global Experts Conduct Capability Development Sessions",
    summary:
      "GCCI hosted international experts for hands-on capability development programs focusing on Smart Manufacturing, Digital Transformation, Industry 4.0, and Advanced Equipment Technology. Participants from multiple sectors joined these sessions.",
    image: "/images/news/img_26.webp",
    href: "/services/advocacy-assessment",
  },
];

export const metadata = {
  title: "News",
  description:
    "Latest news, announcements, and milestones from GCCI International LLP.",
};

export default function NewsPage() {
  const [featured, ...rest] = NEWS_ITEMS;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="Updates & Announcements"
        title="News & Milestones"
        crumbs={["News"]}
        description="Learning from Japanese excellence to drive global growth and continuous improvement."
        image="/images/news/img_23.webp"
        imagePosition="object-center"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Featured Latest News */}
          <article className="group cursor-pointer grid overflow-hidden rounded-[24px] border border-[#4712E3]/20 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#4712E3] hover:shadow-xl lg:grid-cols-12">
            <div className="p-7 sm:p-10 lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                <Calendar className="size-3.5" />
                <span>{featured.date}</span>
                <span className="ml-2 rounded-full bg-[#EFE6FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#4712E3]">
                  Latest
                </span>
              </div>
              <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900 group-hover:text-[#4712E3] transition-colors">
                {featured.title}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                {featured.summary}
              </p>
            </div>

            <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-5 overflow-hidden bg-slate-100">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </article>

          {/* All Other News Items */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((item) => (
              <article
                key={item.title}
                className="group cursor-pointer flex flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#4712E3]/40 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4712E3]">
                      <Calendar className="size-3.5" />
                      <span>{item.date}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-slate-900 leading-snug group-hover:text-[#4712E3] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AboutCta />
    </div>
  );
}
