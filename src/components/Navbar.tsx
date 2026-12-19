"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";
import { useBooking } from "./BookingContext";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  return (
    <>
      <div className="bg-blue-600 text-white text-xs sm:text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={CLINIC_INFO.phoneHref}
              className="flex items-center gap-1.5 hover:text-blue-100 transition"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
            <a
              href={CLINIC_INFO.emailHref}
              className="flex items-center gap-1.5 hover:text-blue-100 transition"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{CLINIC_INFO.email}</span>
            </a>
            <span className="hidden md:flex items-center gap-1.5 text-blue-100">
              <MapPin className="w-3.5 h-3.5" />
              <span>{CLINIC_INFO.address}</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-xs font-medium">
            <span>{CLINIC_INFO.hours}</span>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center">
            <Image
              src="/chaclasdent_logo.svg"
              alt={CLINIC_INFO.name}
              width={220}
              height={48}
              priority
              className="h-11 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-blue-600 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={openBooking}
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition shadow-sm"
            >
              Agendar Cita
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <button
            className="md:hidden p-2 text-slate-700"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-700 hover:text-blue-600"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="w-full mt-2 bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Agendar Cita
            </button>
          </div>
        )}
      </header>
    </>
  );
}
