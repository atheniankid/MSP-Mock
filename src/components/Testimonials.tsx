import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      quote: "NexaCore transformed how we handle IT. Their team feels like our own in-house department — highly responsive, knowledgeable, and always proactive in preventing local ISP bottlenecks.",
      initials: "MS",
      avatarBg: "bg-electric-blue/10 text-electric-blue",
      name: "Maria Santos",
      title: "Operations Manager",
      company: "RetailMart Philippines",
      rating: 5,
    },
    {
      quote: "We moved our entire office infrastructure to the cloud in 2 weeks with zero service downtime. The local NexaCore helpdesk team guided our agents through every step seamlessly.",
      initials: "JV",
      avatarBg: "bg-warm-gold/10 text-warm-gold",
      name: "Jeric Villanueva",
      title: "IT Head",
      company: "MegaLogistics Corp",
      rating: 5,
    },
    {
      quote: "Their regulatory cybersecurity audit revealed critical gaps in our patient record systems that we didn't even know existed. They brought us under full NPC alignment in under a month.",
      initials: "AR",
      avatarBg: "bg-indigo-50 text-indigo-600",
      name: "Dr. Ana Reyes",
      title: "Clinic Director",
      company: "MediCare Plus Davao",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-light-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-electric-blue/10 border border-electric-blue/20 text-electric-blue text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            Client Success Stories
          </div>
          <h2 className="font-display text-3.5xl sm:text-4xl font-extrabold text-navy-dark tracking-tight">
            What Our Clients Across the Philippines Say
          </h2>
          <p className="font-sans text-slate-500 text-sm sm:text-base leading-relaxed">
            Read from operations directors, clinic administrators, and enterprise technology executives who depend on NexaCore for zero downtime.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-slate-100 hover:border-slate-200 shadow-sm relative hover:shadow-xl transition-all flex flex-col justify-between"
            >
              {/* Star Ratings & Quote Icon */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-1">
                  {[...Array(rev.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="w-4 h-4 text-warm-gold fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-slate-100 transform rotate-180" />
              </div>

              {/* Testimonial Quote */}
              <p className="font-sans text-slate-600 text-sm italic leading-relaxed mb-8 flex-grow">
                "{rev.quote}"
              </p>

              {/* Reviewer Details Block */}
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-50">
                {/* Initial circle avatar */}
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-sm ${rev.avatarBg}`}>
                  {rev.initials}
                </div>
                
                {/* Name, Title */}
                <div>
                  <h4 className="font-display text-sm font-bold text-navy-dark tracking-tight">
                    {rev.name}
                  </h4>
                  <p className="font-sans text-[11px] text-slate-400 font-medium">
                    {rev.title} &middot; <span className="text-slate-500 font-semibold">{rev.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
