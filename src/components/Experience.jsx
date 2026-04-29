import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experienceData } from '../data'
import { Calendar, Briefcase, MapPin } from 'lucide-react';

// ── Tab bar ────────────────────────────────────────────────────────────────

  const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-blue-500 font-medium uppercase tracking-widest text-sm mb-3">
            Career Journey
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-700 md:-translate-x-px"></div>

          {experienceData.map((item, index) => (
            <div 
              key={index} 
              className={`relative flex items-start mb-12 flex-row ${
                item.side === 'right' ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 -translate-x-1/2 mt-6 z-10 ring-4 ring-slate-900"></div>

              {/* Card */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] p-6 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl hover:border-blue-500/50 transition-colors ${
                item.side === 'left' ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}>
                {/* Date */}
                <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mb-2">
                  <Calendar size={16} />
                  {item.year}
                </div>

                {/* Job Info */}
                <h3 className="text-lg font-bold text-white mb-1">{item.role}</h3>
                
                <div className="flex flex-col gap-1 mb-4">
                  <p className="text-slate-300 text-sm flex items-center gap-2">
                    <Briefcase size={14} className="text-slate-500" />
                    {item.company}
                  </p>
                  <p className="text-slate-400 text-xs flex items-center gap-2">
                    <MapPin size={14} className="text-slate-500" />
                    {item.location}
                  </p>
                </div>

                {/* Bullets */}
                <ul className="space-y-2">
                  {item.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;