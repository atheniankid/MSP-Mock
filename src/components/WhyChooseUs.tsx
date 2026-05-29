import { motion } from "motion/react";
import { Zap, ShieldAlert, UserCheck, Coins, Map, CheckCircle2, ChevronRight, MapPin, Lock } from "lucide-react";

export default function WhyChooseUs() {
  const valueProps = [
    {
      icon: MapPin,
      title: "🇵🇭 Local Expertise & Compliance",
      description: "We understand Philippine business culture, local ISP routing realities (PLDT, Globe, Converge), and compliance mandates (National Privacy Commission, RA 10173, and DTI standards).",
    },
    {
      icon: Zap,
      title: "⚡ Fast Response SLA",
      description: "Average 15-minute response time for critical issues. Our Service Level Agreements are backed by written financial penalty clauses to hold us accountable.",
    },
    {
      icon: Lock,
      title: "🔒 Security-First Engineering",
      description: "Security isn't an afterthought. Every setup we manage is aligned with ISO 27001, National DICT cybersecurity guidelines, and full encryption standards.",
    },
    {
      icon: UserCheck,
      title: "👨‍💼 Dedicated Account Manager",
      description: "Say goodbye to random helpdesk tickets. You get a named support engineer and a dedicated client advocate who knows your staff and setup personally.",
    },
    {
      icon: Coins,
      title: "📈 Predictable Pricing Model",
      description: "No hidden onboarding fees, no unexpected hourly charges. You pay a simple, flat monthly rate per device or user that scales exactly with your business headcount.",
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-electric-blue/5 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Why Choose Us: Left Editorial column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-block bg-warm-gold/10 border border-warm-gold/20 text-warm-gold text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
              The NexaCore Philosophy
            </div>
            
            <h2 className="font-display text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight leading-tight">
              Why Philippine Businesses Trust NexaCore
            </h2>
            
            <p className="font-sans text-slate-500 text-base leading-relaxed">
              We built NexaCore because we saw too many growing SMEs in Manila, Cebu, and Davao struggling with slow, unresponsive freelance IT, costly overhead, and scary security vulnerabilities.
            </p>
            
            <p className="font-sans text-slate-500 text-base leading-relaxed">
              We bring enterprise security standards, local compliance certification, and rapid-response engineers right to your team for a flat, predictable cost.
            </p>

            {/* Quick trust counter visual */}
            <div className="bg-light-bg rounded-2xl p-6 border border-slate-100 grid grid-cols-2 gap-4 mt-8">
              <div>
                <span className="font-display text-3xl font-black text-electric-blue block">15 min</span>
                <span className="font-sans text-xs font-bold text-slate-500 uppercase tracking-wide">
                  Average SLA Response
                </span>
              </div>
              <div>
                <span className="font-display text-3xl font-black text-electric-blue block">100%</span>
                <span className="font-sans text-xs font-bold text-slate-500 uppercase tracking-wide">
                  PH-Based Engineers
                </span>
              </div>
            </div>
          </div>

          {/* Why Choose Us: Right list-cards column */}
          <div className="lg:col-span-7 space-y-6">
            {valueProps.map((prop, index) => {
              const IconComponent = prop.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="flex items-start space-x-4 bg-light-bg hover:bg-white p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all"
                >
                  <div className="bg-electric-blue/10 p-3 rounded-xl shrink-0 text-electric-blue">
                    <IconComponent className="w-5.5 h-5.5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-navy-dark mb-1">
                      {prop.title}
                    </h3>
                    <p className="font-sans text-slate-500 text-sm leading-relaxed">
                      {prop.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
