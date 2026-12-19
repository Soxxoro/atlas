import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Menu, Moon, Sun, X } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'profile', label: 'NGO Profile' },
  { id: 'assessment', label: 'Assessment' },
  { id: 'results', label: 'Results' },
  { id: 'roadmap', label: 'Action Plan' },
];

export default function Navbar() {
  const { activeRoute, navigate, theme, toggleThemeWithWipe } = useAtlas();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleThemeClick = (e) => {
    toggleThemeWithWipe(e.clientX, e.clientY);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[var(--bg-primary)]/85 border-b border-[var(--border-color)]">
      <div className="w-[94%] max-w-[1600px] mx-auto h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#173F35] text-[#F7F4EA] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Compass className="w-5 h-5 text-[#D6AE65]" />
          </div>
          <div>
            <span className="font-editorial text-xl font-bold tracking-tight text-[var(--text-primary)] block leading-none">
              ATLAS
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] font-medium">
              by People4Good
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-[var(--bg-secondary)]/70 p-1.5 rounded-full border border-[var(--border-color)]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#173F35] dark:bg-[#245C4A]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleThemeClick}
            aria-label="Toggle dark or light mode"
            className="w-10 h-10 rounded-full surface-card flex items-center justify-center text-[var(--text-primary)] hover:scale-105 transition-transform"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 text-[#173F35]" />
            ) : (
              <Sun className="w-4 h-4 text-[#D6AE65]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => navigate('assessment')}
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#173F35] hover:bg-[#245C4A] text-white text-sm font-semibold transition-all shadow-md hover:shadow-lg"
          >
            Start Assessment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle mobile menu"
            className="lg:hidden w-10 h-10 rounded-full surface-card flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-[var(--border-color)] bg-[var(--bg-primary)] overflow-hidden"
          >
            <div className="w-[94%] mx-auto py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    activeRoute === item.id
                      ? 'bg-[#173F35] text-white'
                      : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
