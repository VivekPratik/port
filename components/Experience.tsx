'use client';

import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    company: "DremaAI Technologies LLP",
    role: "AI and Data Engineer",
    period: "Aug 2025 – Dec 2025",
    location: "Noida, India",
    points: [
      "Worked on handling and organizing data using MongoDB and basic SQL.",
      "Used AI-based tools to automate tasks and improve workflow efficiency.",
      "Cleaned and prepared datasets for machine learning projects."
    ]
  },
  {
    company: "Aztech Engineering Technology Pvt. Ltd.",
    role: "Android Developer Intern",
    period: "Aug 2024 – Sept 2024",
    location: "Patna, India",
    points: [
      "Tested and debugged applications using Logcat, Profiler, and Android Emulator.",
      "Mastered building blocks of Android apps like Activities, Fragments, and Views."
    ]
  },
  {
    company: "Webelectica",
    role: "Frontend Development Intern",
    period: "Jul 2023 – Aug 2023",
    location: "Ranchi, India",
    points: [
      "Managed GitHub repositories to improve team workflows and version control.",
      "Implemented a responsive portfolio website (5+ pages) using HTML, CSS, and JS.",
      "Optimized DOM manipulation and API calls to improve client-side performance."
    ]
  }
];

const Experience: React.FC = () => {
  return (
    <section id="experience" className="bg-[#462C7D] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        <h2 className="text-sm uppercase tracking-[0.4em] text-[#FF70BF] mb-4 font-bold text-center">Journey</h2>
        <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter text-center mb-16">EXPERIENCE.</h3>

        <div className="space-y-12 w-full">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-8 md:p-12 border-b-4 border-[#FF70BF] hover:border-white/20 transition-all duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D552A3] to-[#FF70BF] opacity-0 group-hover:opacity-10 transition-opacity blur-3xl" />
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 text-center md:text-left">
                <div>
                  <h4 className="text-2xl md:text-3xl font-black text-white group-hover:text-[#FF70BF] transition-colors leading-tight">{exp.role}</h4>
                  <p className="text-[#D552A3] font-bold text-lg uppercase tracking-widest mt-1">{exp.company}</p>
                </div>
                <div className="md:text-right">
                  <p className="text-white font-black text-base md:text-lg">{exp.period}</p>
                  <p className="text-white/40 font-medium tracking-wide text-sm">{exp.location}</p>
                </div>
              </div>
              <ul className="space-y-4">
                {exp.points.map((point, i) => (
                  <li key={i} className="flex gap-4 text-white/70 text-base md:text-lg font-medium leading-relaxed">
                    <span className="text-[#FF70BF] font-black">→</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
