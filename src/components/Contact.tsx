import React, { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Sparkles, AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactProps {
  selectedService: string;
  selectedMessage: string;
}

export default function Contact({ selectedService, selectedMessage }: ContactProps) {
  // Form states
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    companySize: "",
    primaryChallenge: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync props from service / plan clicks
  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({
        ...prev,
        primaryChallenge: selectedService,
      }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (selectedMessage) {
      setFormData((prev) => ({
        ...prev,
        message: selectedMessage,
      }));
    }
  }, [selectedMessage]);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) tempErrors.fullName = "Full Name is required";
    if (!formData.companyName.trim()) tempErrors.companyName = "Company Name is required";
    
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }

    // PH phone validation (e.g. 9171234567 or 09171234567 or standard landline)
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone Number is required";
    } else {
      const cleanPhone = formData.phone.replace(/\D/g, "");
      if (cleanPhone.length < 9) {
        tempErrors.phone = "Please enter a valid phone number (e.g., 917 123 4567)";
      }
    }

    if (!formData.companySize) tempErrors.companySize = "Please select your company size";
    if (!formData.primaryChallenge) tempErrors.primaryChallenge = "Please select your primary challenge";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear specific error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate real high-performing server post API
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Clean form fields
      setFormData({
        fullName: "",
        companyName: "",
        email: "",
        phone: "",
        companySize: "",
        primaryChallenge: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 font-display">
          <div className="inline-block bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Strategic Alignment Audit
          </div>
          <h2 className="text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight">
            Get Your Free Baseline IT Audit Today
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
            No obligation. No sales pressure. Just honest data diagnostics and actionable alignment blueprints from local certified IT experts.
          </p>
        </div>

        {/* Form & Info Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Contact Form Left Column */}
          <div className="lg:col-span-7 bg-[#FCFDFE] border border-slate-100 rounded-3xl p-6 sm:p-10 shadow-lg" id="form-container">
            
            {/* Header tag */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
              <span className="font-sans text-xs font-extrabold tracking-widest text-[#B2C3DA] uppercase flex items-center gap-1.5">
                ⚡ We respond within 1 business day
              </span>
              <span className="font-sans text-[11px] font-bold text-green-500 flex items-center">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block mr-1 animate-ping" />
                Active Slots Open
              </span>
            </div>

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Juan Dela Cruz"
                        className={`w-full font-sans text-sm rounded-xl px-4 py-3.5 border focus:outline-none transition-all ${
                          errors.fullName
                            ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                        }`}
                      />
                      {errors.fullName && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    {/* Company Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="companyName" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        id="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enterprise Corp PH"
                        className={`w-full font-sans text-sm rounded-xl px-4 py-3.5 border focus:outline-none transition-all ${
                          errors.companyName
                            ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                        }`}
                      />
                      {errors.companyName && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.companyName}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Work Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="juan@company.ph"
                        className={`w-full font-sans text-sm rounded-xl px-4 py-3.5 border focus:outline-none transition-all ${
                          errors.email
                            ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                        }`}
                      />
                      {errors.email && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.email}
                        </span>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-sans font-bold text-sm text-slate-400">
                          +63
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          id="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="917 123 4567"
                          className={`w-full font-sans text-sm rounded-xl pl-12 pr-4 py-3.5 border focus:outline-none transition-all ${
                            errors.phone
                              ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                              : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Company Size */}
                    <div className="space-y-1.5">
                      <label htmlFor="companySize" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Company Size <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="companySize"
                        id="companySize"
                        value={formData.companySize}
                        onChange={handleChange}
                        className={`w-full font-sans text-sm rounded-xl px-4 py-3.5 border focus:outline-none transition-all ${
                          errors.companySize
                            ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                        }`}
                      >
                        <option value="">Select Headcount...</option>
                        <option value="1-10">1 - 10 employees</option>
                        <option value="11-50">11 - 50 employees</option>
                        <option value="51-200">51 - 200 employees</option>
                        <option value="200+">200+ employees</option>
                      </select>
                      {errors.companySize && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.companySize}
                        </span>
                      )}
                    </div>

                    {/* IT Challenge */}
                    <div className="space-y-1.5">
                      <label htmlFor="primaryChallenge" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                        Primary IT Challenge <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="primaryChallenge"
                        id="primaryChallenge"
                        value={formData.primaryChallenge}
                        onChange={handleChange}
                        className={`w-full font-sans text-sm rounded-xl px-4 py-3.5 border focus:outline-none transition-all ${
                          errors.primaryChallenge
                            ? "border-red-400 bg-red-50/20 focus:border-red-500 focus:ring-2 focus:ring-red-100"
                            : "border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10"
                        }`}
                      >
                        <option value="">Select Main Issue...</option>
                        <option value="Support">Managed IT Support / Downtime</option>
                        <option value="Security">Cybersecurity / Regulatory Audit</option>
                        <option value="Cloud">Cloud Migration & Microsoft 365</option>
                        <option value="Network">Unstable Offices LAN / Wi-Fi</option>
                        <option value="Other">Other Consultancy & Procurement</option>
                      </select>
                      {errors.primaryChallenge && (
                        <span className="text-red-500 text-xs flex items-center font-sans mt-1">
                          <AlertCircle className="w-3.5 h-3.5 mr-1" />
                          {errors.primaryChallenge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Message (Optional) */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="font-sans text-xs font-bold uppercase tracking-wide text-navy-dark block">
                      Additional Message or Requirements (Optional)
                    </label>
                    <textarea
                      name="message"
                      id="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Please let us know any specific problems, device count, or office locations..."
                      className="w-full font-sans text-sm rounded-xl px-4 py-3.5 border border-slate-200 bg-white focus:border-electric-blue focus:ring-2 focus:ring-electric-blue/10 focus:outline-none transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="font-display w-full py-4 rounded-xl text-[13px] font-extrabold uppercase tracking-widest text-[#0B1F3A] bg-warm-gold hover:bg-gold-hover transition-colors shadow-lg animate-pulse-glow hover:animate-none flex items-center justify-center space-x-2 disabled:opacity-55 disabled:cursor-not-allowed"
                    id="submit-form-btn"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-navy-dark border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Claim My Free IT Audit →</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 text-green-500 flex items-center justify-center border border-green-150 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-black text-navy-dark tracking-tight">
                      Thank You! Proposal Initiated.
                    </h3>
                    <p className="font-sans text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
                      We have received your baseline diagnostic request. A certified NexaCore Lead Systems Architect will contact you within <strong>1 business day</strong>.
                    </p>
                  </div>

                  <div className="bg-light-bg rounded-2xl p-5 border border-slate-100 max-w-md mx-auto text-left space-y-2">
                    <span className="font-sans text-[10px] font-extrabold text-electric-blue uppercase tracking-widest block">
                      Next Step Timeline:
                    </span>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed">
                      1. Check your email for a briefing questions document.<br />
                      2. We schedule a remote 15-minute diagnostic baseline scan.<br />
                      3. Present physical cybersecurity roadmaps with guaranteed SLA clauses.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="font-display font-bold text-xs text-electric-blue hover:underline focus:outline-none"
                  >
                    Submit another audit request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Details Right Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h3 className="font-display text-xl font-bold text-navy-dark tracking-tight">
                Our Headquarters
              </h3>
              
              <div className="space-y-4">
                {/* Location */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-slate-50 p-2.5 border border-slate-100 rounded-lg text-electric-blue shrink-0 mt-0.5">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Office Address
                    </span>
                    <p className="font-sans text-sm text-slate-600 font-medium leading-relaxed">
                      Unit 12, One Corporate Centre, Ortigas Center,<br />
                      Meralco Ave. corner Julia Vargas Ave., Pasig City,<br />
                      Metro Manila, Philippines 1605
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-slate-50 p-2.5 border border-slate-100 rounded-lg text-electric-blue shrink-0 mt-0.5">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Phone Number (Landline)
                    </span>
                    <p className="font-sans text-sm text-slate-600 font-bold">
                      +63 (2) 8543-9821
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-slate-50 p-2.5 border border-slate-100 rounded-lg text-electric-blue shrink-0 mt-0.5">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Support & Audit Email
                    </span>
                    <p className="font-sans text-sm text-slate-600 font-semibold hover:text-electric-blue transition-colors">
                      <a href="mailto:hello@nexacoreit.ph">hello@nexacoreit.ph</a>
                    </p>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-slate-50 p-2.5 border border-slate-100 rounded-lg text-electric-blue shrink-0 mt-0.5">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">
                      Office Support Hours
                    </span>
                    <p className="font-sans text-sm text-slate-600 font-medium whitespace-pre-line leading-relaxed">
                      Mon–Fri: 8:00 AM – 6:00 PM<br />
                      <strong className="text-electric-blue font-bold">Emergency Operations support: 24/7/365 active</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Vector/Canvas Mockup (Vandalism-Free & Fully styled visually) */}
            <div className="bg-light-bg rounded-2xl border border-slate-100 p-4 relative overflow-hidden" id="map-placeholder">
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
                📍 Ortigas Center Transit Node
              </span>
              
              {/* Responsive Styled Vector Graphic Representation representing Ortigas roads */}
              <div className="h-44 bg-[#E2E8F0] rounded-xl relative border border-slate-150 overflow-hidden select-none">
                {/* Simulated Grid Road Map */}
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Road vector representations */}
                <div className="absolute top-1/2 left-0 right-0 h-4 bg-white transform -translate-y-1/2 border-y border-slate-200" />
                <div className="absolute top-0 bottom-0 left-1/3 w-4 bg-white border-x border-slate-200" />
                <div className="absolute top-0 bottom-0 right-1/4 w-3 bg-white border-x border-slate-200" />

                {/* Road Labels (Mocked) */}
                <span className="absolute top-[45%] left-2 font-mono text-[8px] text-slate-400 font-semibold tracking-wider">
                  Julia Vargas Ave.
                </span>
                <span className="absolute right-2 top-2 font-mono text-[8px] text-slate-400 font-semibold tracking-wider rotate-90">
                  Meralco Ave.
                </span>

                {/* Pulsing Pin Marker pointing to Ortigas One Corporate Centre */}
                <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-[80%] flex flex-col items-center">
                  <div className="relative">
                    <span className="absolute inline-flex h-10 w-10 rounded-full bg-electric-blue/40 animate-ping" />
                    <div className="relative z-10 w-5 h-5 rounded-full bg-electric-blue flex items-center justify-center border-2 border-white shadow-md">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                  </div>
                  
                  {/* Floating tooltip */}
                  <div className="bg-navy-dark text-white rounded-lg px-2.5 py-1.5 border border-white/10 mt-1 shadow-lg text-[9px] font-sans font-extrabold whitespace-nowrap">
                    One Corporate Centre
                  </div>
                </div>
              </div>
              
              {/* Map Actions helper bar */}
              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                <span>© 2026 NexaCore Geolocation system</span>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-electric-blue hover:underline font-bold"
                >
                  Get Directions →
                </a>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
