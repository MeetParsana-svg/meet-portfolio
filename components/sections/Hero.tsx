
import React, { useMemo, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, animate, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, ChevronDown, MapPin, Phone, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PROJECTS, SKILLS } from '../../constants';
import { InteractiveBackground } from '../ui/InteractiveBackground';

const AnimatedCounter: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = "" }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const controls = animate(count, value, { 
      duration: 3, 
      ease: [0.16, 1, 0.3, 1], // Custom cinematic easing
    });
    return controls.stop;
  }, [value, count]);

  useEffect(() => {
    return rounded.on("change", (latest) => setDisplayValue(latest));
  }, [rounded]);

  return (
    <span className="tabular-nums font-mono">
      {displayValue}{suffix}
    </span>
  );
};

const MetricItem: React.FC<{ value: number; label: string; suffix?: string; index: number }> = ({ value, label, suffix, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 + (index * 0.15), duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group cursor-crosshair"
    >
      <div className="relative z-10 flex flex-col">
        {/* Metric Value */}
        <div className="relative inline-block mb-4">
          <motion.div 
            animate={isHovered ? { opacity: [0.4, 1, 0.4], x: [-1, 1, -1] } : { opacity: 1, x: 0 }}
            transition={isHovered ? { duration: 0.2, repeat: Infinity } : {}}
            className="text-5xl md:text-7xl font-bold tracking-tighter flex items-baseline gap-1"
          >
            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:text-blue-400 transition-colors duration-500">
              <AnimatedCounter value={value} suffix={suffix} />
            </span>
          </motion.div>
          
          {/* Subtle glow behind the number */}
          <div className="absolute -inset-2 bg-blue-500/0 group-hover:bg-blue-500/10 blur-xl rounded-full transition-all duration-700" />
        </div>
        
        {/* Label & Progress Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-mono font-bold tracking-[0.4em] uppercase text-neutral-500 group-hover:text-neutral-300 transition-colors duration-500">
              {label}
            </div>
            <Activity className="w-3 h-3 text-neutral-700 group-hover:text-blue-500/50 transition-colors" />
          </div>

          <div className="relative h-[2px] w-full overflow-hidden bg-white/5 rounded-full">
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ delay: 1.2 + (index * 0.15), duration: 1.5, ease: "circOut" }}
              className="absolute inset-0 bg-neutral-700 group-hover:bg-blue-500 transition-colors" 
            />
            {/* Rhythmic Scanning Pulse */}
            <motion.div 
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent z-10"
            />
          </div>
        </div>
      </div>
      
      {/* Container Background Decoration */}
      <div className="absolute -inset-6 bg-white/[0.01] border border-white/0 group-hover:border-white/5 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-all duration-700 -z-0" />
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const metrics = useMemo(() => {
    const startYear = 2021; 
    const years = new Date().getFullYear() - startYear;
    const totalProjects = PROJECTS.length;
    const totalSkills = SKILLS.reduce((acc, skill) => acc + skill.items.length, 0);
    return { years, totalProjects, totalSkills };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <InteractiveBackground />
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        {/* Ambient background glows */}
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-transparent to-neutral-950/90 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-12 backdrop-blur-2xl"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
                <span className="relative w-2 h-2 rounded-full bg-blue-500"></span>
              </div>
              <span className="text-[10px] font-mono font-black tracking-[0.25em] text-white/70 uppercase">Ready to Engineer</span>
            </motion.div>
            
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-10 leading-[0.85] text-white">
              Meet <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-br from-blue-400 via-blue-100 to-purple-400">
                Parsana
              </span>
            </h1>
            
            <p className="text-xl text-neutral-400 mb-12 max-w-xl leading-relaxed font-light">
              Senior Digital Architect. I build resilient, low-latency systems that solve complex problems at scale. Specializing in <span className="text-white font-medium">Full-Stack Flutter</span> and <span className="text-white font-medium">Enterprise Web Ecosystems</span>.
            </p>

            <div className="flex flex-wrap gap-10 mb-14">
               <div className="flex items-center gap-3 text-neutral-500 text-xs font-mono group cursor-default">
                 <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                   <MapPin className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 transition-colors" />
                 </div>
                 <span className="group-hover:text-neutral-300 transition-colors">Surat, IN [21° 10' N]</span>
               </div>
               <div className="flex items-center gap-3 text-neutral-500 text-xs font-mono group cursor-default">
                 <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-500/10 transition-colors">
                   <Phone className="w-4 h-4 text-neutral-400 group-hover:text-blue-400 transition-colors" />
                 </div>
                 <span className="group-hover:text-neutral-300 transition-colors">+91 95379 56062</span>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/projects" className="w-full sm:w-auto">
                <motion.div 
                  whileHover={{ scale: 1.05, y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-6 bg-white text-black font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-neutral-200 transition-all flex items-center justify-center gap-3 shadow-[0_25px_60px_-15px_rgba(255,255,255,0.3)]"
                >
                  View Archive <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
              
              <Link to="/resume" className="w-full sm:w-auto">
                <motion.div 
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.08)', y: -4 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-6 bg-transparent border border-white/10 text-white font-black uppercase text-xs tracking-widest rounded-2xl transition-all flex items-center justify-center gap-3 backdrop-blur-xl group relative overflow-hidden"
                >
                  <motion.div 
                    className="absolute inset-0 w-1/4 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[45deg]"
                    initial={{ x: '-200%' }}
                    whileHover={{ x: '200%' }}
                    transition={{ duration: 1, ease: "easeInOut" }}
                  />
                  <span className="relative z-10 flex items-center gap-3">
                    Resume <Download className="w-4 h-4 text-neutral-500 group-hover:text-blue-400 transition-colors" />
                  </span>
                </motion.div>
              </Link>
            </div>
            
            {/* ENHANCED METRICS SECTION */}
            <div className="mt-24 grid grid-cols-3 gap-8 md:gap-16 border-t border-white/5 pt-20 relative">
              <MetricItem 
                value={metrics.years} 
                label="Domain Experience" 
                suffix="+" 
                index={0}
              />
              <MetricItem 
                value={metrics.totalProjects} 
                label="System Deliveries" 
                index={1}
              />
              <MetricItem 
                value={metrics.totalSkills} 
                label="Technology Stack" 
                suffix="+" 
                index={2}
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square rounded-[3rem] overflow-hidden glass p-1 p-px bg-gradient-to-br from-white/20 via-transparent to-white/5">
              <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-3xl rounded-[3rem]" />
              
              <div className="relative h-full flex flex-col p-12 z-10">
                <div className="flex justify-between items-center mb-12">
                   <div className="flex gap-2.5">
                     <div className="w-3.5 h-3.5 rounded-full bg-red-500/30 border border-red-500/50" />
                     <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/30 border border-yellow-500/50" />
                     <div className="w-3.5 h-3.5 rounded-full bg-green-500/30 border border-green-500/50" />
                   </div>
                   <div className="text-[10px] font-mono text-neutral-500 tracking-[0.5em] font-bold uppercase">Parsana_Diagnostics_v1.2</div>
                </div>

                <div className="flex-1 space-y-10">
                  <div className="space-y-5">
                    <div className="flex justify-between text-[10px] font-mono font-black tracking-widest text-neutral-400 uppercase">
                      <span>Runtime_Efficiency</span>
                      <span className="text-blue-400">Optimized</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px]">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-blue-700 via-blue-400 to-purple-500 rounded-full" 
                        initial={{ width: 0 }} 
                        animate={{ width: "94.2%" }} 
                        transition={{ duration: 3, delay: 1.5, ease: "circOut" }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8">
                    <motion.div 
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all group overflow-hidden relative"
                    >
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                        <Activity className="w-4 h-4 text-blue-500" />
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2v20M2 12h20"/></svg>
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tighter">Flutter</div>
                      <div className="text-[10px] text-neutral-600 font-mono font-black tracking-widest uppercase mt-2 group-hover:text-blue-500 transition-colors">Enterprise Core</div>
                    </motion.div>

                    <motion.div 
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-purple-500/30 transition-all group overflow-hidden relative"
                    >
                      <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
                        <Activity className="w-4 h-4 text-purple-500" />
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                      </div>
                      <div className="text-3xl font-bold text-white tracking-tighter">Backend</div>
                      <div className="text-[10px] text-neutral-600 font-mono font-black tracking-widest uppercase mt-2 group-hover:text-purple-500 transition-colors">PHP / MySQL</div>
                    </motion.div>
                  </div>

                  <div className="p-8 rounded-[2rem] bg-blue-500/5 border border-blue-500/10 backdrop-blur-md relative overflow-hidden group">
                    <motion.div 
                      className="absolute inset-0 bg-blue-500/5"
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="relative flex items-center gap-5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                      <div className="text-[11px] font-mono font-black tracking-widest text-blue-300 uppercase">System_Node // Status_Nominal</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative orbit rings */}
            <div className="absolute -bottom-16 -left-16 w-48 h-48 border border-white/5 rounded-full pointer-events-none" />
            <div className="absolute -top-16 -right-16 w-72 h-72 border border-white/5 rounded-full pointer-events-none" />
          </motion.div>

        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-neutral-500 group cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-[10px] font-mono font-black tracking-[0.5em] uppercase opacity-40 group-hover:opacity-100 group-hover:text-blue-400 transition-all">Scroll_To_Observe</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-neutral-700 group-hover:text-blue-500 transition-colors" />
        </motion.div>
      </div>
    </section>
  );
};
