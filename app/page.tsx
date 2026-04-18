import ScrollyCanvas from '@/components/ScrollyCanvas';
import Overlay from '@/components/Overlay';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Education from '@/components/Education';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Scrollytelling Section */}
      <section className="relative">
        <Overlay />
        <ScrollyCanvas />
      </section>

      {/* Projects Grid Section */}
      <Projects />

      {/* Experience Section */}
      <Experience />

      {/* Skills Section */}
      <Skills />

      {/* Education & Certs */}
      <Education />

      {/* Modern Footer */}
      <footer className="bg-[#462C7D] py-24 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="max-w-3xl mb-16">
            <h4 className="text-4xl md:text-[5rem] font-black text-white mb-6 uppercase tracking-tighter leading-none">LET'S CONNECT.</h4>
            <p className="text-[#FF70BF] text-lg md:text-xl font-bold mb-8 opacity-80">
              Transforming complex data into intelligent, cross-platform experiences.
            </p>
            <div className="flex flex-col gap-4 items-center">
              <a href="mailto:pratikvivek008@gmail.com" className="text-white font-black text-2xl md:text-3xl hover:text-[#FF70BF] transition-colors tracking-tighter decoration-2 underline-offset-4 underline decoration-[#D552A3]/30 hover:decoration-[#FF70BF]">
                pratikvivek008@gmail.com
              </a>
              <p className="text-white/40 font-black text-base tracking-[0.3em] uppercase mt-2">+91 9570125138 • Ranchi, Jharkhand</p>
            </div>
          </div>
          
          <div className="w-full h-[1px] bg-white/10 mb-16"></div>

          <div className="flex flex-col md:flex-row justify-between items-center w-full gap-12">
            <div className="flex gap-10 items-center">
              <a href="https://www.linkedin.com/in/vivek-pratik/" target="_blank" className="text-white font-bold hover:text-[#FF70BF] transition-all text-lg uppercase tracking-widest">LinkedIn</a>
              <a href="https://github.com/VivekPratik" target="_blank" className="text-white font-bold hover:text-[#FF70BF] transition-all text-lg uppercase tracking-widest">GitHub</a>
              <a href="#" className="text-white font-bold hover:text-[#FF70BF] transition-all text-lg uppercase tracking-widest">Twitter</a>
            </div>
            
            <nav className="flex gap-10 text-sm font-black uppercase tracking-[0.3em] text-white/30">
              <a href="#work" className="hover:text-white transition-colors">Works</a>
              <a href="#experience" className="hover:text-white transition-colors">Experience</a>
              <a href="#skills" className="hover:text-white transition-colors">Skills</a>
              <a href="#education" className="hover:text-white transition-colors">Education</a>
            </nav>
          </div>
          
          <div className="mt-32 text-[11px] text-white/20 font-black uppercase tracking-[0.5em] flex flex-col md:flex-row gap-4 items-center">
            <p>© 2026 VIVEK PRATIK. ALL RIGHTS RESERVED.</p>
            <span className="hidden md:block">•</span>
            <p>DESIGNED FOR INNOVATION</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
