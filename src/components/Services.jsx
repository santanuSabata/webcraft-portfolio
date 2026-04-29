 
import React from 'react';
import { Rocket, RefreshCw, Cloud, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { servicesData } from '../data' 

// ── Services ────────────────────────────────────────────────────────────────

const Services = () => {
  return (
    <section id="services" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-500 font-medium uppercase tracking-wide text-sm mb-3">
            What I Offer
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Services</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full p-8 text-center bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-3xl transition-all duration-300 hover:border-blue-500/50 hover:bg-slate-800/60 group-hover:-translate-y-2">
                
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] group-hover:scale-110">
                  {/*service.icon*/}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-white mb-3 min-h-[56px] flex items-center justify-center">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;