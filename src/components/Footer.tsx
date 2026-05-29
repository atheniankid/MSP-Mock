import { Hexagon, Linkedin, Facebook, Twitter, ShieldAlert } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-slate-300 border-t border-white/5 py-16" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Split Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Tagline branding */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#" className="flex items-center space-x-2 group">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-electric-blue/10 border border-electric-blue/20">
                <Hexagon className="w-5.5 h-5.5 text-electric-blue stroke-[2]" />
                <div className="absolute w-1.5 h-1.5 bg-warm-gold rounded-full" />
              </div>
              <span className="font-display text-lg font-black tracking-tight text-white">
                NexaCore<span className="text-electric-blue">.</span>
              </span>
            </a>
            
            <p className="font-sans text-sm text-slate-400 leading-relaxed max-w-xs">
              Empowering growing Philippine SMEs and enterprises through smarter, highly secure, and proactive managed IT solutions.
            </p>

            {/* Social channels */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-electric-blue border border-white/5 hover:border-electric-blue flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-0.5"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-electric-blue border border-white/5 hover:border-electric-blue flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-0.5"
                title="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8.5 h-8.5 rounded-lg bg-white/5 hover:bg-electric-blue border border-white/5 hover:border-electric-blue flex items-center justify-center text-slate-300 hover:text-white transition-all transform hover:-translate-y-0.5"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quicklinks Columns */}
          <div className="grid grid-cols-2 lg:grid-cols-8 lg:col-span-8 gap-8">
            
            {/* Services navigation */}
            <div className="lg:col-span-3 space-y-4">
              <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white">
                Core Services
              </h5>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li><a href="#services" className="hover:text-white hover:underline transition-colors">Managed IT Support</a></li>
                <li><a href="#services" className="hover:text-white hover:underline transition-colors">Cybersecurity Systems</a></li>
                <li><a href="#services" className="hover:text-white hover:underline transition-colors">Cloud Migrations</a></li>
                <li><a href="#services" className="hover:text-white hover:underline transition-colors">Network Infrastructures</a></li>
                <li><a href="#services" className="hover:text-white hover:underline transition-colors">Baseline Diagnostics</a></li>
              </ul>
            </div>

            {/* Corporate */}
            <div className="lg:col-span-2 space-y-4">
              <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white">
                Company
              </h5>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li><a href="#" className="hover:text-white hover:underline transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white hover:underline transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white hover:underline transition-colors">Partner Network</a></li>
                <li><a href="#" className="hover:text-white hover:underline transition-colors">Pasig Office NOC</a></li>
              </ul>
            </div>

            {/* Resources link lists */}
            <div className="lg:col-span-3 space-y-4">
              <h5 className="font-display text-xs font-bold uppercase tracking-widest text-white">
                Compliance & Laws
              </h5>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-2" />
                  <span>DPA RA 10173 Audit</span>
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-2" />
                  <span>NPC Registration No.</span>
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-2" />
                  <span>DICT Security Ready</span>
                </li>
                <li className="flex items-center">
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-2" />
                  <span>DTI Registered Unit</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom copyright alignment bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400 text-center md:text-left">
          <p className="font-sans">
            &copy; {currentYear} NexaCore IT Solutions. All rights reserved. &middot; Registered with DTI Philippines / National Privacy Commission (NPC).
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-medium">
            <a href="#" className="hover:text-white underline">Privacy Policy</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white underline">Terms of Service</a>
            <span>&middot;</span>
            <a href="#" className="hover:text-white underline">NPC Governance Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
