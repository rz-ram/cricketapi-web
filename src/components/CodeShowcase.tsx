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
    "status": "India batting"
  }
}`;

export default function CodeShowcase() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
          <span className="text-white">simple to integrate</span>
        </h2>
        <p className="text-[#666] text-lg mb-16">
          RESTful endpoints. JSON responses. Works with any language.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Request */}
          <div className="border border-[#1a1a1a] rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
              </div>
              <span className="text-[#555] text-xs font-mono ml-2">request.js</span>
            </div>
            <pre className="p-6 text-sm font-mono text-[#888] overflow-x-auto leading-relaxed">
              <code>
                {codeExample.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line
                      .replace(/(\/\/.+)/g, "")
                      .split(/(["'`][^"'`]*["'`])/g)
                      .map((part, j) =>
                        /^["'`]/.test(part) ? (
                          <span key={j} className="text-emerald-400/80">{part}</span>
                        ) : /\b(const|await|fetch|headers)\b/.test(part) ? (
                          <span key={j} className="text-white/70">{part}</span>
                        ) : (
                          <span key={j}>{part}</span>
                        )
                      )}
                    {/\/\/.+/.test(line) && (
                      <span className="text-[#444]">{line.match(/\/\/.+/)?.[0]}</span>
                    )}
                  </span>
                ))}
              </code>
            </pre>
          </div>

          {/* Response */}
          <div className="border border-[#1a1a1a] rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1a1a1a]">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#333]" />
              </div>
              <span className="text-[#555] text-xs font-mono ml-2">response.json</span>
              <span className="ml-auto text-emerald-400/60 text-xs font-mono">
                200 OK
              </span>
            </div>
            <pre className="p-6 text-sm font-mono text-[#888] overflow-x-auto leading-relaxed">
              <code>
                {responseExample.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line
                      .split(/(\"[^\"]*\")/g)
                      .map((part, j) =>
                        /^"/.test(part) && part.includes(":") === false ? (
                          <span key={j} className="text-emerald-400/80">{part}</span>
                        ) : /^\d+$/.test(part.trim()) ? (
                          <span key={j} className="text-white/60">{part}</span>
                        ) : /^"[^"]*":/.test(part) ? (
                          <span key={j} className="text-white/40">{part}</span>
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
