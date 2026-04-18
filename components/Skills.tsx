'use client';

import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    name: "Languages",
    skills: ["C", "C++", "JavaScript", "Python", "HTML", "CSS", "Dart"]
  },
  {
    name: "Databases & Data",
    skills: ["SQL", "MongoDB", "Data Cleaning", "Data Processing", "ETL Basics"]
  },
  {
    name: "Libraries & Frameworks",
    skills: ["NodeJS", "Express.JS", "ReactJS", "NumPy", "Pandas", "Flutter"]
  },
  {
    name: "Tools & OS",
    skills: ["Linux", "Android Studio", "VSCode", "GitHub", "Git"]
  }
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="bg-[#462C7D] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-sm uppercase tracking-[0.4em] text-[#FF70BF] mb-4 font-bold">Toolkit</h2>
        <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-16 uppercase">SKILLS & TOOLS.</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 border-l-4 border-[#FF70BF] flex flex-col items-center group hover:bg-white/5 transition-all duration-500"
            >
              <h4 className="text-[#FF70BF] font-black text-sm uppercase mb-8 tracking-[0.2em]">{category.name}</h4>
              <div className="flex flex-wrap justify-center gap-3">
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    className="px-6 py-3 border-2 border-white/10 bg-white/5 text-white font-bold hover:bg-[#FF70BF] hover:border-[#FF70BF] transition-all cursor-default text-sm"
                  >
                    {skill}
                  </span>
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
