export default function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="border border-[#1a1a1a] rounded-xl p-12 md:p-16">
          <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.1] mb-6">
            <span className="text-white">ready to build?</span>
          </h2>
          <p className="text-[#666] text-lg mb-10 max-w-lg leading-relaxed">
            Join thousands of developers who trust CricketAPI to power their
            apps. Get your free API key in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <a
              href="#pricing"
              className="bg-orange-500 hover:bg-orange-400 text-black text-sm font-semibold px-6 py-3 rounded-lg transition-colors shadow-lg shadow-orange-500/20"
            >
              get free API key
            </a>
            <a
              href="#"
              className="text-[#888] hover:text-white text-sm transition-colors py-3"
            >
              read the docs →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
