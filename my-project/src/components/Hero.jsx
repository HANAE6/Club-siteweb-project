const Hero = ({ onJoinClick }) => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 relative overflow-hidden"
    >
      {/* ── BACKGROUND PHOTO ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/club-photo.jpg')" }}
      />
      {/* Dark blue overlay on top of photo */}
      <div className="absolute inset-0 bg-[#0a3d6b]/80" />

      {/* decorative blobs */}
      <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-red-700/10 pointer-events-none z-10" />
      <div className="absolute -bottom-28 -left-24 w-[500px] h-[500px] rounded-full bg-blue-600/10 pointer-events-none z-10" />

      

      {/* Title */}
      <h1
        className="text-white font-black uppercase leading-none tracking-wider z-10"
        style={{ fontSize: "clamp(52px, 10vw, 100px)" }}
      >
        Epik<br />
        <span className="text-red-500">Leaders</span>
      </h1>

      <p className="text-white/60 uppercase tracking-[4px] text-sm mt-4 font-light z-10">
        Faculté des Sciences Ben M'Sik · Casablanca
      </p>

      <p className="max-w-lg mt-6 text-white/70 text-lg leading-relaxed font-light z-10">
        Un espace d'excellence, de leadership et d'innovation au cœur de l'université.
        Rejoignez une communauté d'étudiants ambitieux qui façonnent l'avenir.
      </p>

      <div className="flex flex-wrap gap-4 mt-10 justify-center z-10">
        <button
          onClick={onJoinClick}
          className="bg-red-700 hover:bg-red-600 text-white font-black uppercase tracking-wider px-10 py-4 rounded-md transition-all hover:-translate-y-1 cursor-pointer text-base"
        >
          Rejoindre le club
        </button>
       
        <a
          href="#about"
          className="border-2 border-white/30 hover:border-white text-white font-bold uppercase tracking-wider px-10 py-4 rounded-md transition-all hover:-translate-y-1 text-base no-underline"
        >
          Découvrir
        </a>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 z-10">
        <span className="text-white text-[10px] uppercase tracking-[3px]">Défiler</span>
        <div className="w-5 h-5 border-r-2 border-b-2 border-white rotate-45 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;


