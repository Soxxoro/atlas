export const PILLARS = [
  {
    id: 'infrastructure',
    name: 'Digital Infrastructure',
    shortName: 'Infrastructure',
    description:
      'Reliable devices, cloud storage, connectivity, and collaborative tools that keep field and office teams connected.',
    icon: 'Server',
    color: '#173F35',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'data',
    name: 'Data & Impact Measurement',
    shortName: 'Data & Impact',
    description:
      'Structured beneficiary tracking, outcome analytics, and ethical data collection for transparent reporting.',
    icon: 'BarChart3',
    color: '#245C4A',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'engagement',
    name: 'Donor & Community Engagement',
    shortName: 'Engagement',
    description:
      'Digital storytelling, transparent donor portals, and two-way communication channels with communities served.',
    icon: 'HeartHandshake',
    color: '#D98268',
    image:
      'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'literacy',
    name: 'Team Digital Literacy',
    shortName: 'Digital Literacy',
    description:
      'Continuous staff training, digital champions, and an inclusive culture where every changemaker feels confident.',
    icon: 'GraduationCap',
    color: '#D6AE65',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'governance',
    name: 'Cybersecurity & Governance',
    shortName: 'Governance',
    description:
      'Data privacy policies, role-based access, regular backups, and safeguarding vulnerable community records.',
    icon: 'ShieldCheck',
    color: '#242C29',
    image:
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80',
  },
];

export const ASSESSMENT_QUESTIONS = [
  // Infrastructure
  {
    id: 'q1',
    pillarId: 'infrastructure',
    question: 'How does your team currently store and share organisational documents?',
    options: [
      { label: 'Personal devices & USB drives with manual email attachments', score: 1 },
      { label: 'Basic free cloud folders without clear folder structure', score: 2 },
      { label: 'Shared organisational cloud workspace with team permissions', score: 3 },
      { label: 'Integrated cloud suite with offline field sync and automated backups', score: 4 },
    ],
  },
  {
    id: 'q2',
    pillarId: 'infrastructure',
    question: 'How reliable are devices and internet connectivity for your field staff?',
    options: [
      { label: 'Staff mostly use personal phones with frequent connectivity gaps', score: 1 },
      { label: 'Shared office computers; limited mobile tools in the field', score: 2 },
      { label: 'Assigned laptops/tablets for core staff with decent connectivity', score: 3 },
      { label: 'Purpose-built field devices with offline-first apps and stipends', score: 4 },
    ],
  },
  {
    id: 'q3',
    pillarId: 'infrastructure',
    question: 'How are day-to-day operations and project workflows coordinated?',
    options: [
      { label: 'Paper registers, verbal updates, and ad-hoc messaging', score: 1 },
      { label: 'Spreadsheets and group chats across multiple platforms', score: 2 },
      { label: 'Centralised project management tool for core programmes', score: 3 },
      { label: 'Unified digital operations hub connected to reporting', score: 4 },
    ],
  },
  // Data & Impact
  {
    id: 'q4',
    pillarId: 'data',
    question: 'How do you collect and track beneficiary & programme data?',
    options: [
      { label: 'Paper forms entered manually months later', score: 1 },
      { label: 'Basic digital forms exported into separate spreadsheets', score: 2 },
      { label: 'Standardised digital intake linked to a central database', score: 3 },
      { label: 'Real-time mobile data collection with automated impact dashboards', score: 4 },
    ],
  },
  {
    id: 'q5',
    pillarId: 'data',
    question: 'How often does your leadership use data to adjust programme decisions?',
    options: [
      { label: 'Rarely — mostly compiled once a year for donor reports', score: 1 },
      { label: 'Quarterly reviews using manually assembled spreadsheets', score: 2 },
      { label: 'Monthly programme reviews with visualised outcome metrics', score: 3 },
      { label: 'Continuous live dashboards informing weekly field decisions', score: 4 },
    ],
  },
  {
    id: 'q6',
    pillarId: 'data',
    question: 'How standardised are your impact indicators across different grants?',
    options: [
      { label: 'Every donor has a completely separate tracking format', score: 1 },
      { label: 'Some shared metrics, but mostly custom spreadsheets per grant', score: 2 },
      { label: 'Core organisational KPIs mapped to most donor frameworks', score: 3 },
      { label: 'Unified impact taxonomy with one-click donor-specific exports', score: 4 },
    ],
  },
  // Engagement
  {
    id: 'q7',
    pillarId: 'engagement',
    question: 'How do you manage relationships with donors, partners, and volunteers?',
    options: [
      { label: 'Email inbox and scattered contact lists', score: 1 },
      { label: 'A master spreadsheet updated periodically', score: 2 },
      { label: 'Dedicated CRM tracking donations, pledges, and communications', score: 3 },
      { label: 'Automated CRM with personalised impact updates and portals', score: 4 },
    ],
  },
  {
    id: 'q8',
    pillarId: 'engagement',
    question: 'How accessible is your digital presence for communities and supporters?',
    options: [
      { label: 'Outdated website or social-media-only presence', score: 1 },
      { label: 'Basic informational website updated a few times a year', score: 2 },
      { label: 'Mobile-friendly site with clear programmes and donation flow', score: 3 },
      { label: 'Multilingual, accessible digital hub with two-way feedback', score: 4 },
    ],
  },
  {
    id: 'q9',
    pillarId: 'engagement',
    question: 'How do communities you serve share feedback with your organisation?',
    options: [
      { label: 'Informal conversations during field visits', score: 1 },
      { label: 'Paper suggestion boxes or periodic phone surveys', score: 2 },
      { label: 'Digital feedback forms or dedicated WhatsApp/SMS channels', score: 3 },
      { label: 'Closed-loop feedback system tracked alongside programme data', score: 4 },
    ],
  },
  // Digital Literacy
  {
    id: 'q10',
    pillarId: 'literacy',
    question: 'How confident is your staff in using digital tools for daily work?',
    options: [
      { label: 'Only 1–2 tech-savvy staff handle all digital tasks', score: 1 },
      { label: 'Basic comfort with messaging and documents, hesitant with new tools', score: 2 },
      { label: 'Most staff use core digital tools independently', score: 3 },
      { label: 'High digital confidence across field and office teams', score: 4 },
    ],
  },
  {
    id: 'q11',
    pillarId: 'literacy',
    question: 'What kind of digital training or onboarding do you provide?',
    options: [
      { label: 'No formal training; staff learn by trial and error', score: 1 },
      { label: 'Occasional ad-hoc workshops when a new tool is introduced', score: 2 },
      { label: 'Structured onboarding for core tools and peer support', score: 3 },
      { label: 'Ongoing learning pathways with designated digital champions', score: 4 },
    ],
  },
  {
    id: 'q12',
    pillarId: 'literacy',
    question: 'How does leadership approach technology investment and change?',
    options: [
      { label: 'Viewed as an overhead cost rather than a programme enabler', score: 1 },
      { label: 'Open to free tools when urgent needs arise', score: 2 },
      { label: 'Includes modest annual budget for software and training', score: 3 },
      { label: 'Champions digital transformation as a core strategic pillar', score: 4 },
    ],
  },
  // Governance
  {
    id: 'q13',
    pillarId: 'governance',
    question: 'How do you protect sensitive beneficiary and donor data?',
    options: [
      { label: 'No formal privacy policy or password standards', score: 1 },
      { label: 'Basic password protection on office computers', score: 2 },
      { label: 'Written data protection policy with role-based access', score: 3 },
      { label: 'Enforced 2FA, encryption, consent workflows, and regular audits', score: 4 },
    ],
  },
  {
    id: 'q14',
    pillarId: 'governance',
    question: 'What happens if a key staff laptop or phone is lost or damaged?',
    options: [
      { label: 'Data on that device would likely be permanently lost', score: 1 },
      { label: 'Some files are backed up manually on external drives', score: 2 },
      { label: 'Cloud sync protects most documents', score: 3 },
      { label: 'Automated encrypted backups and remote device wipe capability', score: 4 },
    ],
  },
  {
    id: 'q15',
    pillarId: 'governance',
    question: 'How do you manage software licences and vendor/tool continuity?',
    options: [
      { label: 'Tools are registered under personal staff emails', score: 1 },
      { label: 'Shared generic login for most accounts', score: 2 },
      { label: 'Organisational admin accounts with documented ownership', score: 3 },
      { label: 'Centralised IT asset register with offboarding checklists', score: 4 },
    ],
  },
];

