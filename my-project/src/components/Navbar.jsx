import { useState, useEffect } from "react";

const Navbar = ({ onJoinClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "À propos",    href: "#about"   },
    { label: "Membres",     href: "#members" },
    { label: "Événements",  href: "#events"  },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0a3d6b] shadow-2xl" : "bg-[#0a3d6b]"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Brand */}
          <a href="#hero" className="flex items-center gap-3 no-underline">
            <div className="w-10 h-10 rounded-full bg-red-700 flex items-center justify-center text-white text-xs font-bold tracking-wide flex-shrink-0">
              FSBM
            </div>
            <span className="font-black text-lg uppercase tracking-widest text-white leading-none">
              Epik <span className="text-red-500">Leaders</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-white/70 hover:text-white text-sm font-semibold uppercase tracking-wider transition-colors no-underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={onJoinClick}
                className="bg-red-700 hover:bg-red-600 text-white text-sm font-bold uppercase tracking-wider px-5 py-2 rounded transition-colors cursor-pointer"
              >
                Rejoindre
              </button>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1 bg-transparent border-none cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-[#0a3d6b] border-t border-white/10 flex flex-col px-6 py-4 gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-white text-base font-semibold uppercase tracking-wider py-2 border-b border-white/5 no-underline"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setMenuOpen(false); onJoinClick(); }}
            className="bg-red-700 text-white font-bold uppercase tracking-wider py-3 rounded mt-2 cursor-pointer"
          >
            Rejoindre le club
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
