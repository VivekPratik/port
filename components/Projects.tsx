'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Github = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projects = [
  {
    title: "Chat Application",
    category: "Flutter / Dart / Real-time",
    description: "Developed a real-time chat application with cross-platform messaging and a clean UI.",
    color: "from-[#831C91]/30 to-[#D552A3]/30",
    link: "https://github.com/VivekPratik"
  },
  {
    title: "Personal Portfolio",
    category: "ReactJS / HTML / CSS",
    description: "Created a responsive personal portfolio website showcasing projects and skills.",
    color: "from-[#D552A3]/30 to-[#FF70BF]/30",
    link: "https://vivekpratik.github.io/PORTfolio/"
  },
  {
    title: "AI Data Processing",
    category: "Python / MongoDB / SQL",
    description: "Cleaning and preparing datasets for machine learning projects using ETL basics.",
    color: "from-[#462C7D]/30 to-[#831C91]/30",
    link: "https://github.com/VivekPratik"
  },
  {
    title: "Android Foundations",
    category: "Java / Kotlin / Android Studio",
    description: "Mastering blocks of Android apps like Activities, Fragments, and Views.",
    color: "from-[#FF70BF]/30 to-[#D552A3]/30",
    link: "https://github.com/VivekPratik"
  }
];

const Projects: React.FC = () => {
  return (
    <section id="work" className="relative z-20 bg-[#462C7D] py-32 px-8 md:px-24 border-t border-white/5">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex flex-col items-center mb-24">
          <h2 className="text-sm uppercase tracking-[0.4em] text-[#FF70BF] mb-4 font-bold">Selected Works</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-8">FEATURED PROJECTS.</h3>
          <a href="https://github.com/VivekPratik" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white border-2 border-[#FF70BF]/50 px-8 py-3 hover:bg-[#FF70BF] hover:border-[#FF70BF] hover:text-white transition-all duration-500 font-bold tracking-widest uppercase text-xs">
            <Github size={18} />
            Explore More on GitHub
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              className={`glass-card group relative overflow-hidden p-8 md:p-12 h-[400px] flex flex-col justify-end text-left`}
            >
              {/* Decorative Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-100 transition-opacity duration-700`} />
              
              <div className="relative z-10 w-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#FF70BF] font-black border-l-2 border-[#FF70BF] pl-3 block">{project.category}</span>
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-12 h-12 border-2 border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#462C7D] transition-all duration-500 transform group-hover:rotate-45">
                    <ArrowUpRight size={24} />
                  </a>
                </div>
                <h4 className="text-2xl md:text-3xl font-black text-white mb-4 tracking-tight leading-none">{project.title}</h4>
                <p className="text-gray-300 text-base max-w-sm line-clamp-3 font-medium leading-relaxed opacity-80">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
