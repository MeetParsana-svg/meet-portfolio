
import React, { useState, useMemo, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { 
  Github, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Zap, 
  BarChart3, 
  GitBranch, 
  CheckCircle2, 
  AlertTriangle,
  Activity,
  ShieldCheck,
  Cpu,
  Database,
  Terminal,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const PerformanceChart: React.FC<{ data: string[] }> = ({ data }) => {
  const chartData = useMemo(() => {
    return data.map((item, idx) => {
      const match = item.match(/(\d+)%/);
      const value = match ? parseInt(match[1]) : (85 - (idx * 12));
      return {
        name: `M${idx + 1}`,
        value: value,
        label: item.split('through')[0].split('by')[0].trim()
      };
    });
  }, [data]);

  return (
    <div className="h-40 md:h-48 w-full mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 0, right: 0, left: -35, bottom: 0 }}>
          <XAxis dataKey="name" hide />
          <YAxis hide />
          <Tooltip 
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-neutral-900 border border-blue-500/40 p-2 md:p-3 rounded-xl shadow-2xl backdrop-blur-xl z-50">
                    <p className="text-[8px] md:text-[9px] font-mono text-blue-400 uppercase tracking-widest mb-1">{payload[0].payload.label}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                      <p className="text-white font-black text-sm md:text-xl">+{payload[0].value}%</p>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={30}>
            {chartData.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={index === 0 ? '#60a5fa' : '#3b82f6'} 
                fillOpacity={0.8}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

const ArchitectureIcon = ({ idx, className }: { idx: number; className?: string }) => {
  if (idx === 0) return <Layers className={className} />;
  if (idx === 1) return <Cpu className={className} />;
  return <Database className={className} />;
};

const LoadingIndicator: React.FC = () => (
  <div className="flex items-center gap-2">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 1, 0.3],
          backgroundColor: ["#3b82f6", "#60a5fa", "#3b82f6"]
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          delay: i * 0.2,
          ease: "easeInOut"
        }}
        className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
      />
    ))}
  </div>
);

