import Link from "next/link";
import { tagline } from "@/data/about";

export default function AboutCta() {
  return (
    <section className="py-16 sm:py-20 bg-white text-slate-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 rounded-[28px] bg-[#F8F9FC] border border-slate-200/80 overflow-hidden p-6 sm:p-10">
          <div className="lg:col-span-6 overflow-hidden rounded-[20px] bg-slate-100">
            <img
              src="/images/news/img_12.webp"
              alt="Global Corporate Council India"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <p className="text-xs font-bold uppercase tracking-widest text-[#4712E3]">
              Global Corporate Council India
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold italic text-slate-900">
              &ldquo;{tagline}&rdquo;
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              Have a question or project in mind? We&rsquo;d love to hear from
              you! Reach out to our team. We&rsquo;re here to turn your ideas
              into meaningful outcomes.
            </p>
            <div className="mt-7">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#4712E3] px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4712E3]/25 transition-all hover:bg-[#3a0ec0] hover:scale-[1.02]"
              >
                Get In Touch &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
