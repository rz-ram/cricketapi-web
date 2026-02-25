const codeExample = `// Get live match scores
const response = await fetch(
  'https://api.cricketapi.com/v1/matches/live',
  {
    headers: {
      'Authorization': 'Bearer YOUR_API_KEY',
      'Content-Type': 'application/json'
    }
  }
);

const data = await response.json();
console.log(data);`;

const responseExample = `{
  "status": "live",
  "match": {
    "id": "IND_AUS_2024_T20_01",
    "title": "India vs Australia",
    "format": "T20",
    "venue": "MCG, Melbourne",
    "score": {
      "team1": { "runs": 187, "wickets": 4, "overs": "18.3" },
      "team2": { "runs": 0,   "wickets": 0, "overs": "0.0" }
    },
    "status": "India batting",
    "ball": "Six! Kohli smashes over mid-on!"
  }
}`;

export default function CodeShowcase() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Simple to integrate
          </h2>
          <p className="text-slate-400 text-lg">
            RESTful endpoints. JSON responses. Works with any language or framework.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Request */}
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-slate-500 text-xs font-mono ml-2">request.js</span>
            </div>
            <pre className="p-6 text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
              <code>
                {codeExample.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line
                      .replace(/(\/\/.+)/g, "")
                      .split(/(["'`][^"'`]*["'`])/g)
                      .map((part, j) =>
                        /^["'`]/.test(part) ? (
                          <span key={j} className="text-emerald-400">{part}</span>
                        ) : /\b(const|await|fetch|headers)\b/.test(part) ? (
                          <span key={j} className="text-blue-400">{part}</span>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                    {/\/\/.+/.test(line) && (
                      <span className="text-slate-500">{line.match(/\/\/.+/)?.[0]}</span>
                    )}
                  </span>
                ))}
              </code>
            </pre>
          </div>

          {/* Response */}
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <span className="text-slate-500 text-xs font-mono ml-2">response.json</span>
              <span className="ml-auto bg-emerald-500/20 text-emerald-400 text-xs px-2 py-0.5 rounded-full font-mono">
                200 OK
              </span>
            </div>
            <pre className="p-6 text-sm font-mono text-slate-300 overflow-x-auto leading-relaxed">
              <code>
                {responseExample.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line
                      .split(/(\"[^\"]*\")/g)
                      .map((part, j) =>
                        /^"/.test(part) && part.includes(":") === false ? (
                          <span key={j} className="text-emerald-400">{part}</span>
                        ) : /^\d+$/.test(part.trim()) ? (
                          <span key={j} className="text-yellow-400">{part}</span>
                        ) : /^"[^"]*":/.test(part) ? (
                          <span key={j} className="text-blue-300">{part}</span>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                  </span>
                ))}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
