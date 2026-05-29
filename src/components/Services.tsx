import { motion } from "motion/react";
import { Headphones, ShieldCheck, Cloud, Network, TrendingUp, Database, ArrowRight } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services = [
    {
      id: "support",
      icon: Headphones,
      title: "Managed IT Support",
      description: "24/7 helpdesk, proactive monitoring, on-site and remote support tailored for Philippine businesses.",
      formValue: "Support",
      colorTag: "bg-blue-500",
      features: ["Average 15-min response", "Luzon/VisMin coverage", "Daily health reports"]
    },
    {
      id: "security",
      icon: ShieldCheck,
      title: "Cybersecurity Services",
      description: "Threat detection, endpoint protection, compliance advisory for Data Privacy Act of 2012.",
      formValue: "Security",
      colorTag: "bg-green-500",
      features: ["NPC compliance audit", "Ransomware protection", "Phishing simulations"]
    },
    {
      id: "cloud",
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Microsoft 365, Azure, and hybrid cloud migration, licensing, and optimization management.",
      formValue: "Cloud",
      colorTag: "bg-cyan-500",
      features: ["M365 & Google Workspace", "Tenant setup & security", "Local billing support"]
    },
    {
      id: "network",
      icon: Network,
      title: "Network Infrastructure",
      description: "LAN/WAN setup, SD-WAN, VPN, and professional structured cabling across major islands.",
      formValue: "Network",
      colorTag: "bg-indigo-500",
      features: ["Unifi & Cisco experts", "Multi-branch secure VPN", "High-density Wi-Fi"]
    },
    {
      id: "consultancy",
      icon: TrendingUp,
      title: "IT Consultancy",
      description: "Strategic technology roadmapping, hardware procurement, and digital transformation advisory.",
      formValue: "Support",
      colorTag: "bg-yellow-500",
      features: ["Capex vs Opex roadmaps", "Vendor evaluations", "DTI/DICT standards alignment"]
    },
    {
      id: "backup",
      icon: Database,
      title: "Backup & Disaster Recovery",
      description: "Automated backups, strict RPO/RTO planning, and rapid business continuity solutions.",
      formValue: "Other",
      colorTag: "bg-red-500",
      features: ["3-2-1 backup strategy", "Encrypted offsite storage", "Regular recovery drills"]
    },
  ];

  const handleLearnMore = (formValue: string) => {
    onSelectService(formValue);
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-[#FAFBFD] relative overflow-hidden">
      {/* Structural backgrounds */}
      <div className="absolute top-0 left-0 right-0 h-[400px] bg-gradient-to-b from-white to-transparent" />
      <div className="absolute -right-24 top-1/3 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
          >
            NexaCore Core Matrix
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight"
          >
            Everything Your Business Needs to Run Smoothly
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-sans text-base text-slate-500 leading-relaxed"
          >
            Minimize downtime, secure your customer data, and power collaboration with services engineered specifically for the Philippine infrastructure landscape.
          </motion.p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-8 border border-slate-100 hover:border-electric-blue/20 shadow-xs hover:shadow-xl transition-all relative group"
                id={`service-card-${item.id}`}
              >
                {/* Decorative Pill Top Left */}
                <div className="absolute top-8 right-8 text-[10px] font-mono font-bold tracking-widest text-[#B2C3DA] group-hover:text-electric-blue transition-colors">
                  0{index + 1}
                </div>

                {/* Styled Icon Wrapper */}
                <div className={`mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-electric-blue/5 text-electric-blue border border-electric-blue/10 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300`}>
                  <IconComponent className="w-7 h-7" />
                </div>

                {/* Card Title */}
                <h3 className="font-display text-xl font-bold text-navy-dark tracking-tight mb-3 group-hover:text-electric-blue transition-colors">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="font-sans text-slate-500 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Feature Mini Badges */}
                <ul className="space-y-2 mb-8 border-t border-slate-50 pt-4">
                  {item.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center text-xs font-medium text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-electric-blue/80 mr-2 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Interactive CTA to get free audit on click */}
                <button
                  type="button"
                  onClick={() => handleLearnMore(item.formValue)}
                  className="font-display text-sm font-bold text-electric-blue group-hover:text-navy-dark inline-flex items-center space-x-1.5 hover:underline focus:outline-none"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic conversion nudge below services */}
        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="inline-flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 bg-white px-6 py-4 rounded-full border border-slate-100 shadow-sm"
          >
            <span className="font-sans text-sm font-semibold text-slate-600">
              Not sure which IT architecture is right for you?
            </span>
            <a
              href="#contact"
              className="font-display text-sm font-extrabold text-electric-blue hover:text-navy-dark hover:underline flex items-center"
            >
              Request a free baseline infrastructure report
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
