import { members } from "../data/clubData";

const badgeStyles = {
  president: "bg-red-100 text-red-700",
  vp:        "bg-blue-100 text-blue-700",
  assistant: "bg-gray-100 text-gray-500",
};

const avatarStyles = {
  president: "bg-red-100 text-red-700",
  vp:        "bg-blue-100 text-blue-700",
  assistant: "bg-gray-100 text-gray-500",
};

const topBorder = {
  president: "border-t-red-700 border-t-[6px]",
  vp:        "border-t-blue-700 border-t-4",
  assistant: "border-t-gray-300 border-t-4",
};

const MemberCard = ({ member }) => (
  <div
    className={`bg-white rounded-2xl border border-black/5 px-5 py-7 text-center border-t-4 ${topBorder[member.type]} transition-all duration-200 hover:-translate-y-2 hover:shadow-xl group`}
  >
    <div
      className={`w-16 h-16 rounded-full ${avatarStyles[member.type]} flex items-center justify-center mx-auto mb-4 font-black text-xl border-4 border-transparent group-hover:border-current transition-all ${
        member.type === "president" ? "w-20 h-20 text-2xl" : ""
      }`}
    >
      {member.initials}
    </div>
    <div className="text-[#0a3d6b] font-black uppercase text-base tracking-wide leading-tight mb-1">
      {member.name}
    </div>
    <div className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-3">
      {member.role}
    </div>
    <span className={`inline-block text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${badgeStyles[member.type]}`}>
      {member.type === "president" ? "Présidente" : member.type === "vp" ? "VP" : "Assistante"}
    </span>
  </div>
);

const Members = () => (
  <section id="members" className="py-24 px-6 bg-[#f5f8fc]">
    <div className="max-w-6xl mx-auto">
      <p className="text-red-700 text-xs font-semibold uppercase tracking-[3px] mb-2">
        L'équipe
      </p>
      <h2 className="text-[#0a3d6b] font-black uppercase text-5xl leading-none mb-4">
        Bureau Exécutif
      </h2>
      <div className="w-14 h-1 bg-red-700 rounded mb-10" />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {members.map((m) => (
          <MemberCard key={m.id} member={m} />
        ))}
      </div>
    </div>
  </section>
);

export default Members;
