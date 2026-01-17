import React, { useRef } from 'react';
import { EXPERIENCE, SKILLS } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-lg shadow-2xl backdrop-blur-md">
        <p className="text-white font-bold mb-1">{label}</p>
        <p className="text-blue-400 text-xs font-mono">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export const ExperiencePage: React.FC = () => {
  const chartRef = useRef(null);
  const isChartInView = useInView(chartRef, { once: true, margin: "-50px" });
  
  // Flatten skills for the chart, take top 7
  const chartData = SKILLS.flatMap(s => s.items).slice(0, 7);

  return (
    <div className="min-h-screen bg-black pt-32 pb-20">
      
      {/* Introduction */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter text-white"
        >
          Professional <span className="text-neutral-500">Timeline</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-neutral-400 max-w-2xl font-light leading-relaxed"
        >
          My engineering journey from academic foundations to building scalable digital systems across various technological landscapes.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-20">
        
        {/* Timeline Column */}
        <div className="lg:col-span-2 space-y-16">
          {EXPERIENCE.map((exp, index) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              key={exp.id} 
              className="relative pl-10 border-l border-neutral-800 group"
            >
              <div className="absolute -left-[6px] top-0 w-3 h-3 rounded-full bg-blue-500 group-hover:scale-150 transition-transform shadow-[0_0_20px_rgba(59,130,246,0.6)]" />
              
              <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h3 className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tight">{exp.role}</h3>
                <div className="flex items-center text-neutral-500 font-mono text-[10px] uppercase tracking-widest bg-neutral-900 px-4 py-1.5 rounded-full border border-white/5 self-start">
                  <Calendar className="w-3.5 h-3.5 mr-2 text-blue-500" />
                  {exp.period}
                </div>
              </div>
              
              <div className="flex items-center text-blue-400/80 font-mono text-xs mb-8 uppercase tracking-widest font-bold">
                <Briefcase className="w-4 h-4 mr-2" />
                {exp.company}
              </div>
              
              <ul className="space-y-5 mb-10">
                {exp.description.map((desc, i) => (
                  <li key={i} className="text-neutral-400 leading-relaxed flex items-start text-base font-light">
                    <span className="mr-4 text-blue-500 mt-1.5 font-bold text-lg leading-none">›</span>
                    {desc}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {exp.tech.map(t => (
                  <span key={t} className="px-4 py-1.5 bg-white/5 rounded-xl text-[10px] font-mono font-bold text-neutral-500 border border-white/5 uppercase tracking-widest group-hover:border-blue-500/20 group-hover:text-neutral-300 transition-all">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Skills Chart Column */}
        <div className="lg:col-span-1" ref={chartRef}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isChartInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8 }}
            className="sticky top-24 p-10 rounded-[2.5rem] bg-neutral-900/40 border border-white/5 backdrop-blur-xl shadow-2xl"
          >
            <h3 className="text-xs font-mono text-neutral-500 uppercase tracking-[0.3em] mb-10 font-bold">Proficiency_Matrix</h3>
            <div className="h-[450px] w-full text-xs">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ left: 40, right: 20 }}>
                  <XAxis type="number" domain={[0, 100]} hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={100} 
                    tick={{ fill: '#737373', fontSize: 10, fontFamily: 'JetBrains Mono', fontWeight: 'bold' }} 
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.03)'}} />
                  <Bar 
                    dataKey="level" 
                    barSize={10} 
                    radius={[0, 10, 10, 0]}
                    isAnimationActive={isChartInView}
                    animationDuration={2500}
                    animationEasing="cubic-bezier(0.22, 1, 0.36, 1)"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#2563eb' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-12 pt-10 border-t border-white/5">
                <h4 className="text-[10px] font-mono font-bold text-neutral-500 mb-8 uppercase tracking-[0.3em]">Core_Stack</h4>
                <div className="flex flex-wrap gap-2.5">
                    {["Flutter", "Dart", "PHP", "MySQL", "React", "Firebase", "Git", "Python"].map(tag => (
                        <span key={tag} className="px-4 py-2 text-[10px] font-mono font-bold text-blue-400 bg-blue-500/5 rounded-xl border border-blue-500/10 hover:bg-blue-500/10 transition-colors cursor-default">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};