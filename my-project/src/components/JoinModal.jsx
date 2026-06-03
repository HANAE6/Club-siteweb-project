import { useState } from "react";

const JoinModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ fname: "", lname: "", email: "", filiere: "", pole: "" });

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.fname || !form.lname || !form.email) {
      alert("Merci de remplir les champs obligatoires (Prénom, Nom, Email).");
      return;
    }
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => setSubmitted(false), 300);
    setForm({ fname: "", lname: "", email: "", filiere: "", pole: "" });
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-5 bg-black/60 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="bg-white rounded-2xl p-10 max-w-md w-full relative shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 text-xl cursor-pointer bg-transparent border-none"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
              ✓
            </div>
            <h3 className="text-[#0a3d6b] font-black uppercase text-2xl mb-3">
              Candidature envoyée !
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Merci <strong>{form.fname}</strong> ! Notre équipe va examiner ta candidature
              et te recontactera rapidement. Bienvenue dans la famille Epik Leaders 🎉
            </p>
            <button
              onClick={handleClose}
              className="mt-8 w-full bg-red-700 hover:bg-red-600 text-white font-black uppercase tracking-wider py-3 rounded-lg cursor-pointer text-base transition-colors"
            >
              Fermer
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-[#0a3d6b] font-black uppercase text-3xl mb-2">
              Rejoindre le Club
            </h2>
            <p className="text-gray-400 text-sm mb-7 leading-relaxed">
              Remplis ce formulaire et notre équipe te contactera très bientôt !
            </p>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-bold text-[#0a3d6b] uppercase tracking-wide mb-1.5">Prénom *</label>
                <input
                  name="fname" value={form.fname} onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-700 transition-colors"
                  placeholder="Ton prénom"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0a3d6b] uppercase tracking-wide mb-1.5">Nom *</label>
                <input
                  name="lname" value={form.lname} onChange={handleChange}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-700 transition-colors"
                  placeholder="Ton nom"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-[#0a3d6b] uppercase tracking-wide mb-1.5">Email *</label>
              <input
                name="email" value={form.email} onChange={handleChange} type="email"
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-700 transition-colors"
                placeholder="prenom.nom@etu.univh2c.ma"
              />
            </div>

            <div className="mb-4">
              <label className="block text-xs font-bold text-[#0a3d6b] uppercase tracking-wide mb-1.5">Filière / Niveau</label>
              <input
                name="filiere" value={form.filiere} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-700 transition-colors"
                placeholder="Ex : SMI S4"
              />
            </div>

            <div className="mb-6">
              <label className="block text-xs font-bold text-[#0a3d6b] uppercase tracking-wide mb-1.5">Pôle d'intérêt</label>
              <select
                name="pole" value={form.pole} onChange={handleChange}
                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:border-blue-700 transition-colors bg-white"
              >
                <option value="">-- Choisir un pôle --</option>
                <option>Marketing & Communication</option>
                <option>Ressources Humaines</option>
                <option>Sponsoring & Partenariats</option>
                <option>Événementiel</option>
                <option>Informatique & Technique</option>
              </select>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-red-700 hover:bg-red-600 text-white font-black uppercase tracking-wider py-3 rounded-lg cursor-pointer text-base transition-colors"
            >
              Envoyer ma candidature →
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default JoinModal;
