export default function Hero() {
  return (
    <section className="pt-40 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] mb-8">
          <span className="text-white">cricket data, live</span>
          <br />
          <span className="text-[#555]">the complete API for</span>
          <br />
          <span className="text-[#555]">teams building with cricket</span>
        </h1>

        <p className="text-[#666] text-lg md:text-xl max-w-xl leading-relaxed mb-10">
          CricketAPI connects your apps to real-time scores, player stats,
          and match data through a single REST API built on web standards,
          so nothing gets lost in translation.
        </p>

        <div className="flex flex-col sm:flex-row items-start gap-5">
          <a
            href="#pricing"
            className="bg-yellow-500 hover:bg-yellow-400 text-black text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-yellow-500/20"
          >
            get free API key
          </a>
          <a
            href="#endpoints"
            className="text-[#888] hover:text-white text-sm transition-colors py-3"
          >
            explore the docs →
          </a>
        </div>
      </div>
    </section>
  );
}
