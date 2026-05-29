/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import HowItWorks from "./components/HowItWorks";
import Industries from "./components/Industries";
import Pricing, { PricingPlan } from "./components/Pricing";
import Stats from "./components/Stats";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedMessage, setSelectedMessage] = useState("");

  const handleSelectService = (service: string) => {
    setSelectedService(service);
    setSelectedMessage(`Hi, we would like to schedule a free cybersecurity & IT audit focusing on Managed ${service} systems.`);
  };

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedService(plan.formValue);
    setSelectedMessage(plan.msg);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans select-text">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <LogoMarquee />
        <Services onSelectService={handleSelectService} />
        <WhyChooseUs />
        <HowItWorks />
        <Industries />
        <Pricing onSelectPlan={handleSelectPlan} />
        <Stats />
        <Testimonials />
        <Contact selectedService={selectedService} selectedMessage={selectedMessage} />
      </main>
      <Footer />
    </div>
  );
}

