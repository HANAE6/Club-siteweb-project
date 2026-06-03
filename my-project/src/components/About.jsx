import { stats } from "../data/clubData";

const About = () => {
  const borderColors = [
    "border-t-blue-700",
    "border-t-red-700",
    "border-t-red-700",
    "border-t-blue-700",
  ];

  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

        {/* Text */}
        <div>
          <p className="text-red-700 text-xs font-semibold uppercase tracking-[3px] mb-2">
            Qui sommes-nous ?
          </p>
          <h2 className="text-[#0a3d6b] font-black uppercase text-5xl leading-none mb-4">
            Notre Club
          </h2>
          <div className="w-14 h-1 bg-red-700 rounded mb-8" />
          <p className="text-gray-500 text-base leading-relaxed mb-5">
            Epik Leaders FSBM est un club universitaire dynamique dédié au développement
            personnel et professionnel des étudiants de la Faculté des Sciences Ben M'Sik,
            Université Hassan II de Casablanca.
          </p>
          <p className="text-gray-500 text-base leading-relaxed mb-5">
            Notre mission est de former la prochaine génération de leaders marocains à travers
            des workshops, des conférences, des compétitions et des événements de networking
            de haut niveau.
          </p>
          <p className="text-gray-500 text-base leading-relaxed">
            Nous croyons en la force du collectif : chaque membre apporte sa vision unique
            pour construire ensemble un impact durable sur notre campus et au-delà.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-5">
          {stats.map((s, i) => (
            <div
              key={i}
              className={`bg-[#dce1e8] rounded-xl p-6 border-t-4 ${borderColors[i]} transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="text-[#0a3d6b] font-black text-5xl leading-none">{s.num}</div>
              <div className="text-gray-400 text-xs font-semibold uppercase tracking-widest mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;
