const Footer = ({ onJoinClick }) => (
  <footer className="bg-[#0d1b2a] text-white/60 pt-14 pb-8 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 pb-10 border-b border-white/10">

      {/* Brand */}
      <div>
        <h3 className="text-white font-black uppercase text-2xl tracking-wider mb-1">
          Epik <span className="text-red-500">Leaders</span> FSBM
        </h3>
        <p className="text-sm leading-relaxed mt-4 max-w-xs">
          Club universitaire dédié au leadership, à l'entrepreneuriat et au développement
          personnel des étudiants de la Faculté des Sciences Ben M'Sik.
        </p>
      </div>

      {/* Navigation */}
      <div>
        <h4 className="text-white text-xs font-semibold uppercase tracking-[2px] mb-5">Navigation</h4>
        <ul className="list-none space-y-3">
          {[
            ["À propos",    "#about"],
            ["Membres",     "#members"],
            ["Événements",  "#events"],
    
            
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-white/50 hover:text-white text-sm transition-colors no-underline">
                {label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={onJoinClick}
              className="text-white/50 hover:text-white text-sm transition-colors bg-transparent border-none cursor-pointer p-0"
            >
              Rejoindre le club
            </button>
          </li>
        </ul>
      </div>

      {/* Contact */}
      <div>
        <h4 className="text-white text-xs font-semibold uppercase tracking-[2px] mb-5  ">Contact</h4>
        <ul className="list-none space-y-3 text-sm">
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-white/40">✉</span>
            epikleadersfsbm@gmail.com
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-white/40">📍</span>
            Faculté des Sciences Ben M'Sik, Casablanca
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-0.5 text-white/40">@</span>
            Instagram: @epikleaders_fsbm
          </li>
        </ul>
      </div>
    </div>

    <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-2 mt-6 text-xs text-white/30">
      <span>© 2025–2026 <strong className="text-red-500">Epik Leaders FSBM</strong> · Tous droits réservés</span>
      <span>Université Hassan II · Casablanca</span>
    </div>
  </footer>
);

export default Footer;
