import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { certifications } from '../data'
import { achievements } from '../data'
 

// ── Tab bar ────────────────────────────────────────────────────────────────

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-500 font-medium uppercase tracking-wide text-sm mb-3">Credentials</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Certifications & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Column: Certifications */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Award className="text-blue-500" size={24} /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className={`p-5 flex items-start gap-4 rounded-2xl bg-slate-800/40 border transition-all ${
                    cert.highlighted ? 'border-blue-500/30 ring-1 ring-blue-500/20' : 'border-slate-700'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    cert.highlighted ? 'bg-gradient-to-br from-blue-600 to-emerald-500' : 'bg-slate-700'
                  }`}>
                    <Award size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-100">{cert.title}</p>
                    <p className="text-sm text-slate-400">{cert.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Key Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" size={24} /> Key Achievements
            </h3>
            <div className="space-y-4">
              {achievements.map((text, index) => (
                <div 
                  key={index}
                  className="p-5 flex items-center gap-4 bg-slate-800/40 border border-slate-700 rounded-2xl hover:border-emerald-500/30 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 flex-shrink-0" />
                  <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;