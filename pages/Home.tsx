
import React, { useState, useRef } from 'react';
import { Hero } from '../components/sections/Hero';
import { PROJECTS } from '../constants';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, Database, Globe, Smartphone, ExternalLink } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const SkillCard: React.FC<{ title: string; icon: React.ReactNode; items: string[] }> = ({ title, icon, items }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out the coordinates for 3D tilt and glow
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  // Map mouse position to rotation values for subtle 3D tilt
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  // Dynamic shadow that moves opposite to the cursor for depth
  const shadowX = useTransform(mouseXSpring, [-0.5, 0.5], [20, -20]);
  const shadowY = useTransform(mouseYSpring, [-0.5, 0.5], [20, -20]);
  const cardShadow = useTransform(
    [shadowX, shadowY],
    ([sx, sy]) => `${sx}px ${sy}px 50px -10px rgba(0, 0, 0, 0.7)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalize mouse position from -0.5 to 0.5
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div 
      className="perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div 
        ref={cardRef}
        style={{
          rotateX,
          rotateY,
          boxShadow: cardShadow,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ 
          scale: 1.04, 
          translateZ: 30,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="group relative p-8 rounded-[2rem] bg-neutral-900/60 border border-white/5 hover:border-blue-500/40 overflow-hidden transition-colors duration-500"
      >
        {/* Dynamic Multi-layered Cursor Glow */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: useTransform(
              [mouseXSpring, mouseYSpring],
              ([xVal, yVal]) => {
                const xPos = (xVal as number + 0.5) * 100;
                const yPos = (yVal as number + 0.5) * 100;
                return `
                  radial-gradient(400px circle at ${xPos}% ${yPos}%, rgba(59, 130, 246, 0.2), transparent 80%),
                  radial-gradient(100px circle at ${xPos}% ${yPos}%, rgba(255, 255, 255, 0.1), transparent 40%)
                `;
              }
            ),
          }}
        />

        {/* Content with translateZ for real depth */}
        <div style={{ transform: "translateZ(60px)" }} className="relative z-20">
          <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-8 group-hover:bg-blue-500/20 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-700 shadow-xl shadow-black/20">
            {icon}
          </div>
          <h3 className="text-2xl font-bold text-white mb-5 group-hover:text-blue-50 transition-colors tracking-tight font-sans italic-">{title}</h3>
          <ul className="space-y-4">
            {items.map((item, i) => (
              <li key={i} className="flex items-center text-sm font-medium text-neutral-400 group-hover:text-neutral-200 transition-colors">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500/20 mr-4 group-hover:bg-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.9)] transition-all duration-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Border Reflection */}
        <div className="absolute inset-0 border border-white/5 rounded-[2rem] pointer-events-none group-hover:border-blue-500/20 transition-colors duration-500" />
        
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />
      </motion.div>
    </div>
  );
};

export const Home: React.FC = () => {
  return (
    <>
      <Hero />
      
      {/* Expertise Section */}
      <section className="py-24 bg-neutral-950 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Technical Expertise</h2>
            <p className="text-neutral-400 max-w-2xl text-xl leading-relaxed font-light">
              Architecting scalable solutions across mobile and web ecosystems. Focusing on low-latency performance and high-fidelity interfaces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard 
              title="App Systems" 
              icon={<Smartphone className="w-7 h-7" />}
              items={["Flutter & Dart Core", "Firebase Architecture", "Native Performance", "CI/CD Pipelines"]}
            />
            <SkillCard 
              title="Web Engineering" 
              icon={<Globe className="w-7 h-7" />}
              items={["Modern React / Next.js", "TypeScript Integration", "Tailwind Design Systems", "State Management"]}
            />
            <SkillCard 
              title="Data & Backend" 
              icon={<Database className="w-7 h-7" />}
              items={["PHP / RESTful APIs", "MySQL Optimization", "Cloud Infrastructure", "Security Protocols"]}
            />
             <SkillCard 
              title="System Logic" 
              icon={<Code className="w-7 h-7" />}
              items={["Python Scripting", "Algorithm Design", "Version Control", "Technical Strategy"]}
            />
          </div>
        </div>
      </section>

      {/* Selected Work Preview */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Selected Work</h2>
              <p className="text-neutral-400 text-xl font-light">Engineered platforms that bridge complex logic with intuitive design.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-3 text-sm font-mono font-bold text-blue-400 hover:text-blue-300 transition-colors group">
              [VIEW_ALL_PROJECTS] <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {PROJECTS.map((project) => (
               <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -16 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="group relative rounded-[2.5rem] overflow-hidden bg-neutral-900/40 border border-white/5 hover:border-blue-500/20 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] transition-all duration-700"
              >
                {/* Image Container with Custom Grayscale & Zoom */}
                <div className="aspect-[16/9] overflow-hidden relative">
                  <motion.div
                    className="w-full h-full"
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover opacity-60 grayscale-[0.9] contrast-[1.15] brightness-[0.75] group-hover:grayscale-0 group-hover:opacity-100 group-hover:contrast-100 group-hover:brightness-100 transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    />
                  </motion.div>
                  
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-95 group-hover:via-neutral-950/10 transition-colors duration-1000" />
                  
                  {/* Hover Floating Action with Rotation */}
                  <div className="absolute top-8 right-8 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
                    <button 
                      onClick={() => window.open(project.link, '_blank')}
                      className="px-6 py-4 rounded-2xl bg-white text-black font-black uppercase text-[10px] tracking-widest shadow-2xl hover:bg-neutral-200 transition-all duration-500 flex items-center gap-3"
                    >
                      Live Demo <ExternalLink className="w-4 h-4 transition-transform duration-700 group-hover:rotate-[15deg] group-hover:scale-110" />
                    </button>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-12 relative">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                       <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-[10px] font-mono font-bold text-blue-400 mb-6 tracking-[0.3em] uppercase border border-blue-500/20">
                        {project.category}
                       </span>
                       <h3 className="text-4xl font-bold text-white group-hover:text-blue-400 transition-colors duration-700 leading-tight tracking-tight">
                        {project.title}
                       </h3>
                    </div>
                  </div>
                  
                  <p className="text-neutral-400 text-lg leading-relaxed mb-12 line-clamp-2 group-hover:text-neutral-200 transition-colors font-light">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-4 pt-8 border-t border-white/5">
                    {project.tags.slice(0,3).map(tag => (
                      <span key={tag} className="px-5 py-2 text-[12px] font-mono font-medium rounded-xl bg-white/5 text-neutral-500 border border-white/5 group-hover:border-blue-500/20 group-hover:text-neutral-300 transition-all duration-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interactive Base Indicator */}
                <motion.div 
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"
                  initial={{ width: 0, opacity: 0 }}
                  whileHover={{ width: '100%', opacity: 1 }}
                  transition={{ duration: 1, ease: "easeInOut" }}
                />
              </motion.div>
            ))}
          </div>
          
           <div className="mt-20 flex justify-center md:hidden">
            <Link to="/projects" className="flex items-center gap-4 text-sm font-black uppercase tracking-widest text-white px-10 py-5 bg-neutral-900 rounded-[1.5rem] border border-white/10 active:scale-95 transition-all shadow-xl shadow-black/50">
              Explore All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      
      {/* Vision Section */}
      <section className="py-48 bg-neutral-950 flex items-center justify-center border-y border-white/5 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] bg-blue-700/10 rounded-full blur-[180px]" />
          <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-30" />
        </div>
        <div className="max-w-5xl px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          >
            <blockquote className="text-4xl md:text-6xl font-bold leading-[1.1] text-white mb-16 tracking-tighter">
              "Code is not written to run. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-200">It’s written to last.</span> <br className="hidden md:block" /> 
              Engineering scalable digital ecosystems."
            </blockquote>
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="h-12 w-px bg-gradient-to-b from-blue-500 to-transparent" />
              <cite className="text-neutral-500 font-mono not-italic text-sm tracking-[0.4em] uppercase font-bold">Meet Parsana</cite>
            </div>
          </motion.div>
        </div>
      </section>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </>
  );
};
