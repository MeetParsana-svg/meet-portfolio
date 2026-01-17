
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LOADING_STEPS = [
  "INITIALIZING_CORE_ENGINE...",
  "ESTABLISHING_NEURAL_LINK...",
  "OPTIMIZING_SHADERS...",
  "SYNCING_ARCHIVE_DATA...",
  "HANDSHAKE_COMPLETE"
];

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress bar simulation
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 1200);
          }, 800);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    // Text step simulation
    const stepTimer = setInterval(() => {
      setStep(prev => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(stepTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.1,
            filter: "blur(20px)",
          }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-6 overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.3, 0.2] 
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" 
          />

          <div className="w-full max-w-sm relative">
            {/* Identity Logo Reveal */}
            <div className="mb-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block"
              >
                <h1 className="text-4xl font-bold tracking-[0.3em] text-white mb-2">
                  PARSANA<span className="text-blue-500">.</span>
                </h1>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </motion.div>
            </div>

            {/* Terminal Style Logs */}
            <div className="mb-8 h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-[10px] font-mono text-neutral-500 tracking-[0.3em] text-center uppercase"
                >
                  {LOADING_STEPS[step]}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Precision Loading Bar */}
            <div className="relative h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]"
                style={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 50, damping: 20 }}
              />
              {/* Scanning light */}
              <motion.div 
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent z-10"
              />
            </div>

            <div className="mt-4 flex justify-between items-center px-1">
              <span className="text-[9px] font-mono text-neutral-700 tracking-widest uppercase">Booting_System</span>
              <span className="text-[9px] font-mono text-blue-500 font-bold">{Math.round(progress)}%</span>
            </div>
          </div>

          {/* Corner Decorations */}
          <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-white/20" />
          <div className="absolute top-10 right-10 w-4 h-4 border-t border-r border-white/20" />
          <div className="absolute bottom-10 left-10 w-4 h-4 border-b border-l border-white/20" />
          <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-white/20" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
