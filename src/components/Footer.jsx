import React from 'react';
import { Compass, ArrowUpRight } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';

export default function Footer() {
  const { navigate } = useAtlas();

  return (
    <footer className="w-full border-t border-[var(--border-color)] bg-[var(--bg-secondary)]/60 mt-20">
      <div className="w-[94%] max-w-[1600px] mx-auto py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#173F35] text-[#F7F4EA] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#D6AE65]" />
            </div>
            <div>
              <span className="font-editorial text-xl font-bold text-[var(--text-primary)] block leading-none">
                ATLAS
              </span>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                by People4Good
              </span>
            </div>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md leading-relaxed">
            Empowering grassroots and mid-sized NGOs to assess digital readiness, prioritise
            human-centred technology, and build sustainable transformation roadmaps.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Platform
          </h4>
          <ul className="space-y-2 text-sm">
            {[
              { id: 'overview', label: 'Overview Dashboard' },
              { id: 'profile', label: 'NGO Profile' },
              { id: 'assessment', label: 'Guided Assessment' },
              { id: 'results', label: 'Readiness Results' },
              { id: 'roadmap', label: 'Action Roadmap' },
            ].map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => navigate(link.id)}
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition-colors"
                >
                  {link.label}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Humanitarian Tech Principles
          </h4>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Built with accessibility, low-bandwidth resilience, and ethical beneficiary data
            stewardship at the core.
          </p>
          <p className="text-xs text-[var(--text-muted)] pt-2">
            © {new Date().getFullYear()} People4Good. ATLAS Digital Transformation Platform.
          </p>
        </div>
      </div>
    </footer>
  );
}
