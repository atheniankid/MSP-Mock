import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Users, ShieldCheck, Activity, Award, Star } from "lucide-react";

interface CountUpProps {
  target: string;
  duration?: number;
  suffix?: string;
  isDecimal?: boolean;
}

function CountUp({ target, duration = 1200, suffix = "", isDecimal = false }: CountUpProps) {
  const [count, setCount] = useState<number>(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [wasAnimated, setWasAnimated] = useState(false);

  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !wasAnimated) {
          setWasAnimated(true);

          const endVal = parseFloat(target);
          if (isNaN(endVal)) {
            return;
          }

          const startTime = performance.now();

          const updateCount = (currentTime: number) => {
            if (!active) return;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = progress * (2 - progress); // easeOutQuad

            const current = easeProgress * endVal;
            setCount(current);

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              setCount(endVal);
            }
          };

          requestAnimationFrame(updateCount);
        }
      },
      { threshold: 0.1 }
    );

    const currentElem = elementRef.current;
    if (currentElem) {
      observer.observe(currentElem);
    }

    return () => {
      active = false;
      if (currentElem) {
        observer.unobserve(currentElem);
      }
    };
  }, [target, duration, wasAnimated]);

  return (
    <span ref={elementRef} className="font-display font-black text-4xl sm:text-5xl text-white">
      {isDecimal ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statList = [
    {
      icon: Users,
      target: "100",
      suffix: "+",
      isDecimal: false,
      label: "Clients Nationwide",
      desc: "Trusted by top logistics, retail, and branch enterprises inside PH."
    },
    {
      icon: ShieldCheck,
      target: "99.9",
      suffix: "%",
      isDecimal: true,
      label: "Uptime Guaranteed",
      desc: "Proactive server health, double ISP routing grids, and automated failover."
    },
    {
      icon: Activity,
      target: "15",
      suffix: " min",
      isDecimal: false,
      label: "Avg Response Time",
      desc: "Guaranteed support helpdesk SLA with written penalty clauses."
    },
    {
      icon: Award,
      target: "9",
      suffix: " Years",
      isDecimal: false,
      label: "of IT Excellence",
      desc: "Consistently delivering premium certified workflows since 2015."
    }
  ];

  return (
    <section className="bg-navy-dark py-20 relative overflow-hidden circuit-pattern border-y border-white/5" id="stats-section">
      <div className="absolute top-0 left-0 w-full h-full bg-navy-dark/40 z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 items-stretch">
          {statList.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-navy-light/40 border border-white/5 rounded-2xl p-6 text-center lg:text-left flex flex-col justify-between"
              >
                {/* Visual Icon and count summary */}
                <div className="flex flex-col items-center lg:items-start space-y-4">
                  {/* Floating Circle Icon */}
                  <div className="w-12 h-12 rounded-xl bg-electric-blue/15 flex items-center justify-center text-electric-blue border border-electric-blue/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  {/* Animated Count-up value */}
                  <div>
                    <CountUp
                      target={stat.target}
                      suffix={stat.suffix}
                      isDecimal={stat.isDecimal}
                    />
                  </div>
                </div>

                {/* Desc Labels */}
                <div className="mt-4 pt-4 border-t border-white/5">
                  <h4 className="font-display text-sm font-extrabold text-warm-gold uppercase tracking-wider mb-1">
                    {stat.label}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Audit Call-To-Action Banner inside Stats */}
        <div className="mt-16 bg-gradient-to-r from-electric-blue/10 to-transparent p-8 rounded-2xl border border-electric-blue/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-electric-blue/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="text-center lg:text-left space-y-2">
              <span className="font-display text-sm font-bold text-electric-blue uppercase tracking-widest block">
                🚨 Proactive Defense Diagnosis
              </span>
              <p className="font-sans text-white text-base sm:text-lg font-bold">
                Protect your team against data breaches, ransomware, and DPA 2012 regulatory fines.
              </p>
              <p className="font-sans text-slate-300 text-xs sm:text-sm">
                Get a comprehensive baseline security audit map — valued at ₱15,000 — 100% free of charge.
              </p>
            </div>
            
            <a
              href="#contact"
              className="font-display bg-warm-gold text-navy-dark px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-wider hover:bg-gold-hover transition-colors shrink-0 animate-pulse-glow"
            >
              Secure My Free Audit
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
