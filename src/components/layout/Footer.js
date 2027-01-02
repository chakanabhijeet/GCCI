"use client";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative bg-[#4712E3] text-white pt-20 sm:pt-24 pb-10"
      style={{
        clipPath: "polygon(180px 0, 100% 0, 100% 100%, 0 100%, 0 64px)",
      }}
    >
      {/* 3D Folded Corner Flap */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-[64px] w-[180px] bg-gradient-to-br from-[#220773] via-[#340B9C] to-[#5B24F5] shadow-[8px_8px_20px_rgba(15,5,55,0.35)]"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Stay updated + Subscribe pill */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-12 border-b border-white/20">
          <div>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              Stay updated
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Connect with GCCI International LLP for industry insights, TPM
              updates, and news alerts.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#4712E3] shadow-lg transition hover:bg-slate-100"
          >
            <span>Subscribe</span>
            <Mail className="size-4" />
          </Link>
        </div>

        {/* Main Footer Grid: Brand + Services + Company + Contact */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 border-b border-white/20 text-sm">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <div className="inline-block rounded-lg bg-white px-3 py-1.5 shadow-md">
                <img
                  src="/images/logo/new_logo_gcci-removebg-preview.png"
                  alt="GCCI Logo"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-white/85 max-w-sm">
              Founded in 2017 with a vision of delivering end-to-end solutions
              through global expertise, GCCI has evolved into a multifaceted
              enterprise. In 2023, we expanded and rebranded as GCCI
              International LLP
            </p>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li>
                <Link
                  href="/services/advocacy-assessment"
                  className="hover:text-white transition-colors"
                >
                  Advocacy / Assessment / Capability Development / Recognition of
                  Competitiveness
                </Link>
              </li>
              <li>
                <Link
                  href="/services/industry-automation"
                  className="hover:text-white transition-colors"
                >
                  Liaison Global Expertise Technology Support / Industry
                  Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/maintenance-it-iot-ai"
                  className="hover:text-white transition-colors"
                >
                  Maintenance Software / Support IT / IoT / AI
                </Link>
              </li>
              <li>
                <Link
                  href="/services/tpm-software"
                  className="hover:text-white transition-colors"
                >
                  TPM Software (Subscription Model)
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-white/80">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/activity" className="hover:text-white transition-colors">
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  News
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Our Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/90 mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="size-4 shrink-0 mt-1 text-white/90" />
                <span>
                  Shop No. LG-K-02, S. No. 588/2B, Raviraj Cru Premises,
                  Bibwewadi, Market Yard, Pune, Maharashtra, India.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-white/90" />
                <a
                  href="tel:+917620121069"
                  className="hover:text-white transition-colors"
                >
                  +91 76201 21069
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="size-4 shrink-0 text-white/90" />
                <a
                  href="mailto:gcci-enquiry@gcc-india.com"
                  className="hover:text-white transition-colors break-all"
                >
                  gcci-enquiry@gcc-india.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75 text-center sm:text-left">
          <p>&copy; 2025 Global Corporate Council India. All Rights Reserved</p>
          <a
            href="https://qirotec.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Developed by Qiro Tech Innovation Pvt. Ltd.
          </a>
        </div>
      </div>
    </footer>
  );
}
