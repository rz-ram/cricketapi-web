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

const methodColors: Record<string, string> = {
  GET: "bg-emerald-500/20 text-emerald-400",
  POST: "bg-blue-500/20 text-blue-400",
  DELETE: "bg-red-500/20 text-red-400",
};

export default function Endpoints() {
  return (
    <section id="endpoints" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            API Endpoints
          </h2>
          <p className="text-slate-400 text-lg">
            150+ endpoints covering every aspect of the game.
          </p>
        </div>

        <div className="bg-white/3 border border-white/5 rounded-2xl overflow-hidden">
          {endpoints.map((ep, i) => (
            <div
              key={ep.path}
              className={`flex items-center gap-4 px-6 py-4 hover:bg-white/5 transition-colors ${
                i !== endpoints.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <span
                className={`text-xs font-bold font-mono px-2.5 py-1 rounded-md min-w-[48px] text-center ${methodColors[ep.method]}`}
              >
                {ep.method}
              </span>
              <code className="text-sm font-mono text-slate-200 flex-1">{ep.path}</code>
              <span className="text-slate-500 text-sm hidden sm:block">{ep.desc}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="#"
            className="text-emerald-400 hover:text-emerald-300 text-sm font-medium transition-colors"
          >
            View full API reference →
          </a>
        </div>
      </div>
    </section>
  );
}
