
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Mail, Phone, MapPin, Linkedin, ArrowLeft, Check, Loader2, Star, ShieldCheck, Cpu, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { InteractiveBackground } from '../components/ui/InteractiveBackground';
import { SKILLS, EXPERIENCE, PROJECTS } from '../constants';

const Tech3DBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;
    let animationFrameId: number;

    interface Particle3D {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;
      color: string;
    }

    const particles: Particle3D[] = [];
    const particleCount = 35;
    const fieldOfView = 300;
    const colors = ['rgba(37, 99, 235,', 'rgba(139, 92, 246,'];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * width * 1.5;
      const y = (Math.random() - 0.5) * height * 1.5;
      const z = Math.random() * fieldOfView;
      particles.push({
        x, y, z,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        vz: (Math.random() - 0.5) * 0.05,
        size: Math.random() * 1.2 + 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const project = (p: Particle3D) => {
      const scale = fieldOfView / (fieldOfView + p.z);
      const x2d = p.x * scale + width / 2;
      const y2d = p.y * scale + height / 2;
      return { x: x2d, y: y2d, scale };
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.z += p.vz;
        const mouseShiftX = (mouse.x - width / 2) * 0.15;
        const mouseShiftY = (mouse.y - height / 2) * 0.15;
        const wrap = 800;
        if (p.x > wrap) p.x = -wrap; if (p.x < -wrap) p.x = wrap;
        if (p.y > wrap) p.y = -wrap; if (p.y < -wrap) p.y = wrap;
        if (p.z > fieldOfView) p.z = 0; if (p.z < 0) p.z = fieldOfView;

        const proj = project(p);
        const finalX = proj.x + mouseShiftX * proj.scale;
        const finalY = proj.y + mouseShiftY * proj.scale;

        if (proj.scale > 0) {
          ctx.beginPath();
          ctx.arc(finalX, finalY, p.size * proj.scale, 0, Math.PI * 2);
          const opacity = Math.min(0.15, proj.scale * 0.12);
          ctx.fillStyle = `${p.color} ${opacity})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p.x - p2.x; const dy = p.y - p2.y; const dz = p.z - p2.z;
            const distSq = dx*dx + dy*dy + dz*dz;
            const maxDist = 200;
            if (distSq < maxDist * maxDist) {
              const proj2 = project(p2);
              const finalX2 = proj2.x + mouseShiftX * proj2.scale;
              const finalY2 = proj2.y + mouseShiftY * proj2.scale;
              const lineAlpha = (1 - Math.sqrt(distSq) / maxDist) * 0.04 * proj.scale;
              ctx.beginPath(); ctx.moveTo(finalX, finalY); ctx.lineTo(finalX2, finalY2);
              ctx.strokeStyle = `rgba(59, 130, 246, ${lineAlpha})`;
              ctx.lineWidth = 0.5 * proj.scale; ctx.stroke();
            }
          }
        }
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none print:hidden z-0 select-none opacity-40" />;
};

const IdentityIntro: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6 overflow-hidden"
    >
      <div className="relative flex flex-col items-center max-w-lg w-full">
        <div className="relative mb-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, ease: "circOut" }}
            className="w-48 h-48 rounded-full border border-blue-500/30 relative flex items-center justify-center p-2"
          >
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full border-2 border-blue-500/20"
            />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 border-t-2 border-l-2 border-blue-500/40 rounded-full"
            />
            <div className="w-full h-full rounded-full overflow-hidden border-2 border-white/20 shadow-2xl relative flex items-center justify-center bg-neutral-900">
              <User className="w-20 h-20 text-neutral-700" />
              <motion.div 
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-x-0 h-1 bg-blue-500/50 blur-[2px] z-10"
              />
            </div>
          </motion.div>
        </div>

        <div className="text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="text-sm font-mono font-black text-blue-500 uppercase tracking-[0.5em] mb-2 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Identity_Protocol_V3
            </h2>
            <h1 className="text-5xl font-bold text-white tracking-tighter uppercase">Meet Parsana</h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-4 py-4 px-8 bg-white/5 rounded-2xl border border-white/10"
          >
            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
              <Cpu className="w-3.5 h-3.5 text-blue-500" /> STATUS: <span className="text-blue-400">NOMINAL</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <div className="text-[10px] font-mono text-neutral-400">LEVEL: <span className="text-blue-400">INTERN</span></div>
          </motion.div>
        </div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          onClick={onComplete}
          className="mt-16 px-12 py-5 bg-white text-black font-black uppercase text-xs tracking-widest rounded-2xl hover:bg-neutral-200 transition-all flex items-center justify-center gap-3 group"
        >
          Initialize Access <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </motion.div>
  );
};

const SkillRating: React.FC<{ level: number }> = ({ level }) => {
  const stars = 5;
  const rating = Math.round((level / 100) * stars);
  return (
    <div className="flex gap-0.5 items-center">
      {[...Array(stars)].map((_, i) => (
        <Star key={i} className={`w-3 h-3 ${i < rating ? 'text-[#3b52a1] fill-[#3b52a1]' : 'text-neutral-200 fill-neutral-200'}`} />
      ))}
    </div>
  );
};

export const ResumePage: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [status, setStatus] = useState<'idle' | 'preparing' | 'done'>('idle');

  const handlePrint = async () => {
    if (status !== 'idle') return;
    setStatus('preparing');
    await new Promise(resolve => setTimeout(resolve, 1500));
    window.print();
    setStatus('done');
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <>
      <AnimatePresence>
        {showIntro && <IdentityIntro key="intro" onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className={`relative min-h-screen bg-neutral-950 flex justify-center py-0 md:py-12 px-0 sm:px-6 lg:px-8 print:bg-white print:p-0 ${showIntro ? 'h-screen overflow-hidden' : ''}`}>
        <div className="fixed inset-0 z-0 opacity-40 print:hidden pointer-events-none">
          <InteractiveBackground />
          <div className="absolute inset-0 bg-neutral-950/60" />
        </div>

        {!showIntro && (
          <>
            <div className="fixed top-6 left-6 z-50 flex gap-4 print:hidden">
              <Link to="/" className="p-3 bg-neutral-900/80 backdrop-blur-md text-white rounded-full shadow-lg hover:bg-neutral-800 transition-all flex items-center gap-2 border border-white/10">
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-bold pr-2 text-white">Back to Site</span>
              </Link>
            </div>

            <motion.button
              layout
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, backgroundColor: status === 'done' ? '#16a34a' : (status === 'preparing' ? '#1e1e1e' : '#2563eb') }}
              whileHover={{ scale: 1.08 }}
              onClick={handlePrint}
              disabled={status === 'preparing'}
              className="fixed bottom-10 right-10 z-50 p-6 rounded-full shadow-2xl transition-all flex items-center justify-center gap-3 print:hidden group text-white min-w-[64px]"
            >
              <AnimatePresence mode="wait">
                {status === 'preparing' ? (
                  <motion.div key="preparing" className="flex items-center gap-3">
                    <Loader2 className="w-6 h-6 animate-spin" />
                    <span className="font-bold text-[10px] uppercase tracking-[0.3em]">Processing</span>
                  </motion.div>
                ) : status === 'done' ? (
                  <motion.div key="done" className="flex items-center gap-3">
                    <Check className="w-6 h-6" />
                    <span className="font-bold text-[10px] uppercase tracking-[0.2em]">Verified</span>
                  </motion.div>
                ) : (
                  <motion.div key="default" className="flex items-center gap-3">
                    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-700 font-black uppercase text-[10px] tracking-[0.25em] whitespace-nowrap">Download PDF</span>
                    <Download className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={!showIntro ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative z-10 w-full max-w-[210mm] bg-white shadow-2xl print:shadow-none print:w-full min-h-[297mm] p-8 md:p-12 lg:p-16 flex flex-col font-sans text-black overflow-hidden group/resume"
        >
          <Tech3DBackground />
          
          <div className="relative z-10 text-center mb-8 mt-12 md:mt-20">
            <h1 className="text-[42px] font-serif font-bold text-[#3b52a1] mb-1 leading-tight uppercase tracking-tight">Meet Parsana</h1>
            <p className="text-xl italic text-[#3b52a1] font-serif mb-6 opacity-80 uppercase tracking-widest">Intern</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-3 text-[12px] text-neutral-600 font-medium">
              <div className="flex items-center gap-2 hover:text-[#3b52a1] transition-colors"><Mail className="w-3.5 h-3.5 text-[#3b52a1]" /> parsanameet8@gmail.com</div>
              <div className="flex items-center gap-2 hover:text-[#3b52a1] transition-colors"><Phone className="w-3.5 h-3.5 text-[#3b52a1]" /> +91 95379 56062</div>
              <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#3b52a1]" /> Surat, India</div>
              <div className="flex items-center gap-2 hover:text-[#3b52a1] transition-colors"><Linkedin className="w-3.5 h-3.5 text-[#3b52a1]" /> linkedin.com/in/meet-parsana</div>
            </div>
          </div>

          <div className="relative z-10 mb-12 text-[14px] leading-relaxed text-neutral-800 text-justify border-l-4 border-[#3b52a1]/20 pl-6 py-2 italic bg-neutral-50/40">
            Dynamic technologist with a robust foundation in software engineering principles. Specializing in application development and scalable architectures. Committed to technical excellence and continuous innovation in full-stack ecosystems.
          </div>

          <div className="relative z-10 space-y-12">
            <section>
              <div className="w-full border-y-[1.5px] border-[#3b52a1] py-2 mb-6 text-center bg-neutral-50">
                <h2 className="text-[15px] font-bold text-[#3b52a1] tracking-[0.2em] uppercase">Academic Foundation</h2>
              </div>
              <div className="space-y-8">
                {EXPERIENCE.map((edu) => (
                  <div key={edu.id} className="flex">
                    <div className="w-1/3 text-[13px] font-mono text-[#3b52a1] font-bold uppercase">{edu.period}</div>
                    <div className="w-2/3">
                      <div className="text-[14px] font-bold text-neutral-900 mb-1 uppercase tracking-tight">{edu.role}</div>
                      <div className="text-[12px] text-neutral-500 font-serif italic mb-3">{edu.company}</div>
                      <ul className="space-y-1.5">
                        {edu.description.map((point, idx) => (
                          <li key={idx} className="text-[13px] text-neutral-700 leading-snug flex items-start"><span className="mr-2 text-[#3b52a1]">•</span>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="w-full border-y-[1.5px] border-[#3b52a1] py-2 mb-6 text-center bg-neutral-50">
                <h2 className="text-[15px] font-bold text-[#3b52a1] tracking-[0.2em] uppercase">Technical Proficiency</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                {SKILLS.map((skillGroup) => (
                  <div key={skillGroup.category} className="space-y-3">
                    <h3 className="text-[13px] font-black text-[#3b52a1] uppercase border-b border-neutral-100 pb-1">{skillGroup.category}</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {skillGroup.items.map((item) => (
                        <div key={item.name} className="flex justify-between items-center"><span className="text-[12px] font-medium text-neutral-800">{item.name}</span><SkillRating level={item.level} /></div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="w-full border-y-[1.5px] border-[#3b52a1] py-2 mb-6 text-center bg-neutral-50">
                <h2 className="text-[15px] font-bold text-[#3b52a1] tracking-[0.2em] uppercase">Projects</h2>
              </div>
              <div className="space-y-10">
                {PROJECTS.filter(p => p.featured).slice(0, 3).map((project) => (
                  <div key={project.id} className="flex">
                    <div className="w-1/3 pr-6"><div className="text-[13px] font-bold text-[#3b52a1] uppercase mb-1">{project.title}</div></div>
                    <div className="w-2/3">
                      <p className="text-[13px] leading-relaxed text-neutral-700 text-justify"><span className="font-bold text-neutral-900 uppercase text-[11px] block mb-1">{project.subtitle}</span>{project.description}</p>
                      <div className="flex flex-wrap gap-3 mt-4">
                        {project.metrics.map((m, i) => (
                          <div key={i} className="flex flex-col bg-neutral-50 border border-neutral-100 rounded-lg px-4 py-2 min-w-[100px]">
                            <span className="text-[8px] text-neutral-500 uppercase font-black tracking-widest mb-1 opacity-60">{m.label}</span>
                            <span className="text-[12px] font-bold text-[#3b52a1]">{m.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-auto pt-16 border-t border-neutral-100 text-center relative z-10">
            <p className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">Document generated // Verified Technical Record</p>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media print {
          @page { margin: 0; size: A4; }
          body { background-color: white !important; }
          .min-h-screen { min-height: auto; padding: 0 !important; }
          .print\:hidden { display: none !important; }
          .fixed { display: none !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </>
  );
};
