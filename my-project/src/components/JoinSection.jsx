const JoinSection = ({ onJoinClick }) => (
  <section
    id="join"
    className="py-28 px-6 text-center relative overflow-hidden"
    style={{ background: "linear-gradient(135deg, #0a3d6b, #0d2f55)" }}
  >
    <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-red-700/8 pointer-events-none" />
    <div className="relative z-10">
      <p className="text-red-400 text-xs font-semibold uppercase tracking-[3px] mb-2">
        Passe à l'action
      </p>
      <h2 className="text-white font-black uppercase text-5xl leading-none mb-4">
        Rejoins-nous
      </h2>
      <div className="w-14 h-1 bg-red-600 rounded mx-auto mb-7" />
      <p className="max-w-md mx-auto text-white/60 text-lg leading-relaxed mb-10">
        Tu es étudiant(e) à la FSBM et tu veux faire la différence ?<br />
        Intègre Epik Leaders et développe ton potentiel.
      </p>
      <button
        onClick={onJoinClick}
        className="bg-red-700 hover:bg-red-600 text-white font-black uppercase tracking-wider px-12 py-4 rounded-md text-base transition-all hover:-translate-y-1 cursor-pointer"
      >
        Rejoindre le Club
      </button>
    </div>
  </section>
);

export default JoinSection;
