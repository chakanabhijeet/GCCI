import PageHeader from "@/components/common/PageHeader";
import ContactForm from "@/components/contact/ContactForm";
import { MapPin, Phone, Mail } from "lucide-react";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in Touch with the GCCI Team for Expert Guidance and Support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PageHeader
        eyebrow="Start a Conversation"
        title="Contact Us"
        crumbs={["Contact Us"]}
        description="Get in Touch with the GCCI Team for Expert Guidance and Support"
        image="/images/contact/contact_hero.webp"
        imagePosition="object-[center_65%]"
      />

      <section className="py-16 sm:py-24 bg-[#F8F9FC]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid gap-10 lg:grid-cols-12 rounded-[28px] bg-white p-7 sm:p-12 shadow-sm border border-slate-200/80">
            {/* Left: Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
                  Start a Conversation
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
                  Let&rsquo;s Create Your{" "}
                  <span className="text-[#4712E3]">Masterpiece</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Whether you have a distinct vision or need guidance
                  discovering your style, our team is ready to assist.
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE6FD] text-[#4712E3]">
                    <MapPin className="size-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                      Shop No. LG-K-02, S. No. 588/2B, Raviraj Cru Premises,
                      Bibwewadi, Market Yard, Pune, Maharashtra, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE6FD] text-[#4712E3]">
                    <Phone className="size-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Phone
                    </p>
                    <a
                      href="tel:+917620121069"
                      className="mt-1 block text-sm font-semibold text-slate-900 hover:text-[#4712E3] transition-colors"
                    >
                      +91 76201 21069
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE6FD] text-[#4712E3]">
                    <Mail className="size-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      Email
                    </p>
                    <a
                      href="mailto:gcci-enquiry@gcc-india.com"
                      className="mt-1 block text-sm font-semibold text-slate-900 hover:text-[#4712E3] transition-colors break-all"
                    >
                      gcci-enquiry@gcc-india.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-slate-100">
              <ContactForm />
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="overflow-hidden rounded-[24px] border border-slate-200/80 bg-white p-2 shadow-sm">
            <iframe
              title="GCCI Pune Office Location"
              src="https://www.google.com/maps?q=Raviraj+Cru+Premises,+Bibwewadi,+Market+Yard,+Pune,+Maharashtra,+India&output=embed"
              width="100%"
              height="420"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[18px]"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
