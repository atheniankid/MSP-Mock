import { motion } from "motion/react";
import { Shield, Sparkles, CheckCircle, Server, Activity, ArrowRight, ServerCrash, Clock, Users, Calendar } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center bg-navy-dark overflow-hidden circuit-pattern md:px-0">
      {/* Decorative gradient glowing blobs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-electric-blue/15 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-warm-gold/5 blur-3xl animate-pulse" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Announcement / Accent Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-electric-blue/10 border border-electric-blue/30 px-3.5 py-1.5 rounded-full"
            >
              <Shield className="w-4 h-4 text-electric-blue animate-pulse" />
              <span className="font-sans text-xs font-semibold uppercase tracking-wider text-electric-blue flex items-center gap-1.5">
                🛡️ Managed IT & Cybersecurity Philippines
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
              id="hero-heading"
            >
              Your IT, <span className="text-electric-blue">Managed.</span><br />
              Your Business, <span className="text-warm-gold">Unstoppable.</span>
            </motion.h1>

            {/* Subheadline Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-sans text-lg text-slate-300 max-w-xl leading-relaxed"
              id="hero-subheading"
            >
              NexaCore IT Solutions delivers enterprise-grade managed IT services to growing businesses across the Philippines — so you can focus on what matters most.
            </motion.p>

            {/* Primary & Secondary Action CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 py-2"
            >
              <a
                href="#contact"
                className="font-display inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold text-navy-dark bg-warm-gold hover:bg-gold-hover transition-all duration-200 text-center animate-pulse-glow"
                id="hero-primary-cta"
              >
                Get Free IT Audit
                <ArrowRight className="w-4 h-4 ml-2" />
              </a>
              <a
                href="#services"
                className="font-display inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold text-white border-2 border-white/20 hover:border-white/50 hover:bg-white/5 transition-colors text-center"
                id="hero-secondary-cta"
              >
                See Our Services
              </a>
            </motion.div>

            {/* Trust Badges Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/10"
            >
              <p className="font-sans text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                Enterprise Standards & Support
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg border border-white/5">
                  <Shield className="w-4.5 h-4.5 text-electric-blue shrink-0" />
                  <span className="font-sans text-xs font-medium text-slate-200">ISO 27001 Aligned</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg border border-white/5">
                  <Clock className="w-4.5 h-4.5 text-electric-blue shrink-0" />
                  <span className="font-sans text-xs font-medium text-slate-200">24/7 Local Support</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg border border-white/5">
                  <Users className="w-4.5 h-4.5 text-electric-blue shrink-0" />
                  <span className="font-sans text-xs font-medium text-slate-200">100+ Clients Served</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/5 p-2 rounded-lg border border-white/5">
                  <Calendar className="w-4.5 h-4.5 text-electric-blue shrink-0" />
                  <span className="font-sans text-xs font-medium text-slate-200">Since 2015</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Visual Column: Stunning interactive dashboard/infrastructure block */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative w-full max-w-[440px] bg-navy-light/90 border border-white/10 rounded-2xl p-6 shadow-2xl relative glow-glow"
            >
              {/* Top Window Actions bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                </div>
                <span className="font-mono text-[10px] text-slate-400 font-semibold uppercase tracking-widest">
                  NexaCore NOC Dashboard
                </span>
              </div>

              {/* Server Uptime Stats Block */}
              <div className="bg-[#071324] rounded-xl p-4 border border-white/5 mb-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-electric-blue/10 rounded-full blur-xl" />
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Infrastructure Status
                    </span>
                    <span className="font-display text-2xl font-black text-white">99.98%</span>
                    <span className="font-sans text-[11px] text-green-400 flex items-center mt-1 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block mr-1.5 animate-ping" />
                      All Systems Operational
                    </span>
                  </div>
                  <Server className="w-8 h-8 text-electric-blue" />
                </div>
              </div>

              {/* Live activity grid lines */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-[#071324] rounded-xl p-3 border border-white/5">
                  <span className="font-sans text-[9px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Threat Detection
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white font-bold">0 Attacks Open</span>
                    <Shield className="w-4 h-4 text-green-400" />
                  </div>
                </div>

                <div className="bg-[#071324] rounded-xl p-3 border border-white/5">
                  <span className="font-sans text-[9px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Helpdesk Queue
                  </span>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-white font-bold">98% Within SLA</span>
                    <Activity className="w-4 h-4 text-electric-blue animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Connection Map representation (CSS lines) */}
              <div className="bg-[#071324] rounded-xl p-4 border border-white/5 text-center relative overflow-hidden">
                <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-3 text-left">
                  Active Secure Nodes
                </span>

                {/* Nodes container */}
                <div className="flex justify-between items-center relative py-2">
                  <div className="absolute top-1/2 left-4 right-4 h-[2px] bg-gradient-to-r from-electric-blue/40 via-warm-gold/40 to-electric-blue/40 border-dashed z-0" />
                  
                  {/* Manila Node */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center border border-electric-blue/60 group relative cursor-pointer">
                      <span className="w-2.5 h-2.5 rounded-full bg-electric-blue hover:scale-125 transition-transform" />
                    </div>
                    <span className="font-sans text-[9px] text-slate-300 font-bold mt-1.5">MNL NOC</span>
                  </div>

                  {/* Visayas Node */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/20 relative">
                      <span className="w-2 h-2 rounded-full bg-white/40" />
                    </div>
                    <span className="font-sans text-[9px] text-slate-400 mt-1.5">CEB Node</span>
                  </div>

                  {/* Mindanao Node */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-warm-gold/20 flex items-center justify-center border border-warm-gold/60 relative">
                      <span className="w-2.5 h-2.5 rounded-full bg-warm-gold" />
                    </div>
                    <span className="font-sans text-[9px] text-slate-300 font-bold mt-1.5">DVO Node</span>
                  </div>
                </div>
              </div>

              {/* Bottom tag line for conversion */}
              <div className="mt-4 flex items-center justify-center text-[11px] text-slate-400 font-medium space-x-1">
                <span>⚡ Real-time service metrics monitor active in the Philippines</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
