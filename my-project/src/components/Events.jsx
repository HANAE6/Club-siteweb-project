import { events } from "../data/clubData";

const tagClasses = {
  workshop:    "bg-blue-100 text-blue-700",
  conference:  "bg-red-100 text-red-700",
  networking:  "bg-green-100 text-green-700",
  competition: "bg-orange-100 text-orange-700",
};

const borderClasses = [
  "border-l-blue-700",
  "border-l-red-700",
  "border-l-blue-700",
  "border-l-red-700",
];

const EventItem = ({ event, index }) => (
  <div
    className={`grid grid-cols-[80px_1fr_auto] gap-6 items-center bg-[#f5f8fc] rounded-xl px-7 py-6 border-l-4 ${borderClasses[index % 2]} transition-all duration-200 hover:translate-x-2 hover:shadow-lg`}
  >
    {/* Date badge */}
    <div className="bg-[#0a3d6b] text-white rounded-xl py-3 px-2 text-center min-w-[68px]">
      <span className="block font-black text-3xl leading-none">{event.day}</span>
      <span className="block text-[10px] font-semibold uppercase tracking-[2px] opacity-70 mt-1">{event.month}</span>
    </div>

    {/* Info */}
    <div>
      <h3 className="text-[#0a3d6b] font-black uppercase text-xl leading-tight mb-1">
        {event.title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed">{event.desc}</p>
    </div>

    {/* Tag — hidden on mobile */}
    <span className={`hidden sm:inline-block text-[11px] font-bold uppercase tracking-wide px-3 py-1.5 rounded-full ${tagClasses[event.tagStyle]}`}>
      {event.tag}
    </span>
  </div>
);

const Events = () => (
  <section id="events" className="py-24 px-6 bg-white">
    <div className="max-w-6xl mx-auto">
      <p className="text-red-700 text-xs font-semibold uppercase tracking-[3px] mb-2">
        Agenda
      </p>
      <h2 className="text-[#0a3d6b] font-black uppercase text-5xl leading-none mb-4">
        Événements
      </h2>
      <div className="w-14 h-1 bg-red-700 rounded mb-10" />

      <div className="flex flex-col gap-5">
        {events.map((e, i) => (
          <EventItem key={e.id} event={e} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default Events;
