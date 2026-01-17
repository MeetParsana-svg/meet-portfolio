
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './components/ui/Layout';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ExperiencePage } from './pages/Experience';
import { StackPage } from './pages/Stack';
import { ResumePage } from './pages/Resume';
import { Preloader } from './components/ui/Preloader';
import { AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Router>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        {isLoading ? (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        ) : (
          <Layout key="main-layout">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/stack" element={<StackPage />} />
              <Route path="/resume" element={<ResumePage />} />
            </Routes>
          </Layout>
        )}
      </AnimatePresence>
    </Router>
  );
};

export default App;
