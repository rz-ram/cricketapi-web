const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for side projects and exploration.",
    features: [
      "100 requests / day",
      "Live scores (delayed 5min)",
      "Basic match data",
      "Community support",
    ],
    cta: "Get Started Free",
    highlight: false,
  },
  {
    name: "Developer",
    price: "$29",
    period: "per month",
    description: "For indie developers and small apps.",
    features: [
      "10,000 requests / day",
      "Real-time live scores",
      "Full player stats",
      "Email support",
      "Webhooks",
    ],
    cta: "Start Building",
    highlight: true,
  },
  {
    name: "Pro",
    price: "$99",
    period: "per month",
    description: "For production apps with high traffic.",
    features: [
      "Unlimited requests",
      "Real-time + historical data",
      "Priority support (24/7)",
      "Custom webhooks",
      "SLA guarantee",
      "Dedicated account manager",
    ],
    cta: "Go Pro",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-4 bg-gradient-to-b from-transparent to-slate-900/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Simple Pricing</h2>
          <p className="text-slate-400 text-lg">Start free. Scale as you grow.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? "bg-emerald-500/10 border-2 border-emerald-500/40 shadow-xl shadow-emerald-500/10"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-slate-400 text-sm mb-1">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <svg
                      className="w-4 h-4 text-emerald-400 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`text-center font-semibold py-3 rounded-xl transition-all text-sm ${
                  plan.highlight
                    ? "bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20"
                    : "border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
