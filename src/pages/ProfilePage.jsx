import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Check, MapPin, Save, Users, Wrench } from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import TextDecode from '../components/motion/TextDecode';

const ORG_SIZES = ['1–14 Staff', '15–50 Staff', '51–150 Staff', '150+ Staff'];
const FOCUS_OPTIONS = [
  'Education & Literacy',
  'Women Empowerment',
  'Rural Livelihoods',
  'Healthcare & Nutrition',
  'Climate & Environment',
  'Youth & Digital Skills',
];
const TECH_SUPPORT_OPTIONS = [
  'No dedicated IT staff',
  'Part-time IT Consultant',
  '1–2 Internal IT Staff',
  'Dedicated Technology Team',
];

export default function ProfilePage() {
  const { profile, saveProfile, navigate } = useAtlas();
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});

  const completedFields = [
    form.orgName.trim(),
    form.orgSize,
    form.focusAreas.length > 0,
    form.location.trim(),
    form.techSupport,
  ].filter(Boolean).length;

  const progressPct = Math.round((completedFields / 5) * 100);

  const toggleFocusArea = (area) => {
    setForm((prev) => {
      const exists = prev.focusAreas.includes(area);
      return {
        ...prev,
        focusAreas: exists
          ? prev.focusAreas.filter((a) => a !== area)
          : [...prev.focusAreas, area],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.orgName.trim()) nextErrors.orgName = 'Organisation name is required.';
    if (!form.location.trim()) nextErrors.location = 'Location is required.';
    if (form.focusAreas.length === 0)
      nextErrors.focusAreas = 'Select at least one focus area.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    saveProfile(form);
  };

  return (
    <div className="w-[94%] max-w-[1600px] mx-auto py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D98268]">
            Organisation Identity
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold">
            <TextDecode text="NGO Profile" />
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Tell ATLAS about your organisation’s size, mission areas, and technology
            support so recommendations fit your real-world capacity.
          </p>
        </div>

        <div className="surface-card rounded-2xl px-5 py-3.5 min-w-[220px]">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <span className="text-[var(--text-muted)]">Profile Completeness</span>
            <span className="font-metric text-[#245C4A] dark:text-[#D6AE65]">
              {progressPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              className="h-full bg-[#245C4A] dark:bg-[#D6AE65] rounded-full"
            />
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="surface-card rounded-3xl p-7 space-y-5">
            <div className="flex items-center gap-2.5 text-[#173F35] dark:text-[#D6AE65]">
              <Building2 className="w-5 h-5" />
              <h2 className="font-editorial text-2xl font-bold">Basic Details</h2>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold">Organisation Name</label>
              <input
                type="text"
                value={form.orgName}
                onChange={(e) => setForm({ ...form, orgName: e.target.value })}
                placeholder="e.g., Sahayata Community Foundation"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[#245C4A] text-sm"
              />
              {errors.orgName && (
                <p className="text-xs text-[#D98268] font-medium">{errors.orgName}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#D98268]" />
                Primary Location & Reach
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g., Jaipur, Rajasthan (Multi-district)"
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[#245C4A] text-sm"
              />
              {errors.location && (
                <p className="text-xs text-[#D98268] font-medium">{errors.location}</p>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#245C4A] dark:text-[#D6AE65]" />
                Organisation Size
              </label>
              <div className="grid grid-cols-2 gap-3">
                {ORG_SIZES.map((size) => {
                  const selected = form.orgSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setForm({ ...form, orgSize: size })}
                      className={`px-4 py-3 rounded-xl text-sm font-medium border text-left transition-all ${
                        selected
                          ? 'bg-[#173F35] text-white border-[#173F35] shadow-md'
                          : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[#245C4A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="surface-card rounded-3xl p-7 space-y-5">
            <h2 className="font-editorial text-2xl font-bold">Focus Areas</h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Select all programme areas your NGO actively serves.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FOCUS_OPTIONS.map((area) => {
                const selected = form.focusAreas.includes(area);
                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() => toggleFocusArea(area)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium border flex items-center justify-between transition-all ${
                      selected
                        ? 'bg-[#245C4A] text-white border-[#245C4A]'
                        : 'bg-[var(--bg-primary)] border-[var(--border-color)] hover:border-[#245C4A]'
                    }`}
                  >
                    <span>{area}</span>
                    {selected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {errors.focusAreas && (
              <p className="text-xs text-[#D98268] font-medium">{errors.focusAreas}</p>
            )}

            <div className="pt-3 space-y-2">
              <label className="block text-sm font-semibold flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-[#D6AE65]" />
                Available Technology Support
              </label>
              <select
                value={form.techSupport}
                onChange={(e) => setForm({ ...form, techSupport: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[#245C4A] text-sm"
              >
                {TECH_SUPPORT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('assessment')}
              className="px-6 py-3.5 rounded-full border border-[var(--border-color)] text-sm font-semibold hover:bg-[var(--bg-secondary)] transition-colors"
            >
              Go to Assessment
            </button>
            <button
              type="submit"
              className="px-7 py-3.5 rounded-full bg-[#173F35] hover:bg-[#245C4A] text-white text-sm font-semibold inline-flex items-center gap-2 shadow-lg transition-all"
            >
              <Save className="w-4 h-4" />
              Save NGO Profile
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
