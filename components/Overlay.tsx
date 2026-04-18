'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Overlay: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: Center (0% - 20%)
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

  // Section 2: Center (25% - 50%)
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.35, 0.45, 0.55], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.55], [100, -100]);

  // Section 3: Center (60% - 85%)
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.7, 0.8, 0.95], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.95], [100, -100]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none h-[500vh]">
      {/* Sticky wrapper for content */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-8 md:p-20 overflow-hidden">
        
        {/* Section 1 - Centered */}
        <motion.div 
          style={{ opacity: opacity1, y: y1, scale: scale1 }}
          className="absolute text-center max-w-5xl"
        >
          <h1 className="text-5xl md:text-[7rem] font-black tracking-tighter text-white leading-[0.9]">
            VIVEK PRATIK. <br />
            <span className="text-[#FF70BF] text-2xl md:text-4xl font-light tracking-[0.2em] block mt-4 uppercase">AI & DATA ENGINEER</span>
          </h1>
        </motion.div>

        {/* Section 2 - Centered */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute text-center max-w-4xl"
        >
          <h2 className="text-3xl md:text-6xl font-bold text-white leading-tight uppercase tracking-tight">
            CRAFTING <br /> 
            <span className="bg-gradient-to-r from-[#D552A3] to-[#FF70BF] bg-clip-text text-transparent">INTELLIGENT</span> <br />
            SYSTEMS.
          </h2>
        </motion.div>

        {/* Section 3 - Centered */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute text-center max-w-4xl"
        >
          <h2 className="text-3xl md:text-6xl font-bold text-white leading-tight uppercase tracking-tighter">
            AI, ANDROID & <br /> 
            <span className="italic text-[#FF70BF]">FULL STACK.</span>
          </h2>
        </motion.div>

      </div>
    </div>
  );
};

export default Overlay;
