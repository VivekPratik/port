'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="bg-[#462C7D] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">
          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#FF70BF]/20 flex items-center justify-center border-2 border-[#FF70BF]/30">
                <GraduationCap className="text-[#FF70BF]" size={32} />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">Education</h3>
            </div>
            
            <div className="glass p-10 border-l-8 border-[#FF70BF] w-full group hover:bg-white/5 transition-all duration-500">
              <h4 className="text-2xl font-black text-white mb-3 group-hover:text-[#FF70BF] transition-colors leading-none">Central University of Haryana</h4>
              <p className="text-[#D552A3] font-black text-lg mb-6 uppercase tracking-widest">B.Tech in Computer Science</p>
              <div className="pt-6 border-t border-white/10 flex justify-center lg:justify-start">
                <span className="text-white/50 font-black tracking-widest text-base">2021 – 2025</span>
              </div>
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#D552A3]/20 flex items-center justify-center border-2 border-[#D552A3]/30">
                <Award className="text-[#D552A3]" size={32} />
              </div>
              <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter">Certifications</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {[
                { title: "Google Generative AI", issuer: "GDSC CUH" },
                { title: "Young Professional", issuer: "TCS iON" },
                { title: "Content Creation", issuer: "FilterCopy" },
                { title: "Space Technology", issuer: "ISRO (IIRS)" }
              ].map((cert, idx) => (
                <div key={idx} className="flex flex-col p-6 bg-white/5 border-2 border-white/5 hover:border-[#FF70BF]/30 transition-all duration-500 group">
                  <span className="text-white font-black text-lg mb-1 group-hover:text-[#FF70BF] transition-colors">{cert.title}</span>
                  <span className="text-white/40 text-xs font-black uppercase tracking-widest">{cert.issuer}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Education;
