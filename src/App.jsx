import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { AtlasProvider, useAtlas } from './context/AtlasContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ThemeWipe from './components/motion/ThemeWipe';
import ToastStack from './components/motion/ToastStack';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import AssessmentPage from './pages/AssessmentPage';
import ResultsPage from './pages/ResultsPage';
import RoadmapPage from './pages/RoadmapPage';

function AtlasShell() {
  const { activeRoute } = useAtlas();

  const renderPage = () => {
    switch (activeRoute) {
      case 'overview':
        return <DashboardPage />;
      case 'profile':
        return <ProfilePage />;
      case 'assessment':
        return <AssessmentPage />;
      case 'results':
        return <ResultsPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'landing':
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <ThemeWipe />
      <Navbar />
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <ToastStack />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AtlasProvider>
        <AtlasShell />
      </AtlasProvider>
    </MotionConfig>
  );
}
