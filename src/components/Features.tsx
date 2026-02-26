const features = [
  {
    title: "Real-time scores",
    description:
      "Ball-by-ball live updates with sub-second latency. Never miss a wicket or boundary.",
  },
  {
    title: "Deep player stats",
    description:
      "Career averages, recent form, head-to-head records, and historical performance data.",
  },
  {
    title: "All competitions",
    description:
      "IPL, Test, ODI, T20I, BBL, PSL, The Hundred — every major tournament covered.",
  },
  {
    title: "Secure & reliable",
    description:
      "API key authentication, rate limiting, and 99.9% uptime SLA backed by enterprise infrastructure.",
  },
  {
    title: "Fixtures & results",
    description:
      "Upcoming fixtures, squad announcements, toss results, and historical match archives.",
  },
  {
    title: "Global rankings",
    description:
      "ICC rankings for Test, ODI, and T20 — updated after every match.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
          <span className="text-white">everything you need</span>
        </h2>
        <p className="text-[#666] text-lg mb-16 max-w-lg">
          One API. Every piece of cricket data you could ever need.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a1a1a] border border-[#1a1a1a] rounded-xl overflow-hidden">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-[#0a0a0a] p-8 hover:bg-[#111] transition-colors"
            >
              <h3 className="text-white font-medium text-base mb-3">
                {feature.title}
              </h3>
              <p className="text-[#666] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
