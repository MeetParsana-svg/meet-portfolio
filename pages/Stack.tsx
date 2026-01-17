import React, { useState, useEffect, useRef } from 'react';
import { SKILLS } from '../constants';
import { Layers, Server, Layout, Database } from 'lucide-react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

const AnimatedCounter: React.FC<{ value: number; duration?: number }> = ({ value, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, { duration, ease: [0.22, 1, 0.36, 1] });
      return controls.stop;
    }
  }, [isInView, value, count, duration]);

  useEffect(() => {
    return rounded.on("change", (latest) => setDisplayValue(latest));
  }, [rounded]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}%
    </span>
  );
};

const SkillBarItem: React.FC<{ name: string; level: number; index: number }> = ({ name, level, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group/skill"
    >
      <div className="flex justify-between mb-3">
        <span className="text-neutral-300 font-medium text-sm font-mono tracking-wide group-hover/skill:text-blue-400 transition-colors">
          {name}
        </span>
        <span className="text-blue-500 text-sm font-mono font-bold tracking-tighter">
          <AnimatedCounter value={level} />
        </span>
      </div>
      <div className="h-2 w-full bg-neutral-800/50 rounded-full overflow-hidden relative">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
          className="h-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-400 relative"
        >
          {/* Lead edge glow effect */}
          <div className="absolute top-0 right-0 bottom-0 w-8 bg-white/20 blur-md" />
          <div className="absolute top-0 right-0 bottom-0 w-1 bg-white/40" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export const StackPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter text-white">
            Tech <span className="text-neutral-500">Stack</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mb-20 font-light leading-relaxed">
            The specialized tools and frameworks engineered to build resilient, high-performance digital ecosystems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {SKILLS.map((skillGroup, groupIdx) => (
                <motion.div 
                    key={skillGroup.category}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIdx * 0.2, duration: 0.8 }}
                    className="p-10 rounded-[2.5rem] bg-neutral-900/40 border border-white/5 backdrop-blur-sm group hover:border-blue-500/20 transition-all duration-500"
                >
                    <div className="flex items-center mb-10">
                        <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mr-5 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-500">
                            {groupIdx === 0 ? <Smartphone className="w-7 h-7" /> : groupIdx === 1 ? <Layout className="w-7 h-7" /> : <Database className="w-7 h-7" />}
                        </div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">{skillGroup.category}</h2>
                    </div>
                    
                    <div className="space-y-10">
                        {skillGroup.items.map((skill, itemIdx) => (
                            <SkillBarItem 
                              key={skill.name} 
                              name={skill.name} 
                              level={skill.level} 
                              index={itemIdx}
                            />
                        ))}
                    </div>
                </motion.div>
            ))}
             <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="p-10 rounded-[2.5rem] bg-neutral-900/40 border border-white/5 backdrop-blur-sm group hover:border-purple-500/20 transition-all duration-500"
                >
                    <div className="flex items-center mb-10">
                        <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mr-5 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-500">
                            <Layers className="w-7 h-7" />
                        </div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Software & Hardware</h2>
                    </div>
                    <ul className="space-y-8">
                        {[
                          { label: 'EDITOR', value: 'VS Code / Android Studio' },
                          { label: 'OS_ENV', value: 'Windows / Linux' },
                          { label: 'DESIGN', value: 'Figma / Canva' },
                          { label: 'VERSION', value: 'Git / GitHub / GitLab' }
                        ].map((item, idx) => (
                          <motion.li 
                            key={item.label}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + (idx * 0.1) }}
                            className="flex justify-between items-center border-b border-white/5 pb-5 group/item"
                          >
                            <span className="text-neutral-500 font-mono text-xs tracking-widest group-hover/item:text-purple-400 transition-colors uppercase">{item.label}</span>
                            <span className="text-white font-medium text-sm tracking-tight">{item.value}</span>
                          </motion.li>
                        ))}
                    </ul>
                </motion.div>
        </div>
      </div>
    </div>
  );
};

// Internal icon proxy for local scope
const Smartphone = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
);
