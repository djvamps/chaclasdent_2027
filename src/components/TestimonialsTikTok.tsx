"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, X, ExternalLink } from "lucide-react";
import { TIKTOK_TESTIMONIALS, type TikTokTestimonial } from "@/data/clinic";

export function TestimonialsTikTok() {
  const [activeVideo, setActiveVideo] = useState<TikTokTestimonial | null>(
    null,
  );

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  return (
    <section id="testimonios" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-600 mb-2">
            Testimonios reales
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Historias en TikTok de nuestros pacientes
          </h2>
          <p className="text-slate-600 mt-3">
            Toca cualquier tarjeta para ver la experiencia completa sin
            ralentizar la página.
          </p>
        </div>

        {/* Carril táctil en móvil, grilla en escritorio */}
        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible">
          {TIKTOK_TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="min-w-[78%] sm:min-w-[46%] md:min-w-0 snap-start group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`Reproducir testimonio de ${item.patientName} en TikTok`}
                className="relative aspect-[9/16] w-full bg-slate-900 overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Image
                  src={item.thumbnail}
                  alt={`${item.patientName} - ${item.treatment}`}
                  fill
                  sizes="(max-width: 768px) 80vw, 33vw"
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 text-slate-900 backdrop-blur-sm">
                  {item.treatment}
                </span>

                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="font-semibold text-sm">{item.patientName}</p>
                  <p className="text-xs text-slate-200 line-clamp-2 mt-0.5">
                    “{item.quote}”
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Modal de reproducción */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Video de ${activeVideo.patientName}`}
        >
          <div
            className="relative w-full max-w-sm bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-white">
              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  {activeVideo.patientName}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {activeVideo.treatment}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Cerrar video"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[9/16] w-full bg-black">
              <iframe
                src={`https://www.tiktok.com/player/v1/${activeVideo.tiktokVideoId}?autoplay=1&rel=0`}
                title={`TikTok de ${activeVideo.patientName}`}
                className="w-full h-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-3 bg-slate-950 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-400">
                ¿No carga el reproductor?
              </span>
              <a
                href={activeVideo.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                Abrir en TikTok
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
