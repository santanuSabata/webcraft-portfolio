import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { skillCategories } from '../data' 

// ── Tab bar ────────────────────────────────────────────────────────────────

 const SkillBar = ({ name, level }) => (
  <div className="mb-5">
    <div className="flex justify-between mb-2">
      <span className="text-sm font-medium text-slate-200">{name}</span>
      <span className="text-sm text-slate-400">{level}%</span>
    </div>
    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full"
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section id="skillscate" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-blue-500 font-medium uppercase tracking-wide text-sm mb-3">Expertise</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Competencies</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full"></div>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-slate-800/40 backdrop-blur-md border border-slate-700 p-6 md:p-8 rounded-2xl hover:border-blue-500/30 transition-colors"
            >
              <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-2">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <SkillBar key={sIdx} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;