const TechnicalDeepDive: React.FC<{ project: Project }> = ({ project }) => {
  const [isInitializing, setIsInitializing] = useState(true);
  const [scanStep, setScanStep] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  
  const steps = [
    "REQUESTING_SYSTEM_MANIFEST...",
    "ESTABLISHING_ENCRYPTED_TUNNEL...",
    "EXTRACTING_ARCH_V2_BLUEPRINTS...",
    "ANALYZING_GIT_HISTORY...",
    "CALCULATING_RUNTIME_DELTAS...",
    "DECRYPTING_DECISION_MATRIX...",
    "HANDSHAKE_COMPLETE"
  ];

  useEffect(() => {
    const initTimer = setTimeout(() => setIsInitializing(false), 800);
    return () => clearTimeout(initTimer);
  }, []);

  useEffect(() => {
    if (!isInitializing && scanStep < steps.length) {
      const timer = setTimeout(() => {
        setLogs(prev => [...prev, steps[scanStep]]);
        setScanStep(s => s + 1);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isInitializing, scanStep]);

  const isScanning = isInitializing || scanStep < steps.length;

  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mt-6 md:mt-12 pt-6 md:pt-12 border-t border-white/5 overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {isScanning ? (
          <motion.div 
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 md:py-32 flex flex-col items-center justify-center gap-6 md:gap-12"
          >
            <div className="relative w-20 h-20 md:w-40 md:h-40 flex items-center justify-center">
              <motion.div 
                className="absolute inset-0 border-t-2 border-r-2 border-blue-500 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <div className="z-10 flex flex-col items-center gap-3">
                <LoadingIndicator />
                <span className="text-[7px] md:text-[10px] font-mono text-blue-500/60 tracking-[0.4em] font-black uppercase">Decrypting</span>
              </div>
            </div>

            <div className="space-y-4 w-full max-w-lg px-4 text-center">
              <div className="flex flex-col gap-1.5 h-16 md:h-24 overflow-hidden items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={scanStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-[8px] md:text-[11px] font-mono text-blue-400 font-black tracking-[0.2em] md:tracking-[0.3em] uppercase"
                  >
                    {steps[scanStep] || "READY"}
                  </motion.div>
                </AnimatePresence>
                <div className="text-[9px] md:text-[12px] font-mono text-neutral-600">
                  <span className="text-blue-900 mr-2">root@parsana:~$</span> 
                  {logs.length > 0 ? logs[logs.length-1].toLowerCase() : "booting loader..."}
                </div>
              </div>
              <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(scanStep / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.2 }}
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-24 py-6 md:py-12"
          >
            {/* LEFT: ARCHITECTURE BLUEPRINT */}
            <div className="space-y-10 md:space-y-16">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
                  <div className="flex items-center gap-3 text-blue-400">
                    <Terminal className="w-4 h-4 md:w-5 md:h-5" />
                    <h3 className="text-[8px] md:text-[11px] font-mono font-black tracking-[0.3em] md:tracking-[0.4em] uppercase">Architecture Blueprint</h3>
                  </div>
                  <div className="text-[7px] md:text-[10px] font-mono text-neutral-700 tracking-widest font-black flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3 md:w-4 md:h-4" /> VERIFIED_ENGINEERING_DOC
                  </div>
                </div>
                
                <div className="relative p-5 md:p-12 rounded-2xl md:rounded-[4rem] bg-neutral-900/50 border border-white/5 overflow-hidden shadow-inner">
                  <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
                  
                  <div className="space-y-10 md:space-y-20 relative z-10">
                    {project.architecture?.layers.map((layer, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1, duration: 0.8 }}
                        className="relative pl-10 md:pl-24 group/node"
                      >
                        {/* Schematic Connectors */}
                        <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
                          <div className="w-8 h-8 md:w-16 md:h-16 rounded-lg md:rounded-2xl bg-black border border-blue-500/20 flex items-center justify-center z-10 shadow-lg">
                             <ArchitectureIcon idx={idx} className="w-4 h-4 md:w-7 md:h-7 text-blue-500/60" />
                          </div>
                          {idx !== project.architecture!.layers.length - 1 && (
                            <div className="w-px flex-grow bg-blue-500/10 my-3 md:my-8" />
                          )}
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                             <div className="text-[7px] md:text-[10px] font-mono font-black text-blue-500 tracking-[0.2em] md:tracking-[0.3em] uppercase bg-blue-500/5 px-2 md:px-5 py-1 rounded-lg border border-blue-500/10">
                              LEVEL_0{idx + 1}
                            </div>
                            <div className="h-px flex-grow bg-gradient-to-r from-blue-500/20 to-transparent" />
                          </div>
                          <h4 className="text-lg md:text-3xl text-white font-black tracking-tight">{layer.name}</h4>
                          <p className="text-xs md:text-base text-neutral-500 leading-relaxed font-light">{layer.description}</p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {layer.tech.map(t => (
                              <span key={t} className="px-2 md:px-5 py-1 rounded-lg bg-black/60 border border-white/5 text-[8px] md:text-[11px] font-mono text-neutral-400">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trade-offs Section */}
              {project.technicalTradeOffs && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 md:gap-4 text-purple-400 px-2">
                    <GitBranch className="w-4 h-4 md:w-5 md:h-5" />
                    <h4 className="text-[8px] md:text-[11px] font-mono font-black tracking-[0.3em] md:tracking-[0.4em] uppercase">Engineering Trade-offs</h4>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {project.technicalTradeOffs.map((to, i) => (
                      <div key={i} className="p-5 md:p-10 rounded-xl md:rounded-[3rem] bg-neutral-900/30 border border-white/5 relative overflow-hidden">
                        <div className="relative z-10">
                          <div className="text-xs md:text-base font-black text-white mb-2 uppercase tracking-wider">
                            {to.decision}
                          </div>
                          <div className="text-[10px] md:text-sm text-neutral-500 leading-relaxed font-light italic">
                            <span className="text-purple-500/40 mr-2">{'>>>'}</span>
                            {to.justification}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: PERFORMANCE & IMPACT */}
            <div className="space-y-10 md:space-y-16">
              <div className="space-y-6">
                <div className="flex items-center gap-3 md:gap-4 text-green-400 px-2">
                  <Zap className="w-4 h-4 md:w-5 md:h-5" />
                  <h3 className="text-[8px] md:text-[11px] font-mono font-black tracking-[0.3em] md:tracking-[0.4em] uppercase">Optimization Strategy</h3>
                </div>
                
                <div className="p-5 md:p-12 rounded-2xl md:rounded-[4rem] bg-neutral-900/50 border border-white/5 relative overflow-hidden">
                  <div className="space-y-6 md:space-y-10 relative z-10">
                    {project.performanceImprovements?.map((item, idx) => (
                      <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 + (idx * 0.1), duration: 0.8 }}
                        className="flex items-start gap-4 md:gap-8 group/item"
                      >
                        <div className="mt-1.5 w-1.5 md:w-2 h-1.5 md:h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)] flex-shrink-0" />
                        <div className="text-xs md:text-lg text-neutral-400 leading-relaxed font-light">
                          {item}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="pt-8 md:pt-20 mt-8 md:mt-20 border-t border-white/10 relative z-10">
                    <div className="flex justify-between items-center mb-6 px-2">
                      <span className="text-[7px] md:text-[11px] font-mono text-neutral-600 uppercase tracking-widest font-black">Performance_Delta</span>
                    </div>
                    <PerformanceChart data={project.performanceImprovements || []} />
                  </div>
                </div>
              </div>

              {/* Value Delivery */}
              {project.businessImpact && (
                <div className="space-y-6">
                  <div className="flex items-center gap-3 text-orange-400 px-2">
                    <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5" />
                    <h3 className="text-[8px] md:text-[11px] font-mono font-black tracking-[0.3em] md:tracking-[0.4em] uppercase">Business Impact</h3>
                  </div>
                  <div className="p-6 md:p-16 rounded-2xl md:rounded-[4rem] bg-neutral-900/60 border border-orange-500/20 relative overflow-hidden">
                    <p className="relative z-10 text-base md:text-2xl lg:text-3xl text-orange-50/90 font-serif italic leading-relaxed tracking-tight">
                      "{project.businessImpact}"
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const cats = PROJECTS.map(p => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header Section */}
      <div className="pt-24 md:pt-56 pb-8 md:pb-24 bg-neutral-950 border-b border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 overflow-visible">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="text-[8px] md:text-[12px] font-mono font-black text-blue-500 uppercase tracking-[0.4em] md:tracking-[0.7em] mb-4 md:mb-12">System_Archive</div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-6 md:mb-12 tracking-tight text-white leading-[1.1] md:leading-[1.05]">
              Resilient <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-700 via-white to-neutral-700">Digital Engines</span>
            </h1>
            <p className="text-base md:text-2xl text-neutral-400 max-w-4xl font-light leading-relaxed">
              Exposing the technical architecture and optimization strategies behind enterprise-grade systems designed for performance, security, and global scale.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="mt-8 md:mt-24 flex flex-wrap items-center gap-4"
          >
            <div className="flex flex-wrap bg-neutral-900/90 backdrop-blur-3xl p-1.5 md:p-3 rounded-xl md:rounded-[3rem] border border-white/10 shadow-2xl">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveFilter(cat);
                    setExpandedId(null);
                  }}
                  className={`relative px-4 md:px-12 lg:px-14 py-2.5 md:py-6 lg:py-7 text-[9px] md:text-[12px] font-mono font-black tracking-widest uppercase transition-all duration-300 rounded-lg md:rounded-3xl flex items-center gap-2 md:gap-4 overflow-hidden ${
                    activeFilter === cat ? 'text-white' : 'text-neutral-500 hover:text-neutral-300'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    {activeFilter === cat && (
                      <div className="w-1 md:w-2.5 h-1 md:h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,1)]" />
                    )}
                    {cat}
                  </span>
                  {activeFilter === cat && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-blue-600/20 border border-blue-500/50 rounded-lg md:rounded-3xl -z-0"
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Projects List */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-48">
        <div className="grid gap-16 md:gap-40">
          {filteredProjects.map((project) => (
            <motion.div 
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-5 md:p-12 lg:p-16 xl:p-24 rounded-2xl md:rounded-[6rem] bg-neutral-900/40 border transition-all duration-700 relative overflow-hidden ${
                expandedId === project.id 
                ? 'border-blue-500/40 bg-neutral-900/70 shadow-2xl' 
                : 'border-white/5 hover:border-white/15'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-24 items-start">
                {/* Media Container */}
                <div className="lg:col-span-7 relative overflow-visible">
                  <div className="relative aspect-[16/10] rounded-xl md:rounded-[3rem] lg:rounded-[4rem] xl:rounded-[5rem] overflow-hidden bg-neutral-950 border border-white/10 shadow-xl">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className={`w-full h-full object-cover transition-all duration-1000 ${
                        expandedId === project.id ? 'scale-105 brightness-110' : 'brightness-75 group-hover:brightness-90'
                      }`}
                    />
                    
                    <div className="absolute top-3 left-3 md:top-10 md:left-10 xl:top-12 xl:left-12 flex gap-2">
                      <span className="px-3 py-1 md:px-6 md:py-3 xl:px-8 xl:py-4 rounded-full bg-black/80 backdrop-blur-3xl border border-white/10 text-[7px] md:text-[9px] xl:text-[10px] font-mono font-black text-blue-400 tracking-[0.2em] md:tracking-[0.3em] uppercase">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 md:bottom-10 md:right-10 xl:bottom-12 xl:right-12 flex flex-col sm:flex-row gap-2">
                      {project.github && (
                        <button 
                          onClick={() => window.open(project.github, '_blank')} 
                          className="p-2 md:p-5 xl:p-6 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-lg md:rounded-2xl xl:rounded-3xl text-white hover:text-blue-400 transition-all shadow-xl"
                        >
                          <Github className="w-4 h-4 md:w-6 md:h-6 xl:w-8 xl:h-8" />
                        </button>
                      )}
                      {project.link && (
                        <button 
                          onClick={() => window.open(project.link, '_blank')} 
                          className="px-4 py-2 md:px-8 md:py-5 xl:px-10 xl:py-6 bg-white text-black rounded-lg md:rounded-2xl xl:rounded-3xl hover:bg-neutral-200 transition-all shadow-xl flex items-center justify-center gap-2 md:gap-3 font-black uppercase text-[8px] md:text-[11px] xl:text-[12px] tracking-widest whitespace-nowrap"
                        >
                          Live Demo <ExternalLink className="w-3 h-3 md:w-4 md:h-4 xl:w-5 xl:h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="lg:col-span-5 space-y-6 md:space-y-10 xl:space-y-12">
                  <div className="space-y-4 md:space-y-8">
                    <div className="text-[9px] md:text-[14px] font-mono font-black text-blue-500 uppercase tracking-[0.3em] md:tracking-[0.6em]">
                       {project.subtitle}
                    </div>
                    <h2 className="text-3xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white tracking-tight leading-[1.15] md:leading-[1.1]">
                      {project.title}
                    </h2>
                    <p className="text-neutral-400 leading-relaxed text-sm md:text-xl xl:text-2xl font-light tracking-tight">
                      {project.description}
                    </p>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-4 md:gap-12 py-6 md:py-12 xl:py-16 border-y border-white/5">
                    {project.metrics.map((metric, i) => (
                      <div key={i} className="space-y-1 md:space-y-4">
                        <div className="text-lg md:text-3xl xl:text-4xl font-black text-white tracking-tight">{metric.value}</div>
                        <div className="text-[7px] md:text-[10px] text-neutral-600 font-mono font-black uppercase tracking-[0.1em]">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 text-[9px] md:text-[11px] xl:text-[12px] font-mono font-black text-neutral-500 bg-white/[0.03] border border-white/5 rounded-lg md:rounded-2xl uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => toggleExpand(project.id)}
                    className={`w-full py-4 md:py-8 xl:py-10 rounded-xl md:rounded-[2.5rem] xl:rounded-[3rem] border transition-all duration-500 flex items-center justify-center gap-3 md:gap-6 font-mono text-[9px] md:text-[12px] font-black tracking-[0.3em] md:tracking-[0.6em] uppercase ${
                      expandedId === project.id 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-xl' 
                      : 'bg-white/5 border-white/10 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {expandedId === project.id ? (
                      <>Terminate Deep Dive <ChevronUp className="w-4 h-4 md:w-6 md:h-6" /></>
                    ) : (
                      <>View Project Details <ChevronDown className="w-4 h-4 md:w-6 md:h-6" /></>
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {expandedId === project.id && (
                  <TechnicalDeepDive project={project} />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 && (
        <div className="py-32 md:py-64 flex flex-col items-center justify-center gap-6">
          <Activity className="w-10 h-10 md:w-12 md:h-12 text-neutral-800" />
          <p className="text-neutral-700 font-mono text-[8px] md:text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase font-black">Null_Archive_Match</p>
        </div>
      )}
    </div>
  );
};