export const INITIAL_PROFILE = {
  orgName: 'Sahayata Community Foundation',
  orgSize: '15–50 Staff',
  focusAreas: ['Education & Literacy', 'Women Empowerment', 'Rural Livelihoods'],
  location: 'Jaipur, Rajasthan (Multi-district)',
  techSupport: 'Part-time IT Consultant',
};

export const TEAM_AVATARS = [
  {
    name: 'Ananya Sharma',
    role: 'Programme Director',
    initials: 'AS',
    color: '#173F35',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Rohan Verma',
    role: 'Field Operations Lead',
    initials: 'RV',
    color: '#245C4A',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Meera Nair',
    role: 'M&E Specialist',
    initials: 'MN',
    color: '#D98268',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Kabir Patel',
    role: 'Donor Relations',
    initials: 'KP',
    color: '#D6AE65',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Priya Das',
    role: 'Digital Champion',
    initials: 'PD',
    color: '#242C29',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
];

export const INITIAL_ROADMAP_ITEMS = [
  {
    id: 'act-1',
    title: 'Migrate shared programme files to structured cloud workspace',
    pillar: 'Digital Infrastructure',
    impact: 'High',
    effort: 'Low',
    status: 'completed',
    timeline: 'Month 1',
    description:
      'Consolidate scattered spreadsheets and field reports into a single Google Workspace / Microsoft 365 Nonprofit drive with role-based folders.',
    milestones: ['Audit existing folders', 'Set up Nonprofit licence', 'Migrate active grant files'],
  },
  {
    id: 'act-2',
    title: 'Deploy offline-capable mobile intake forms for field workers',
    pillar: 'Data & Impact Measurement',
    impact: 'High',
    effort: 'Medium',
    status: 'in_progress',
    timeline: 'Month 1–2',
    description:
      'Replace paper beneficiary registers with KoboToolbox or CommCare forms that sync automatically when field staff reach connectivity.',
    milestones: ['Digitise 3 core intake forms', 'Pilot with 5 field coordinators', 'Train full field team'],
  },
  {
    id: 'act-3',
    title: 'Enable two-factor authentication (2FA) across all staff accounts',
    pillar: 'Cybersecurity & Governance',
    impact: 'High',
    effort: 'Low',
    status: 'in_progress',
    timeline: 'Month 1',
    description:
      'Protect sensitive beneficiary and donor records by enforcing 2FA and password managers for every organisational email and CRM account.',
    milestones: ['Draft 1-page security checklist', 'Enforce 2FA on admin accounts', 'Roll out to all staff'],
  },
  {
    id: 'act-4',
    title: 'Launch a lightweight donor & partner CRM',
    pillar: 'Donor & Community Engagement',
    impact: 'Medium',
    effort: 'Medium',
    status: 'not_started',
    timeline: 'Month 2–3',
    description:
      'Centralise grant deadlines, donor touchpoints, and quarterly impact newsletters in one searchable CRM.',
    milestones: ['Clean existing contact lists', 'Import into nonprofit CRM', 'Automate thank-you receipts'],
  },
  {
    id: 'act-5',
    title: 'Establish monthly "Digital Champion" peer-learning circles',
    pillar: 'Team Digital Literacy',
    impact: 'Medium',
    effort: 'Low',
    status: 'not_started',
    timeline: 'Month 2',
    description:
      'Pair confident staff with field teams for 45-minute practical sessions on spreadsheets, data privacy, and digital storytelling.',
    milestones: ['Nominate 2 digital champions', 'Create 3-month topic calendar', 'Host first session'],
  },
];

export const SAMPLE_RESULTS = {
  isSample: true,
  overallScore: 64,
  maturityLevel: 'Developing',
  pillarScores: {
    infrastructure: 72,
    data: 58,
    engagement: 68,
    literacy: 61,
    governance: 60,
  },
  strengths: [
    'Strong commitment to community engagement and donor transparency',
    'Core office team already uses cloud-based document collaboration',
    'Clear leadership willingness to invest in practical digital tools',
  ],
  opportunities: [
    'Field data collection still relies heavily on manual paper-to-spreadsheet entry',
    'Cybersecurity hygiene (2FA, offboarding, backups) needs formalisation',
    'Structured digital literacy onboarding for new field coordinators',
  ],
  summary:
    'Your organisation has built a solid operational foundation and communicates well with supporters. Focusing next on offline-first field data collection and basic cybersecurity governance will unlock major time savings and stronger impact reporting.',
};

export function calculateAssessmentResults(answers) {
  const pillarTotals = {};
  const pillarCounts = {};

  PILLARS.forEach((p) => {
    pillarTotals[p.id] = 0;
    pillarCounts[p.id] = 0;
  });

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const val = answers[q.id];
    if (typeof val === 'number') {
      pillarTotals[q.pillarId] += val;
      pillarCounts[q.pillarId] += 1;
    }
  });

  const pillarScores = {};
  let sumScores = 0;
  let countPillars = 0;

  PILLARS.forEach((p) => {
    const count = pillarCounts[p.id];
    if (count > 0) {
      const pct = Math.round((pillarTotals[p.id] / (count * 4)) * 100);
      pillarScores[p.id] = pct;
      sumScores += pct;
      countPillars += 1;
    } else {
      pillarScores[p.id] = 0;
    }
  });

  const overallScore = countPillars > 0 ? Math.round(sumScores / countPillars) : 0;

  let maturityLevel = 'Emerging';
  if (overallScore >= 80) maturityLevel = 'Leading';
  else if (overallScore >= 65) maturityLevel = 'Established';
  else if (overallScore >= 45) maturityLevel = 'Developing';

  const sortedPillars = [...PILLARS].sort(
    (a, b) => (pillarScores[b.id] || 0) - (pillarScores[a.id] || 0)
  );

  const topPillar = sortedPillars[0];
  const lowPillar = sortedPillars[sortedPillars.length - 1];

  return {
    isSample: false,
    overallScore,
    maturityLevel,
    pillarScores,
    strengths: [
      `Strongest performance in ${topPillar.name} (${pillarScores[topPillar.id]}%)`,
      'Clear baseline awareness of digital tools across core operations',
      'Readiness to align technology investments with programme outcomes',
    ],
    opportunities: [
      `Prioritise foundational upgrades in ${lowPillar.name} (${pillarScores[lowPillar.id]}%)`,
      'Standardise data workflows between field teams and leadership',
      'Establish recurring digital literacy and security check-ins',
    ],
    summary: `Based on your completed assessment, your organisation is at the ${maturityLevel} stage (${overallScore}/100). Your strongest capability is ${topPillar.name}, while ${lowPillar.name} offers the highest-leverage opportunity for immediate improvement.`,
  };
}
