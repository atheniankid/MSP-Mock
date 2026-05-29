import { motion } from "motion/react";
import { SearchCode, ClipboardPen, Power, ChevronRight, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: SearchCode,
      title: "Free Cyber & IT Audit",
      description: "Our certified engineers run non-intrusive security scans and baseline reviews of your systems, endpoints, and networks — completely free of charge.",
      actionLabel: "Claim Free Audit",
    },
    {
      num: "02",
      icon: ClipboardPen,
      title: "Tailored Managed Plan",
      description: "Receive a comprehensive diagnostic report identifying key vulnerabilities, cloud optimization cost savings, and a flat-rate proposal with clear SLA goals.",
      actionLabel: "View Blueprint",
    },
    {
      num: "03",
      icon: Power,
      title: "Seamless Go-Live",
      description: "We handle 100% of the transition safely, deploying helpdesk agents and setting up cloud environments with zero interruptions. Fully covered within 5 business days.",
      actionLabel: "Launch Support",
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0B1F3A] relative overflow-hidden circuit-pattern">
      {/* Visual glowing overlay accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-block bg-electric-blue/15 border border-electric-blue/30 text-electric-blue text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Onboarding Roadmap
          </div>
          <h2 className="font-display text-3.5xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get Covered in 3 Simple Steps
          </h2>
          <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
            Transitioning your business IT support is smooth, safe, and fully planned. Here's exactly how we get you up and running with NexaCore.
          </p>
        </div>

        {/* Steps Grid / Horizontal Timeline Timeline */}
        <div className="relative">
          {/* Subtle connecting connector line (DESKTOP ONLY) */}
          <div className="hidden lg:block absolute top-[94px] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-electric-blue/50 via-warm-gold/50 to-electric-blue/50 z-0 border-dashed" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="bg-navy-light/90 border border-white/10 rounded-2xl p-8 relative flex flex-col items-center text-center group shadow-xl"
                >
                  {/* Floating Step Number */}
                  <div className="absolute top-4 left-4 font-mono font-black text-white/5 text-5xl select-none group-hover:text-electric-blue/5 transition-colors">
                    {step.num}
                  </div>

                  {/* Icon Circle */}
                  <div className="relative mb-6 flex items-center justify-center w-20 h-20 rounded-full bg-[#071324] border border-white/10 text-electric-blue group-hover:border-warm-gold group-hover:text-warm-gold transition-colors duration-300 scale-100 group-hover:scale-105">
                    <IconComponent className="w-8 h-8" />
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-electric-blue text-white text-[10px] font-black flex items-center justify-center border-2 border-navy-dark">
                      {index + 1}
                    </div>
                  </div>

                  {/* Step Title */}
                  <h3 className="font-display text-xl font-bold text-white tracking-tight mb-3">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="font-sans text-slate-300 text-sm leading-relaxed mb-6 flex-grow">
                    {step.description}
                  </p>

                  {/* Onboarding Speed Indicator Tag */}
                  <div className="w-full pt-4 border-t border-white/5">
                    <span className="font-sans text-[11px] text-slate-400 font-semibold uppercase tracking-wider block">
                      {index === 0 && "⚡ Complete in 48 hours"}
                      {index === 1 && "📋 Ready-to-present plan"}
                      {index === 2 && "🚀 Zero service downtime"}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Global Action Banner inside Timeline to drive conversions */}
        <div className="mt-16 text-center">
          <motion.a
            whileHover={{ scale: 1.02 }}
            href="#contact"
            className="font-display inline-flex items-center space-x-2 bg-warm-gold text-navy-dark font-extrabold px-8 py-4 rounded-full hover:bg-gold-hover transition-colors shadow-lg animate-pulse-glow"
          >
            <span>Initiate Free Infrastructure Audit</span>
            <ArrowRight className="w-4.5 h-4.5" />
          </motion.a>
          <span className="block mt-3 text-slate-400 font-sans text-xs">
            No long-term commitments required. Sign up in under 60 seconds.
          </span>
        </div>

      </div>
    </section>
  );
}
