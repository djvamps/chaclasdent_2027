import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { CLINIC_INFO, NAV_LINKS } from "@/data/clinic";

export function Footer() {
  return (
    <footer id="contacto" className="bg-slate-950 text-slate-300 py-14 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-10">
        <div>
          <div className="mb-4">
            <div className="mb-4">
              <Image
                src="/chaclasdent_logo_2.svg"
                alt={CLINIC_INFO.name}
                width={200}
                height={44}
                className="h-9 w-auto object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Odontología moderna enfocada en brindarte una experiencia cómoda,
            transparente y sin dolor.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Enlaces</h4>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.filter((l) => l.href !== "#contacto").map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white transition">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contacto</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-500" />
              {CLINIC_INFO.phone}
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-500" />
              {CLINIC_INFO.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500" />
              {CLINIC_INFO.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} ChaclasDent. Todos los derechos reservados.
      </div>
    </footer>
  );
}
