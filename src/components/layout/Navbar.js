"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, MapPin, Mail } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const links = navigation.filter((n) => !n.cta);
  const cta = navigation.find((n) => n.cta);

  const isActive = (item) =>
    item.children
      ? item.children.some((c) => pathname.startsWith(c.href))
      : item.href === "/"
        ? pathname === "/"
        : pathname.startsWith(item.href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/10 backdrop-blur-xl shadow-sm py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="GCCI Home">
            <div className="rounded-lg bg-white px-2.5 py-1 shadow-sm">
              <img
                src="/images/logo/new_logo_gcci-removebg-preview.png"
                alt="GCCI Logo"
                className="h-9 sm:h-10 w-auto object-contain"
              />
            </div>
          </Link>

          {/* Center: Kaizen-style Glassmorphic Pill Nav */}
          <nav
            className={`hidden lg:flex items-center gap-0.5 rounded-full px-3 py-1.5 backdrop-blur-xl border transition-all ${
              scrolled
                ? "bg-slate-900/45 border-white/25 text-white shadow-lg"
                : "bg-white/15 border-white/25 text-white"
            }`}
          >
            {links.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                      isActive(item)
                        ? "bg-white text-[#4B14E8] font-semibold"
                        : "text-white/95 hover:bg-white/15"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 opacity-80" />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-2.5 w-72 z-50">
                      <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl text-slate-800">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                              pathname === c.href
                                ? "bg-[#4B14E8]/10 text-[#4B14E8]"
                                : "hover:bg-slate-100 text-slate-700"
                            }`}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                    isActive(item)
                      ? "bg-white text-[#4B14E8] font-semibold"
                      : "text-white/95 hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
            {cta && (
              <Link
                href={cta.href}
                className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                  isActive(cta)
                    ? "bg-white text-[#4B14E8] font-semibold"
                    : "text-white/95 hover:bg-white/15"
                }`}
              >
                {cta.label}
              </Link>
            )}
          </nav>

          {/* Right: Location & Region Pills (Desktop) + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              aria-label="Our Locations"
              className={`hidden sm:inline-flex size-9 items-center justify-center rounded-full border text-white backdrop-blur-xl transition ${
                scrolled
                  ? "bg-slate-900/45 border-white/25 hover:bg-slate-900/65 shadow-lg"
                  : "bg-white/15 border-white/25 hover:bg-white/25"
              }`}
            >
              <MapPin className="size-4" />
            </Link>
            <span
              className={`hidden sm:inline-flex items-center gap-1 rounded-full border px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xl ${
                scrolled
                  ? "bg-slate-900/45 border-white/25 shadow-lg"
                  : "bg-white/15 border-white/25"
              }`}
            >
              EN
            </span>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden rounded-full border p-2 text-white backdrop-blur-xl transition ${
                scrolled
                  ? "bg-slate-900/45 border-white/25 hover:bg-slate-900/65 shadow-lg"
                  : "bg-white/15 border-white/25 hover:bg-white/25"
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fade-up lg:hidden absolute top-full left-0 right-0 max-h-[82vh] overflow-y-auto bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-2xl px-6 py-6 space-y-2.5 text-slate-900">
            {links.map((item) =>
              item.children ? (
                <div key={item.label} className="border-b border-slate-100 pb-2">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileDropdown(
                        mobileDropdown === item.label ? null : item.label
                      )
                    }
                    className="flex w-full items-center justify-between py-2.5 text-base font-semibold text-slate-800"
                  >
                    {item.label}
                    <ChevronDown
                      className={`size-4 transition-transform ${
                        mobileDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileDropdown === item.label && (
                    <div className="pl-3 space-y-1 pb-2">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                            pathname === c.href
                              ? "bg-[#4B14E8]/10 text-[#4B14E8]"
                              : "text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2.5 text-base font-semibold border-b border-slate-100 ${
                    isActive(item) ? "text-[#4B14E8]" : "text-slate-800"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
            {cta && (
              <div className="pt-3">
                <Link
                  href={cta.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center rounded-full bg-[#4B14E8] px-5 py-3 text-sm font-semibold text-white"
                >
                  {cta.label}
                </Link>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Floating Bottom-Right Contact Us Pill (like Kaizen.com) */}
      <Link
        href="/contact"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#4B14E8] px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-xl shadow-[#4B14E8]/35 transition-all hover:bg-[#3c0ec4] hover:scale-105"
      >
        <span>Contact Us</span>
        <Mail className="size-4" />
      </Link>
    </>
  );
}
