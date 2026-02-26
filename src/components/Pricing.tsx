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
    cta: "get started free",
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
    cta: "start building",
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
    cta: "go pro",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
          <span className="text-white">simple pricing</span>
        </h2>
        <p className="text-[#666] text-lg mb-16">
          Start free. Scale as you grow.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-xl p-8 flex flex-col ${
                plan.highlight
                  ? "border border-yellow-500/30 bg-yellow-500/5"
                  : "border border-[#1a1a1a]"
              }`}
            >
              <div className="mb-8">
                <h3 className="text-white font-medium text-base mb-1">{plan.name}</h3>
                <p className="text-[#555] text-sm mb-5">{plan.description}</p>
                <div className="flex items-end gap-1.5">
                  <span className="text-3xl font-medium text-white">{plan.price}</span>
                  <span className="text-[#555] text-sm mb-0.5">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-[#888]">
                    <span className="text-yellow-400/60 text-xs">+</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={`text-center text-sm font-medium py-3 rounded-lg transition-colors ${
                  plan.highlight
                    ? "bg-yellow-500 hover:bg-yellow-400 text-black shadow-lg shadow-yellow-500/20"
                    : "border border-[#333] text-white hover:border-[#555]"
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
