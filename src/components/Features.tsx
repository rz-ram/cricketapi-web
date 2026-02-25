const features = [
  {
    icon: "⚡",
    title: "Real-Time Scores",
    description:
      "Ball-by-ball live updates with sub-second latency. Never miss a wicket or boundary.",
  },
  {
    icon: "📊",
    title: "Deep Player Stats",
    description:
      "Career averages, recent form, head-to-head records, and historical performance data.",
  },
  {
    icon: "🏆",
    title: "All Competitions",
    description:
      "IPL, Test, ODI, T20I, BBL, PSL, The Hundred — every major tournament covered.",
  },
  {
    icon: "🔒",
    title: "Secure & Reliable",
    description:
      "API key authentication, rate limiting, and 99.9% uptime SLA backed by enterprise infrastructure.",
  },
  {
    icon: "📅",
    title: "Fixtures & Results",
    description:
      "Upcoming fixtures, squad announcements, toss results, and historical match archives.",
  },
  {
    icon: "🌐",
    title: "Global Rankings",
    description:
      "ICC rankings for Test, ODI, and T20 — updated after every match.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Everything you need to build
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            One API. Every piece of cricket data you could ever need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white/5 border border-white/5 rounded-2xl p-6 hover:border-emerald-500/20 hover:bg-white/8 transition-all group"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-emerald-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
