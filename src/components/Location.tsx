import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO } from "@/data/clinic";

export function Location() {
  return (
    <section
      id="ubicacion"
      className="py-20 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Encuéntranos
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Nuestra Ubicación
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Visítanos en nuestra clínica principal o agenda tu cita antes de
            venir.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          <div className="lg:col-span-2 bg-slate-50 border border-slate-100 rounded-2xl p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Dirección
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Horario de atención
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {CLINIC_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Teléfono</h3>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-sm text-slate-600 hover:text-blue-600 transition mt-1 block"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Correo</h3>
                  <a
                    href={CLINIC_INFO.emailHref}
                    className="text-sm text-slate-600 hover:text-blue-600 transition mt-1 block"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <a
              href={CLINIC_INFO.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 rounded-xl transition"
            >
              Abrir en Google Maps
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="relative lg:col-span-3 min-w-0 w-full h-[260px] sm:h-[420px] lg:h-auto lg:min-h-[420px] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
            <iframe
              src={CLINIC_INFO.mapEmbedUrl}
              className="absolute inset-0 h-full w-full border-0 pointer-events-none lg:pointer-events-auto"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de dentcare"
            />

            {/* Solo móvil: al tocar el mapa abre Google Maps */}
            <a
              href={CLINIC_INFO.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir ubicación en Google Maps"
              className="absolute inset-0 lg:hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
