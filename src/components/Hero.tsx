"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { CLINIC_INFO, HERO_AVATARS } from "@/data/clinic";
import { useBooking } from "./BookingContext";

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section
      id="inicio"
      className="relative pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/galeria/chaclasden1.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 65%" }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
            radial-gradient(ellipse 68% 52% at 50% 48%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.45) 65%, rgba(255,255,255,0.18) 100%),
           linear-gradient(to bottom, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.12) 55%, rgba(255,255,255,0.78) 100%)
          `,
          }}
        />
      </div>

      <div
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{ zIndex: 10 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 mb-8"
        >
          <div className="flex -space-x-2">
            {HERO_AVATARS.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Paciente"
                className="w-6 h-6 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <span className="text-xs sm:text-sm font-medium text-slate-600">
            Con la confianza de más de{" "}
            <strong className="text-slate-900">
              {CLINIC_INFO.patientCount}
            </strong>{" "}
            pacientes
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.1]"
        >
          Donde la experiencia se une a tu{" "}
          <span className="text-blue-600">sonrisa</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto"
        >
          Atención dental avanzada y tratamientos sin dolor con especialistas
          experimentados en un entorno moderno diseñado para tu tranquilidad.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={openBooking}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-7 py-3.5 rounded-xl transition shadow-lg shadow-blue-600/20"
          >
            Empezar
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#servicios"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold px-7 py-3.5 rounded-xl transition"
          >
            Ver Servicios
          </a>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm text-slate-600">
          {[
            "Tratamientos sin dolor",
            "Tecnología avanzada",
            "Expertos de confianza",
          ].map((label) => (
            <span key={label} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-blue-600" />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
