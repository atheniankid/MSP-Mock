import { motion } from "motion/react";
import { Check, Star, HelpCircle, ArrowRight } from "lucide-react";

export interface PricingPlan {
  name: string;
  formValue: string;
  msg: string;
}

interface PricingProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export default function Pricing({ onSelectPlan }: PricingProps) {
  const tiers = [
    {
      name: "Starter",
      id: "starter",
      price: "₱8,999",
      period: "/month",
      desc: "Perfect for growing startups and smaller offices needing professional basic support.",
      popular: false,
      ctaLabel: "Get Started with Starter",
      formValue: "Support",
      challengePlaceholder: "Looking to start with the Starter Plan (₱8,999/mo) for up to 10 devices.",
      features: [
        "Up to 10 endpoints / devices",
        "8x5 remote helpdesk support",
        "Active monitoring & hardware checkup",
        "Microsoft 365 / Google email setups",
        "Monthly security & IT status report",
        "Ticket resolution SLA (4-hour resolution)"
      ],
    },
    {
      name: "Business",
      id: "business",
      price: "₱18,999",
      period: "/month",
      desc: "Comprehensive IT support, threat posture monitoring, and dedicated engineering for active SMEs.",
      popular: true,
      ctaLabel: "Secure My Business Plan",
      formValue: "Security",
      challengePlaceholder: "Interested in the Business Plan (₱18,999/mo). Most Popular for 30 devices.",
      features: [
        "Up to 30 endpoints / devices",
        "24/7 helpdesk support coverage",
        "Advanced patch management & alerts",
        "Microsoft 365 Business Standard licenses",
        "Cybersecurity essentials suite",
        "Quarterly tech alignment framework",
        "Dedicated named Technical Lead",
        "15-minute response SLA penalty clause"
      ],
    },
    {
      name: "Enterprise",
      id: "enterprise",
      price: "Custom",
      period: "",
      desc: "Architected enterprise architectures, dedicated support visits, and full governance audits.",
      popular: false,
      ctaLabel: "Contact Enterprise Sales",
      formValue: "Other",
      challengePlaceholder: "Requesting custom enterprise security, active SLA agreements, and full-time engineers.",
      features: [
        "Unlimited endpoints / hybrid machines",
        "24/7 prioritized direct engineering",
        "Full-suite advanced zero-trust systems",
        "DICT / NPC data compliance advisory",
        "Dedicated on-site engineer hours",
        "Zero-day threat protection scans",
        "Tailored custom SLA agreements",
        "Active server clusters synchronization"
      ],
    }
  ];

  const handleSelect = (tier: PricingPlan) => {
    onSelectPlan(tier);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-warm-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-block bg-warm-gold/10 border border-warm-gold/20 text-warm-gold text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Flexible IT Packages
          </div>
          <h2 className="font-display text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight">
            Simple, Transparent Pricing
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
            All plans include local Philippine timezone support, automated network monitoring, and a dedicated account manager. No hidden fees.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
          {tiers.map((tier) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`rounded-3xl p-8 border relative flex flex-col justify-between transition-all ${
                tier.popular
                  ? "bg-[#0B1F3A] border-electric-blue border-2 shadow-2xl scale-100 lg:scale-[1.04] z-10 animate-pulse-glow"
                  : "bg-[#FAFBFD] border-slate-100 hover:border-slate-200 hover:shadow-xl shadow-xs"
              }`}
            >
              {/* Most Popular Visual Badge */}
              {tier.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-warm-gold text-navy-dark text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full flex items-center space-x-1 shadow-lg pointer-events-none">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>Most Popular</span>
                </div>
              )}

              {/* Package Header */}
              <div>
                <span className={`font-display text-sm font-bold uppercase tracking-wider block mb-2 ${
                  tier.popular ? "text-electric-blue" : "text-slate-600"
                }`}>
                  {tier.name}
                </span>
                
                <p className={`font-sans text-xs mb-6 leading-relaxed ${
                  tier.popular ? "text-slate-300" : "text-slate-500"
                }`}>
                  {tier.desc}
                </p>

                {/* Price Label */}
                <div className="flex items-baseline mb-6">
                  <span className={`font-display text-4xl sm:text-5xl font-extrabold tracking-tight ${
                    tier.popular ? "text-white" : "text-navy-dark"
                  }`}>
                    {tier.price}
                  </span>
                  <span className={`font-sans text-xs font-medium ml-2 ${
                    tier.popular ? "text-slate-400" : "text-slate-500"
                  }`}>
                    {tier.period}
                  </span>
                </div>

                {/* Divider */}
                <div className={`h-[1px] w-full mb-8 ${
                  tier.popular ? "bg-white/10" : "bg-slate-150"
                }`} />

                {/* Features Checkbox list */}
                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-xs sm:text-sm font-medium">
                      <div className={`mr-3 rounded-full p-0.5 shrink-0 ${
                        tier.popular ? "bg-electric-blue/20 text-electric-blue" : "bg-green-50 text-green-600 border border-green-100"
                      }`}>
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={tier.popular ? "text-slate-200" : "text-slate-600"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dynamic Action Trigger Button */}
              <button
                type="button"
                onClick={() => handleSelect({ name: tier.name, formValue: tier.formValue, msg: tier.challengePlaceholder })}
                className={`font-display w-full py-4 rounded-xl text-center text-xs font-bold transition-all relative overflow-hidden flex items-center justify-center space-x-2 focus:outline-none cursor-pointer ${
                  tier.popular
                    ? "bg-warm-gold text-navy-dark hover:bg-gold-hover shadow-md active:translate-y-0.5"
                    : "bg-navy-dark text-white hover:bg-electric-blue active:translate-y-0.5"
                }`}
              >
                <span>{tier.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </motion.div>
          ))}
        </div>

        {/* Localized Price note */}
        <div className="mt-12 text-center">
          <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-xl mx-auto">
            💡 Prices are in Philippine Pesos (PHP) and exclusive of standard local VAT. Subscription plans are secure, billed monthly, and cancelable with a 30-day notice. Need a completely custom hybrid proposal? 
            <a href="#contact" className="text-electric-blue hover:underline ml-1 font-bold">Contact our Pasig Office</a>.
          </p>
        </div>

      </div>
    </section>
  );
}

// Exported PricingPlan defined at top

