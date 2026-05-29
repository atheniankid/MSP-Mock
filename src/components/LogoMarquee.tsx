import { ShieldCheck, Database, CircleDot } from "lucide-react";

export default function LogoMarquee() {
  const logos = [
    { name: "RetailMart PH", industry: "Retail" },
    { name: "MegaLogistics", industry: "Freight" },
    { name: "BDO Consulting", industry: "Finance" },
    { name: "MetroCare Davao", industry: "Healthcare" },
    { name: "AsiaPrime BPO", industry: "BPO" },
    { name: "Ayalaland Partners", industry: "Real Estate" },
    { name: "San Miguel Dist.", industry: "Logistics" },
    { name: "GlobeFinance", industry: "Banking" },
  ];

  // Double the list to have enough content for seamless infinite looping
  const marqueeItems = [...logos, ...logos, ...logos];

  return (
    <div className="bg-white py-12 border-y border-slate-100 overflow-hidden relative" id="logo-marquee-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <p className="font-sans text-xs font-bold uppercase tracking-widest text-slate-400">
          Trusted by growing businesses across the Philippines
        </p>
      </div>

      <div className="relative w-full flex overflow-x-hidden">
        {/* Left and Right Fade overlays for seamless premium blend */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center space-x-12 md:space-x-16 py-2">
          {marqueeItems.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center space-x-2 shrink-0 bg-slate-50/80 px-5 py-2.5 rounded-xl border border-slate-100 shadow-xs hover:border-electric-blue/20 transition-all cursor-default"
            >
              <CircleDot className="w-4 h-4 text-slate-300" />
              <div>
                <span className="font-display font-bold text-sm tracking-tight text-slate-600 block">
                  {logo.name}
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                  {logo.industry}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
