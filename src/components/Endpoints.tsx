const endpoints = [
  { method: "GET", path: "/v1/matches/live", desc: "All currently live matches" },
  { method: "GET", path: "/v1/matches/{id}", desc: "Match details with scorecard" },
  { method: "GET", path: "/v1/matches/{id}/commentary", desc: "Ball-by-ball commentary" },
  { method: "GET", path: "/v1/players/{id}", desc: "Player profile and career stats" },
  { method: "GET", path: "/v1/rankings/{format}", desc: "ICC rankings (test/odi/t20)" },
  { method: "GET", path: "/v1/series", desc: "List all series and tournaments" },
  { method: "GET", path: "/v1/series/{id}/fixtures", desc: "Fixtures for a series" },
  { method: "GET", path: "/v1/teams/{id}/squad", desc: "Team squad and player list" },
];

export default function Endpoints() {
  return (
    <section id="endpoints" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
          <span className="text-white">API endpoints</span>
        </h2>
        <p className="text-[#666] text-lg mb-16">
          150+ endpoints covering every aspect of the game.
        </p>

        <div className="border border-[#1a1a1a] rounded-xl overflow-hidden">
          {endpoints.map((ep, i) => (
            <div
              key={ep.path}
              className={`flex items-center gap-4 px-6 py-4 hover:bg-[#111] transition-colors ${
                i !== endpoints.length - 1 ? "border-b border-[#1a1a1a]" : ""
              }`}
            >
              <span className="text-emerald-400/70 text-xs font-mono font-medium min-w-[36px]">
                {ep.method}
              </span>
              <code className="text-sm font-mono text-white/80 flex-1">{ep.path}</code>
              <span className="text-[#555] text-sm hidden sm:block">{ep.desc}</span>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <a
            href="#"
            className="text-[#888] hover:text-white text-sm transition-colors"
          >
            view full API reference →
          </a>
        </div>
      </div>
    </section>
  );
}
