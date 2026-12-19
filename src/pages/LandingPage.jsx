import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Layers,
  LineChart,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { PILLARS, TEAM_AVATARS } from '../data/atlasData';
import TextDecode from '../components/motion/TextDecode';
import OdometerNumber from '../components/motion/OdometerNumber';
import DepthCarousel from '../components/motion/DepthCarousel';
import AvatarFanout from '../components/motion/AvatarFanout';

export default function LandingPage() {
  const { navigate } = useAtlas();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 700], [0, 110]);

  return (
    <div className="w-full overflow-hidden">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative w-full min-h-[92vh] flex items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=85"
            alt="Community changemakers collaborating on digital literacy"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#173F35]/95 via-[#173F35]/80 to-[#173F35]/35" />
        </motion.div>

        <div className="relative z-10 w-[94%] max-w-[1600px] mx-auto py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-8 text-[#F7F4EA]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs uppercase tracking-[0.2em] text-[#D6AE65] font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              ATLAS by People4Good
            </motion.div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[74px] font-bold leading-[1.05] tracking-tight">
              <TextDecode text="Technology should empower every changemaker." />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-[#EAE4D6] max-w-2xl leading-relaxed"
            >
              Discover where your organisation stands, uncover opportunities, and build a
              practical digital transformation journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                type="button"
                onClick={() => navigate('assessment')}
                className="px-7 py-4 rounded-full bg-[#D98268] hover:bg-[#c87157] text-white font-semibold text-base inline-flex items-center gap-2.5 shadow-xl hover:scale-[1.02] transition-all"
              >
                Start Your Assessment
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('overview')}
                className="px-7 py-4 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-base transition-all"
              >
                Explore ATLAS
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="lg:col-span-4 hidden lg:block"
          >
            <div className="rounded-3xl bg-[#F7F4EA]/95 dark:bg-[#1A3028]/95 text-[var(--text-primary)] p-7 shadow-2xl border border-white/20 space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Illustrative Benchmark
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#245C4A]/15 text-[#245C4A] dark:text-[#D6AE65]">
                  Developing Stage
                </span>
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)]">NGO Readiness Index</p>
                <div className="text-5xl font-bold text-[#173F35] dark:text-[#F7F4EA] mt-1">
                  <OdometerNumber value={64} suffix="/100" />
                </div>
              </div>
              <div className="pt-2 border-t border-[var(--border-color)]">
                <AvatarFanout avatars={TEAM_AVATARS} label="Sector Changemakers" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. OUR MISSION */}
      <section className="w-[94%] max-w-[1600px] mx-auto py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Our Mission
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
            <TextDecode text="Bridging the digital divide for grassroots impact." />
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Non-profits solve humanity’s hardest problems, yet too many are held back by
            fragmented spreadsheets, manual reporting, and overwhelming software choices.
            ATLAS translates complex technology strategy into clear, human-centred steps.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-4">
            <div className="surface-card rounded-2xl p-5">
              <div className="text-3xl sm:text-4xl font-bold text-[#173F35] dark:text-[#D6AE65]">
                <OdometerNumber value={5} />
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Core transformation pillars tailored to NGOs
              </p>
            </div>
            <div className="surface-card rounded-2xl p-5">
              <div className="text-3xl sm:text-4xl font-bold text-[#D98268]">
                <OdometerNumber value={15} suffix=" min" />
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Guided diagnostic for your entire leadership team
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1400&q=80"
              alt="Women empowerment and community education initiative"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 3. HOW ATLAS WORKS */}
      <section className="w-full bg-[var(--bg-secondary)]/55 py-24 border-y border-[var(--border-color)]">
        <div className="w-[94%] max-w-[1600px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#245C4A] dark:text-[#D6AE65]">
              How ATLAS Works
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold">
              From diagnostic clarity to field-ready execution.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Assess',
                desc: 'Complete a 15-question guided diagnostic across infrastructure, data, engagement, literacy, and governance.',
                icon: Compass,
              },
              {
                step: '02',
                title: 'Understand',
                desc: 'Receive an instant readiness score, maturity stage, and clear breakdown of strengths and gaps.',
                icon: LineChart,
              },
              {
                step: '03',
                title: 'Plan',
                desc: 'Review prioritised, low-jargon recommendations ranked by impact and implementation effort.',
                icon: Layers,
              },
              {
                step: '04',
                title: 'Track',
                desc: 'Manage milestones with interactive drag-and-swipe action cards as your team builds momentum.',
                icon: CheckCircle2,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="surface-card rounded-3xl p-7 flex flex-col justify-between space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-metric text-sm font-bold text-[#D98268]">
                      STEP {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-2xl bg-[#173F35]/10 dark:bg-[#D6AE65]/15 flex items-center justify-center text-[#173F35] dark:text-[#D6AE65]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl font-bold">{item.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DIGITAL TRANSFORMATION PILLARS (DEPTH CAROUSEL) */}
      <section className="w-[94%] max-w-[1600px] mx-auto py-24 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
              Digital Transformation Pillars
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold">
              Five dimensions of resilient NGOs.
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Use the arrows or keyboard to explore each pillar. ATLAS evaluates all five
            holistically.
          </p>
        </div>

        <DepthCarousel
          items={PILLARS}
          renderItem={(pillar) => (
            <div className="surface-card rounded-3xl overflow-hidden shadow-xl">
              <div className="h-52 sm:h-60 overflow-hidden relative">
                <img
                  src={pillar.image}
                  alt={pillar.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span className="absolute bottom-4 left-5 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#173F35]">
                  {pillar.shortName}
                </span>
              </div>
              <div className="p-6 sm:p-7 space-y-2">
                <h3 className="font-editorial text-2xl font-bold">{pillar.name}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          )}
        />
      </section>

      {/* 5. WHY DIGITAL READINESS MATTERS + IMPACT */}
      <section className="w-[94%] max-w-[1600px] mx-auto pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
          <img
            src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1200&q=80"
            alt="Rural digital literacy and volunteer collaboration"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#245C4A] dark:text-[#D6AE65]">
            Why Digital Readiness Matters
          </span>
          <h2 className="font-editorial text-3xl sm:text-5xl font-bold leading-tight">
            More time with communities. Less time wrestling spreadsheets.
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            When an NGO’s digital foundation is aligned, field workers capture impact
            offline, leadership sees live outcomes, and donor reporting takes hours instead
            of weeks.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
            <div className="surface-neu rounded-2xl p-5 space-y-1">
              <ShieldCheck className="w-6 h-6 text-[#245C4A] dark:text-[#D6AE65]" />
              <div className="text-3xl font-bold pt-2">
                <OdometerNumber value={100} suffix="%" />
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Ethical beneficiary data stewardship
              </p>
            </div>
            <div className="surface-neu rounded-2xl p-5 space-y-1">
              <Users className="w-6 h-6 text-[#D98268]" />
              <div className="text-3xl font-bold pt-2">
                <OdometerNumber value={3} suffix="x" />
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Faster grant & impact reporting cycles
              </p>
            </div>
            <div className="surface-neu rounded-2xl p-5 space-y-1">
              <Sparkles className="w-6 h-6 text-[#D6AE65]" />
              <div className="text-3xl font-bold pt-2">
                <OdometerNumber value={12} suffix="+" />
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                Actionable roadmap milestones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA */}
      <section className="w-[94%] max-w-[1600px] mx-auto mb-10">
        <div className="rounded-[2rem] bg-[#173F35] text-[#F7F4EA] p-10 sm:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-4 max-w-2xl">
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold">
              Ready to map your digital transformation?
            </h2>
            <p className="text-[#EAE4D6] text-base sm:text-lg">
              Start with your NGO profile or jump straight into the 15-question guided
              assessment.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold transition-all"
            >
              Set Up NGO Profile
            </button>
            <button
              type="button"
              onClick={() => navigate('assessment')}
              className="px-7 py-4 rounded-full bg-[#D6AE65] hover:bg-[#c59d54] text-[#173F35] font-bold inline-flex items-center gap-2 transition-all"
            >
              Begin Assessment
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
