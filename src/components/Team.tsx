import { TEAM } from "@/data/clinic";

export function Team() {
  return (
    <section
      id="especialistas"
      className="py-20 bg-slate-50 border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Equipo Médico
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Conoce a nuestros especialistas
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((doc) => (
            <div
              key={doc.name}
              className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition"
            >
              <img
                src={doc.img}
                alt={doc.name}
                className="w-full h-72 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                <p className="text-sm text-blue-600 font-medium mt-1">
                  {doc.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
