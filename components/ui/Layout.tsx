
import React, { useState } from 'react';
import { NavItem } from '../../types';
import { NAV_ITEMS } from '../../constants';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-white/20">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/50 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-lg font-bold tracking-tighter text-white flex items-center gap-2 group">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse group-hover:scale-125 transition-transform" />
            PARSANA<span className="text-neutral-500 font-normal">.DEV</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <Link 
                key={item.path} 
                to={item.path} 
                className={`text-sm font-medium transition-all hover:text-white relative group ${
                  location.pathname === item.path ? 'text-white' : 'text-neutral-400'
                }`}
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div layoutId="nav-indicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <button 
            className="md:hidden text-neutral-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              {NAV_ITEMS.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-4xl font-bold text-neutral-300 hover:text-white tracking-tighter"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-grow pt-16">
        {children}
      </main>

      <footer className="border-t border-white/5 py-16 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-neutral-500 text-xs font-mono tracking-widest uppercase">
            [ARCHIVE_{new Date().getFullYear()}] // DESIGNED_FOR_SCALE
          </div>
          <div className="flex items-center gap-10">
            <a href="https://linkedin.com/in/meet-parsana-7a132037a" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-blue-400 transition-colors flex items-center gap-2 group">
              <Linkedin className="w-5 h-5" />
              <span className="text-[10px] font-mono hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">CONNECT</span>
            </a>
            <a href="mailto:parsanameet8@gmail.com" className="text-neutral-500 hover:text-blue-400 transition-colors flex items-center gap-2 group">
              <Mail className="w-5 h-5" />
              <span className="text-[10px] font-mono hidden md:inline opacity-0 group-hover:opacity-100 transition-opacity">CONTACT</span>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
