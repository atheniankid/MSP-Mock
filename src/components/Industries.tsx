import { motion } from "motion/react";
import { ShoppingBag, PhoneIncoming, HeartPulse, Building2, Truck, PiggyBank, GraduationCap, Landmark } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      icon: ShoppingBag,
      title: "Retail & E-Commerce",
      desc: "POS security integrations, PCI compliance, inventory network connectivity, and peak-season traffic uptime protection.",
      regulatoryText: "SLA Guaranteed Peak Uptime"
    },
    {
      icon: PhoneIncoming,
      title: "BPO & Call Centers",
      desc: "High-density secure VoIP setup, remote desktop security, reliable active-passive ISP failovers, and 24/7 technical helpdesk.",
      regulatoryText: "99.99% VoIP Quality SLA"
    },
    {
      icon: HeartPulse,
      title: "Healthcare & Clinics",
      desc: "Patient database security, clinic management software support, HIPAA alignment, and strict adherence to the NPC data rules.",
      regulatoryText: "NPC & RA 10173 Compliant"
    },
    {
      icon: Building2,
      title: "Real Estate & Property",
      desc: "Multi-branch secure WANs, virtual tours hosting architectures, and secure client payment portal infrastructure.",
      regulatoryText: "Unified Office Infrastructure"
    },
    {
      icon: Truck,
      title: "Manufacturing & Logistics",
      desc: "Warehouse network cabling, barcode scanner system support, multi-island branches routing, and digital shipping portals setup.",
      regulatoryText: "Supply-Chain Cybersecurity"
    },
    {
      icon: PiggyBank,
      title: "Financial Services",
      desc: "Endpoint protection for loan networks, secure database logs, backup systems auditing, and compliance readiness for BSP guidelines.",
      regulatoryText: "BSP Security Audit Ready"
    },
    {
      icon: GraduationCap,
      title: "Education & Schools",
      desc: "Campus Wi-Fi networks, remote virtual classrooms security, student databases safety, and local registrar database backup platforms.",
      regulatoryText: "Privacy Act & CHED aligned"
    },
    {
      icon: Landmark,
      title: "Government & LGUs",
      desc: "Secured local networks, town portal backups, data privacy officer advisories, and structured network infrastructure cabling.",
      regulatoryText: "DICT Cybersecurity Compliant"
    }
  ];

  return (
    <section id="industries" className="py-24 bg-light-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Local Sector Solutions
          </div>
          <h2 className="font-display text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight">
            Industries We Serve Across the Philippines
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
            Tailored IT architectures, specialized network speeds, and sector-specific local compliance (NPC, BSP, CHED, DICT) for Filipino businesses.
          </p>
        </div>

        {/* Responsive Asymmetric/Symmetrical Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 hover:border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col h-full"
              >
                {/* Header Icon */}
                <div className="text-electric-blue mb-4 bg-electric-blue/5 w-11 h-11 rounded-xl flex items-center justify-center border border-electric-blue/10">
                  <Icon className="w-5.5 h-5.5" />
                </div>

                {/* Info */}
                <h3 className="font-display text-base font-bold text-navy-dark tracking-tight mb-2">
                  {item.title}
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed flex-grow mb-4">
                  {item.desc}
                </p>

                {/* Compliance / SLA Pill Tag */}
                <div className="pt-3 border-t border-slate-50">
                  <span className="inline-block bg-slate-100 text-slate-600 font-sans text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md">
                    🛡️ {item.regulatoryText}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
