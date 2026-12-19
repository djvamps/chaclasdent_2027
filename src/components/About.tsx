import Image from "next/image";
import { Check, Star } from "lucide-react";
import { ABOUT_HIGHLIGHTS } from "@/data/clinic";

export function About() {
  return (
    <section id="about" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <Image
            src="/galeria/chaclasdent2.webp"
            alt="Consultorio ChaclasDent"
            width={900}
            height={600}
            priority
            className="rounded-2xl shadow-xl object-cover w-full h-[400px]"
          />
          <div className="absolute -bottom-6 -right-4 sm:right-6 bg-white p-5 rounded-xl shadow-lg border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
              <Star className="w-6 h-6 fill-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">15+ Años</p>
              <p className="text-xs text-slate-500">Transformando sonrisas</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Acerca de nosotros
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Cuidado dental de primer nivel enfocado en tu bienestar
          </h2>
          <p className="text-slate-600 leading-relaxed">
            En ChaclasDent combinamos odontología de precisión con un trato
            humano y cercano. Utilizamos escáneres 3D, radiografía digital de
            baja radiación y protocolos de mínima invasión para garantizar
            resultados duraderos.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
              >
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
