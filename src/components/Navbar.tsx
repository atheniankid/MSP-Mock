import { useState, useEffect } from "react";
import { Menu, X, Hexagon, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Why Us", href: "#why-us" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Industries", href: "#industries" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-navy-dark/95 backdrop-blur-md py-4 shadow-lg border-b border-white/5"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-2 group" id="nav-logo">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-electric-blue/10 border border-electric-blue/20 group-hover:border-electric-blue/50 transition-colors">
                <Hexagon className="w-6 h-6 text-electric-blue stroke-[2]" />
                <div className="absolute w-2 h-2 bg-warm-gold rounded-full" />
              </div>
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                NexaCore<span className="text-electric-blue">.</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm font-medium text-slate-300 hover:text-white transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-electric-blue hover:after:w-full after:transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="#contact"
                className="font-display inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-bold text-navy-dark bg-warm-gold hover:bg-gold-hover transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 text-center animate-pulse-glow"
                id="nav-cta-desktop"
              >
                Get Free IT Audit
              </a>
            </div>

            {/* Mobile Hamburger Trigger */}
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-300 hover:text-white focus:outline-none p-2 rounded-lg bg-white/5"
                aria-label="Toggle menu"
                id="mobile-menu-btn"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-navy-dark/98 flex flex-col justify-center px-6 lg:hidden"
          >
            <div className="space-y-6 text-center">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ delay: 0.05 }}
                >
                  <a
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display text-2xl font-semibold text-white hover:text-electric-blue transition-colors block py-2"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-6"
              >
                <a
                  href="#contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-display inline-block w-full text-center px-6 py-4 rounded-full text-base font-bold text-navy-dark bg-warm-gold hover:bg-gold-hover transition-colors gold-glow"
                  id="nav-cta-mobile"
                >
                  Get Free IT Audit
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
