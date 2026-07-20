import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import {
  Grid, Bug, CheckSquare, Wrench, Layers, Terminal,
  Mail, Phone, MapPin, Linkedin, Menu, X, ChevronRight,
  Download, ExternalLink, Shield, Zap, Gamepad2, Link2,
  Brain, Eye, Globe, Lock, Activity, GraduationCap, ChevronDown, ChevronUp
} from 'lucide-react';

// ─── Theme colors (light) ────────────────────────────────────────────────────
const C = {
  bg: '#FFFFFF',
  surface: '#F7F9FC',
  border: '#E2E8F0',
  accent: '#0066CC',
  violet: '#6B48FF',
  green: '#16A34A',
  amber: '#D97706',
  red: '#DC2626',
  text: '#0F172A',
  textSec: '#475569',
  textMuted: '#94A3B8',
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  useEffect(() => {
    // SEO meta tags
    document.title = 'Himanshu Srivastava | Quality Assurance Engineer & SDET';
    const setMeta = (name: string, content: string, prop = false) => {
      const attr = prop ? 'property' : 'name';
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
      el.setAttribute('content', content);
    };
    setMeta('description', 'Himanshu Srivastava — QA Engineer and SDET based in Delhi, India. 2+ years testing gaming, blockchain, AI, AR/VR, and web products. Available for freelance, contract, and consulting QA work.');
    setMeta('keywords', 'QA Engineer, SDET, Software Tester, Manual Testing, Automation Testing, Selenium, Playwright, Appium, API Testing, Security Testing, Performance Testing, JIRA, OWASP ZAP, JMeter, k6, Unity Testing, Blockchain Testing, NFT Testing, AR VR Testing, Freelance QA, Contract QA, QA Consultant, Delhi, India');
    setMeta('og:title', 'Himanshu Srivastava | QA Engineer & SDET', false);
    setMeta('og:description', '2+ years of QA across gaming, blockchain, AI, AR/VR & web. Available for freelance and contract work.', false);
    setMeta('og:type', 'website', false);
    setMeta('og:site_name', 'Himanshu Srivastava Portfolio', false);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', 'Himanshu Srivastava | QA Engineer & SDET');
    setMeta('twitter:description', '2+ years of QA across gaming, blockchain, AI, AR/VR & web. Available for freelance and contract work.');
    setMeta('theme-color', '#0066CC');
    setMeta('viewport', 'width=device-width, initial-scale=1.0');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ['about', 'skills', 'experience', 'projects', 'services', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) { element.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: C.bg, color: C.text, fontFamily: 'Inter, sans-serif' }}>
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          * { animation: none !important; transition: none !important; }
        }
        :focus-visible { outline: 2px solid ${C.accent}; outline-offset: 2px; border-radius: 4px; }
        .view-more-btn {
          display: block; margin: 24px auto 0; padding: 10px 28px;
          border: 1.5px solid ${C.accent}; border-radius: 8px;
          background: transparent; color: ${C.accent};
          font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500;
          cursor: pointer; transition: all 0.2s ease;
        }
        .view-more-btn:hover { background: ${C.accent}; color: white; }
      `}</style>

      <Navigation isScrolled={isScrolled} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} activeSection={activeSection} scrollToSection={scrollToSection} />

      <main>
        <HeroSection scrollToSection={scrollToSection} />
        <MetricsDashboard />
        <AboutSection />
        <SkillsSection />
        <ExperienceTimeline />
        <ProjectsSection selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />
        <TestingDomains />
        <ServicesSection />
        <EducationSection />
        <ResumeSection />
        <HireMeCTA scrollToSection={scrollToSection} />
        <ContactSection />
      </main>

      <Footer scrollToSection={scrollToSection} />
    </div>
  );
}

// ─── Navigation ──────────────────────────────────────────────────────────────
function Navigation({ isScrolled, isMenuOpen, setIsMenuOpen, activeSection, scrollToSection }: any) {
  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: isScrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
          backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          boxShadow: isScrolled ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
          borderBottom: isScrolled ? `1px solid ${C.border}` : 'none',
        }}
        aria-label="Main navigation"
      >
        <div className="mx-auto px-6 py-4 flex items-center justify-between" style={{ maxWidth: 960 }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white" style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.violet})`, fontFamily: 'Space Grotesk, sans-serif' }}>
              HS
            </div>
            <span className="font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>Himanshu Srivastava</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm transition-colors"
                style={{ color: activeSection === item.toLowerCase() ? C.accent : C.textSec }}
              >
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection('contact')}
              className="px-5 py-2 rounded-lg transition-all"
              style={{ border: `1px solid ${C.accent}`, color: C.accent }}
              aria-label="Hire Himanshu Srivastava"
            >
              Hire Me
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden" style={{ color: C.accent }} aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden pt-20 px-6" style={{ backgroundColor: C.bg }}>
          <div className="flex flex-col gap-6">
            {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())}
                className="text-xl text-left transition-colors"
                style={{ color: C.textSec }}
              >
                {item}
              </button>
            ))}
            <button onClick={() => scrollToSection('contact')}
              className="px-6 py-3 rounded-lg text-center"
              style={{ border: `2px solid ${C.accent}`, color: C.accent }}
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function HeroSection({ scrollToSection }: any) {
  const [terminalText, setTerminalText] = useState(0);
  const terminalLines = [
    '> Loading test environment...',
    '> Scanning 14 active projects',
    '> Test types: manual, automation,',
    '  api, security, performance',
    '✓ All checks passed (0 critical)',
    '✓ Bug reports: filed & resolved',
    '> Status: READY FOR DEPLOYMENT'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTerminalText(prev => (prev + 1) % terminalLines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6" style={{ background: 'linear-gradient(135deg, #F0F4F8 0%, #FFFFFF 60%)' }}>
      <div className="mx-auto w-full grid md:grid-cols-2 gap-12 items-center relative z-10" style={{ maxWidth: 960 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: `${C.green}15`, border: `1px solid ${C.green}` }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
            <span className="text-sm" style={{ fontFamily: 'JetBrains Mono, monospace', color: C.green }}>
              [ Available for Freelance & Contract ]
            </span>
          </motion.div>

          <motion.h1 className="mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.1, color: C.text }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Himanshu<br />Srivastava
          </motion.h1>

          <motion.p className="mb-4" style={{ fontSize: '1.25rem', color: C.textSec }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            QA Engineer · SDET · Automation QA
          </motion.p>

          <motion.p className="mb-8 max-w-lg" style={{ color: C.textMuted, lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            Sole QA engineer across 14+ live projects. Delivering quality across gaming, blockchain, AI, AR/VR, and web — from test planning to release.
          </motion.p>

          <motion.div className="flex flex-wrap gap-4 mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <button onClick={() => scrollToSection('projects')}
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all text-white"
              style={{ backgroundColor: C.accent }}
            >
              View My Work <ChevronRight size={18} />
            </button>
            <button className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all"
              style={{ border: `1px solid ${C.textMuted}`, color: C.textSec }}
            >
              Download Resume <Download size={18} />
            </button>
          </motion.div>

          <motion.div className="flex flex-wrap gap-6 text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>14+</strong> Projects</span>
            <span style={{ color: C.textMuted }}>·</span>
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>2+</strong> Years</span>
            <span style={{ color: C.textMuted }}>·</span>
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>16</strong> Tools</span>
          </motion.div>
        </motion.div>

        {/* Terminal widget — keep dark for contrast */}
        <motion.div
          className="rounded-lg p-6"
          style={{ backgroundColor: '#0F1318', border: `1px solid ${C.accent}`, fontFamily: 'JetBrains Mono, monospace', fontSize: '0.875rem' }}
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
          aria-label="Terminal animation showing QA status"
        >
          <div style={{ color: '#00E676' }}>
            <div className="mb-2">himanshu@qa-ops:~$ run test-suite</div>
            {terminalLines.slice(0, terminalText + 1).map((line, i) => (
              <div key={i} className="mb-1">{line}</div>
            ))}
            <div className="inline-block w-2 h-4 animate-pulse ml-1" style={{ backgroundColor: '#00E676' }} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Metrics Dashboard ────────────────────────────────────────────────────────
function MetricsDashboard() {
  const metrics = [
    { label: 'Projects Tested', value: 14, icon: Grid, color: C.accent },
    { label: 'Defects Reported', value: 2000, icon: Bug, color: C.red },
    { label: 'Testing Types Mastered', value: 15, icon: CheckSquare, color: C.violet },
    { label: 'Tools & Platforms', value: 16, icon: Wrench, color: C.accent },
    { label: 'Domains Covered', value: 7, icon: Layers, color: C.amber },
    { label: 'Test Cases Executed', value: 500, icon: Terminal, color: C.green },
  ];

  return (
    <section className="relative py-20 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            QA At A Glance
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            A snapshot of quality delivered across platforms and domains
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} delay={index * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCard({ metric, delay }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = metric.value;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) { setCount(end); clearInterval(timer); }
        else { setCount(Math.floor(start)); }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, metric.value]);

  const Icon = metric.icon;

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-xl transition-all"
      style={{ backgroundColor: C.bg, borderLeft: `4px solid ${metric.color}`, border: `1px solid ${C.border}`, borderLeftColor: metric.color, borderLeftWidth: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 style={{ fontFamily: 'JetBrains Mono, monospace', color: metric.color, fontSize: '2rem', fontWeight: 700 }}>
          {count}+
        </h3>
        <Icon size={32} style={{ color: metric.color, opacity: 0.5 }} />
      </div>
      <p style={{ color: C.textSec }}>{metric.label}</p>
    </motion.div>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  const philosophies = [
    { icon: '🧪', text: 'Test everything. Assume nothing.' },
    { icon: '🐛', text: 'Every bug found is a user protected.' },
    { icon: '🚀', text: 'Quality is not a phase. It\'s a discipline.' },
  ];

  return (
    <section id="about" className="relative py-20 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeInSection>
            <div className="relative">
              <div className="w-56 h-56 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: `linear-gradient(135deg, ${C.accent}20, ${C.violet}20)`, border: `4px solid ${C.accent}30` }}>
                <div className="w-48 h-48 rounded-full flex items-center justify-center text-6xl" style={{ backgroundColor: C.surface }}>
                  👨‍💻
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full w-fit mx-auto"
                style={{ backgroundColor: `${C.green}15`, border: `1px solid ${C.green}` }}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
                <span className="text-sm" style={{ fontFamily: 'JetBrains Mono, monospace', color: C.green }}>
                  Open to QA Opportunities
                </span>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <h2 className="mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', fontWeight: 800, color: C.text }}>
              The Engineer Behind the Quality
            </h2>
            <div className="space-y-4" style={{ color: C.textSec, lineHeight: 1.7 }}>
              <p>
                Computer Science graduate and QA Engineer at Abhiwan Technologies, Delhi. Sole QA across 14+ live products — Unity games, blockchain dApps, AR/VR, AI platforms, and web/mobile apps.
              </p>
              {expanded && (
                <p>
                  Trained at QSPIDERS (Noida), independently owning end-to-end QA since October 2023. Published researcher (JETIR 2025) in ML-based cancer detection.
                </p>
              )}
              <p style={{ color: C.accent, fontWeight: 500 }}>
                Available for freelance, contract, part-time, and consulting QA engagements.
              </p>
            </div>
            <button className="view-more-btn mt-4" onClick={() => setExpanded(!expanded)}>
              {expanded ? 'View Less ↑' : 'View More ↓'}
            </button>
          </FadeInSection>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {philosophies.map((phil, i) => (
            <FadeInSection key={i}>
              <div className="p-6 rounded-xl" style={{ backgroundColor: C.surface, borderLeft: `4px solid ${C.accent}`, border: `1px solid ${C.border}`, borderLeftColor: C.accent, borderLeftWidth: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div className="text-4xl mb-3">{phil.icon}</div>
                <p className="italic" style={{ color: C.textSec }}>{phil.text}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function SkillsSection() {
  const skillCategories = [
    { title: 'Testing Types', color: C.accent, skills: ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke & Sanity', 'API Testing', 'Security Testing', 'Performance Testing', 'Load & Stress Testing', 'Usability Testing', 'Compatibility Testing', 'Region-Specific Testing', 'UAT', 'System Testing', 'E2E Testing'] },
    { title: 'Automation & Frameworks', color: C.violet, skills: ['Selenium WebDriver', 'Appium', 'Playwright'] },
    { title: 'API & Network Testing', color: C.accent, skills: ['Postman', 'Fiddler'] },
    { title: 'Performance & Security', color: C.amber, skills: ['Apache JMeter', 'k6', 'OWASP ZAP', 'Google Lighthouse', 'DDoS Simulation', 'Vulnerability Assessment'] },
    { title: 'Bug & Project Tracking', color: C.violet, skills: ['JIRA', 'Bugzilla'] },
    { title: 'Mobile Dev & Debug', color: C.green, skills: ['Android Studio', 'Android Profiler', 'ADB'] },
    { title: 'Programming Languages', color: C.accent, skills: ['Java (Basic)', 'Python (Basic)'] },
    { title: 'Database', color: C.violet, skills: ['MySQL'] },
    { title: 'Dev Tools & IDEs', color: C.textSec, skills: ['Git', 'Eclipse', 'VS Code'] },
    { title: 'Platforms Tested', color: C.accent, skills: ['Web', 'Android', 'iOS', 'Unity', 'Unreal Engine', 'Blockchain', 'AR/VR', 'Electron', 'Admin Panels'] },
    { title: 'Operating Systems', color: C.green, skills: ['Windows', 'Linux'] },
    { title: 'Methodologies', color: C.violet, skills: ['Agile', 'Test Case Design', 'Defect Life Cycle', 'Sprint-Based Testing', 'Test Plan', 'Test Strategy', 'CI/CD Awareness'] },
  ];

  return (
    <section id="skills" className="relative py-20 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Skills & Arsenal
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            Tools, technologies, and testing disciplines I work with
          </p>
        </FadeInSection>

        <div className="space-y-8">
          {skillCategories.map((category, i) => (
            <FadeInSection key={i}>
              <div>
                <h3 className="mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, color: category.color }}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, j) => (
                    <span key={j} className="px-4 py-2 rounded-full text-sm transition-all hover:scale-105 cursor-default"
                      style={{ backgroundColor: `${category.color}12`, color: category.color, border: `1px solid ${category.color}40` }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience Timeline ──────────────────────────────────────────────────────
function ExperienceTimeline() {
  const [expanded, setExpanded] = useState(false);

  const experiences = [
    {
      role: 'Quality Assurance Engineer',
      company: 'Abhiwan Technologies Pvt. Ltd.',
      duration: 'Oct 2023 – Present',
      badge: 'Current Role',
      badgeColor: C.accent,
      isCurrent: true,
      bullets: [
        'Sole QA across 14+ live products — gaming, blockchain, AI, AR/VR, web',
        'Security testing with OWASP ZAP + DDoS simulation; performance with JMeter & k6',
        'Validated NFT minting, crypto wallet integrations, and smart contract events',
        'Delivered 200+ reproducible bug reports with UX/performance improvements',
        'Suggested improvements incorporated into production builds',
        'End-to-end QA lifecycle from test planning to release sign-off',
      ],
      defaultBullets: 2,
    },
    {
      role: 'Software Testing Training',
      company: 'QSPIDERS, Noida',
      duration: 'Jan 2025 – Jun 2025',
      badge: 'Certified Training',
      badgeColor: C.green,
      isCurrent: false,
      bullets: [
        'Manual Testing, Selenium, Postman, JIRA, Agile methodology',
        'Real-world test execution and defect reporting',
      ],
      defaultBullets: 2,
    },
    {
      role: 'B.Tech — Computer Science & Engineering',
      company: 'Goel Institute of Technology and Management, Lucknow',
      duration: '2025',
      badge: 'Education',
      badgeColor: C.amber,
      isCurrent: false,
      bullets: [
        'CGPA: 7.45',
        'Published research paper in JETIR (May 2025) on ML-enabled cancer detection',
      ],
      defaultBullets: 2,
    },
  ];

  const visibleExperiences = expanded ? experiences : experiences.slice(0, 2);

  return (
    <section id="experience" className="relative py-20 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Career Timeline
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            From training ground to owning quality at scale
          </p>
        </FadeInSection>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5" style={{ backgroundColor: C.border }} />

          <div className="space-y-8 pl-14">
            {visibleExperiences.map((exp, i) => (
              <FadeInSection key={i}>
                <article className="relative">
                  {/* Dot */}
                  <div
                    className="absolute -left-14 top-5 w-4 h-4 rounded-full"
                    style={{
                      backgroundColor: exp.isCurrent ? exp.badgeColor : C.bg,
                      border: `2px solid ${exp.badgeColor}`,
                      boxShadow: exp.isCurrent ? `0 0 0 4px ${exp.badgeColor}25` : 'none',
                      animation: exp.isCurrent ? 'pulse 2s infinite' : 'none',
                      left: '-2.85rem',
                    }}
                  />

                  <div className="p-6 rounded-xl" style={{
                    backgroundColor: C.bg,
                    border: `1px solid ${exp.isCurrent ? exp.badgeColor : C.border}`,
                    boxShadow: exp.isCurrent ? `0 0 0 1px ${exp.badgeColor}20, 0 4px 16px rgba(0,0,0,0.08)` : '0 2px 8px rgba(0,0,0,0.06)',
                  }}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-xs mb-2"
                          style={{ backgroundColor: `${exp.badgeColor}15`, color: exp.badgeColor, border: `1px solid ${exp.badgeColor}` }}>
                          {exp.badge}
                        </span>
                        <h3 className="font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>
                          {exp.role}
                        </h3>
                        <div className="mt-1" style={{ color: exp.badgeColor, fontWeight: 500 }}>{exp.company}</div>
                      </div>
                      <div className="text-sm" style={{ fontFamily: 'JetBrains Mono, monospace', color: C.textMuted }}>
                        {exp.duration}
                      </div>
                    </div>

                    <ul className="space-y-2 text-sm mt-3" style={{ color: C.textSec }}>
                      {exp.bullets.map((bullet, j) => (
                        <li key={j} className="flex gap-2">
                          <span style={{ color: exp.badgeColor }}>•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </FadeInSection>
            ))}
          </div>
        </div>

        {experiences.length > 2 && (
          <button className="view-more-btn" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'View Less ↑' : 'View More ↓'}
          </button>
        )}
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
type Project = {
  name: string; domain: string; platform: string; domainColor: string;
  description: string; impact: string; testingTypes: string[]; tools: string[]; contributions: string[]; category: string;
};

function ProjectsSection({ selectedFilter, setSelectedFilter }: any) {
  const [showAll, setShowAll] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const filters = ['All', 'Gaming', 'Blockchain/NFT', 'AI/ML', 'AR/VR', 'Web', 'EdTech', 'Desktop'];

  const projects: Project[] = [
    { name: 'FairPriceRoof', domain: 'AI / LLM', platform: 'Web', domainColor: C.violet, description: 'AI-powered roofing estimation platform using LLM + RAG.', impact: 'Ensured AI output consistency prior to launch', testingTypes: ['Functional', 'API', 'Regression', 'UAT', 'E2E'], tools: ['Postman', 'Fiddler', 'JIRA', 'Lighthouse', 'OWASP ZAP'], contributions: ['Validated LLM prompt accuracy and RAG retrieval quality', 'Tested dynamic pricing logic', 'Verified contractor-consumer matching flows'], category: 'AI/ML' },
    { name: 'AIIMS Game & Admin Panel', domain: 'Healthcare / Gaming', platform: 'Unreal Engine', domainColor: C.green, description: 'Cognitive focus game for ADHD children developed with AIIMS.', impact: 'Zero critical defects at launch for medically sensitive product', testingTypes: ['Functional', 'Regression', 'Usability', 'System', 'Admin Panel'], tools: ['JIRA', 'Bugzilla', 'Android Studio', 'ADB'], contributions: ['Tested gameplay mechanics and session management', 'Validated clinical progress tracking', 'Ensured age-appropriate UX for child users'], category: 'Gaming' },
    { name: 'Echelon Tactics & Admin Panel', domain: 'AR / Multiplayer Gaming', platform: 'Unity (Android)', domainColor: C.accent, description: 'Multiplayer AR mobile game with real-time combat.', impact: 'Identified 15+ critical multiplayer sync issues before release', testingTypes: ['Functional', 'Compatibility', 'Multiplayer Sync', 'API', 'Regression'], tools: ['Android Studio', 'ADB', 'Android Profiler', 'JIRA', 'Postman'], contributions: ['Tested AR marker detection accuracy', 'Validated real-time multiplayer sync', 'Tested admin panel for player management'], category: 'AR/VR' },
    { name: 'Drip Flip & Admin Panel', domain: 'Blockchain / Crypto', platform: 'Web', domainColor: C.amber, description: 'Blockchain reward-based web game with smart contract integration.', impact: 'Prevented multiple token distribution vulnerabilities', testingTypes: ['Functional', 'API', 'Security', 'Blockchain Flow', 'Regression'], tools: ['Postman', 'Fiddler', 'OWASP ZAP', 'JIRA'], contributions: ['Validated token reward distribution accuracy', 'Tested wallet integration flows', 'Security-tested transaction endpoints'], category: 'Blockchain/NFT' },
    { name: 'Diamond Hooves', domain: 'NFT / Gaming', platform: 'Web', domainColor: C.violet, description: 'NFT-based horse racing reward gaming platform.', impact: 'Ensured NFT integrity and reward system accuracy', testingTypes: ['Functional', 'API', 'Regression', 'NFT Flow', 'Compatibility'], tools: ['Postman', 'Fiddler', 'JIRA', 'Bugzilla'], contributions: ['Verified NFT ownership and rarity logic', 'Tested reward redemption flows', 'Validated wallet connectivity across browsers'], category: 'Blockchain/NFT' },
    { name: 'Ultimate Domination', domain: 'NFT / Web Gaming', platform: 'Unity (Web)', domainColor: C.accent, description: 'Unity-based NFT web strategy game with marketplace integration.', impact: 'Identified rendering inconsistencies affecting 30% of users', testingTypes: ['Functional', 'Regression', 'Compatibility', 'NFT Flow', 'Cross-Browser'], tools: ['JIRA', 'Postman', 'Fiddler', 'Lighthouse'], contributions: ['Tested gameplay loop and progression', 'Validated NFT asset rendering', 'Cross-browser compatibility testing'], category: 'Gaming' },
    { name: 'Walkers CNFT', domain: 'Blockchain / Fitness', platform: 'Mobile + Web', domainColor: C.green, description: 'Cardano blockchain NFT walking reward app.', impact: 'Ensured step-to-reward pipeline reliability for real-money CNFTs', testingTypes: ['Functional', 'API', 'Performance', 'Mobile', 'Blockchain Flow'], tools: ['Android Studio', 'ADB', 'Android Profiler', 'Postman', 'JIRA'], contributions: ['Validated step-tracking accuracy vs device sensors', 'Tested CNFT reward issuance', 'Performance profiled on low-end Android devices'], category: 'Blockchain/NFT' },
    { name: 'Enric Generals & Admin Panel', domain: 'Gaming / Quiz', platform: 'Unity (Web + Mobile)', domainColor: C.amber, description: 'Unity-based competitive quiz platform with leaderboard.', impact: 'Zero scoring logic bugs reported post-launch', testingTypes: ['Functional', 'Regression', 'Multiplayer', 'Admin Panel', 'Performance'], tools: ['JIRA', 'Postman', 'Android Studio'], contributions: ['Tested quiz logic and answer validation', 'Verified leaderboard ranking accuracy', 'Validated multiplayer session handling'], category: 'Gaming' },
    { name: 'Kako Kids Game', domain: 'EdTech / Localization', platform: 'Unity', domainColor: C.violet, description: 'Kurdish-language learning game for children.', impact: 'Ensured culturally accurate and child-safe content delivery', testingTypes: ['Functional', 'Usability', 'Localization', 'Audio', 'Regression'], tools: ['JIRA', 'Android Studio', 'ADB'], contributions: ['Verified Kurdish language content accuracy', 'Tested audio-visual synchronization', 'Performed age-appropriate UX testing'], category: 'EdTech' },
    { name: 'VR Homes & Admin Panel', domain: 'AR/VR / Real Estate', platform: 'Web + VR', domainColor: C.accent, description: 'VR-based interactive home walkthrough for real estate.', impact: 'Delivered smooth VR experience across headset and desktop', testingTypes: ['Functional', 'Compatibility', 'VR', 'Usability', 'Admin Panel'], tools: ['JIRA', 'Postman', 'Lighthouse'], contributions: ['Validated 3D environment navigation', 'Verified VR headset compatibility', 'Tested admin panel for listing management'], category: 'AR/VR' },
    { name: 'Thumps Up Biryani Hunt', domain: 'Web / Promotional', platform: 'Web', domainColor: C.amber, description: 'Coca-Cola India branded promotional web game.', impact: 'Zero post-launch promotional errors for a national brand campaign', testingTypes: ['Functional', 'Region-Specific', 'Compatibility', 'Promo Code', 'Cross-Browser'], tools: ['JIRA', 'Lighthouse', 'Fiddler'], contributions: ['Validated promotional code eligibility logic', 'Tested region-specific rules for contest compliance', 'Cross-browser rendering tests'], category: 'Web' },
    { name: 'Chetnamanch & Admin Panel', domain: 'Web / Local News', platform: 'Web', domainColor: C.green, description: 'Hyperlocal digital news platform with CMS backend.', impact: 'Improved content publishing reliability — 10+ workflow bugs found', testingTypes: ['Functional', 'Regression', 'Usability', 'Admin Panel', 'Mobile Responsiveness'], tools: ['JIRA', 'Lighthouse', 'Fiddler'], contributions: ['Tested article publishing and CMS workflows', 'Validated user roles and permissions', 'Mobile responsiveness across devices'], category: 'Web' },
    { name: 'Shishka Sanchay', domain: 'EdTech / Desktop', platform: 'Electron', domainColor: C.violet, description: 'Electron-based school management and billing software.', impact: 'Ensured financial accuracy across all billing workflows', testingTypes: ['Functional', 'System', 'Regression', 'Performance', 'Desktop'], tools: ['JIRA', 'Bugzilla'], contributions: ['Tested billing workflow end-to-end', 'Validated student record CRUD operations', 'Report generation accuracy testing'], category: 'Desktop' },
    { name: 'Abhiwan Portfolio Website', domain: 'Web / Corporate', platform: 'Web', domainColor: C.accent, description: 'Corporate portfolio site for Abhiwan Technologies.', impact: 'Improved Lighthouse performance score by 22 points', testingTypes: ['Functional', 'Usability', 'Performance', 'Cross-Browser', 'SEO Audit'], tools: ['Lighthouse', 'JIRA', 'Fiddler'], contributions: ['Full QA validation pass', 'Performance audit with Lighthouse', 'Delivered UX improvement recommendations adopted by dev team'], category: 'Web' },
  ];

  const filteredProjects = selectedFilter === 'All' ? projects : projects.filter(p => p.category === selectedFilter);
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="relative py-20 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Projects Tested
          </h2>
          <p className="text-center mb-10 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            14+ real-world products tested across 7 domains
          </p>
        </FadeInSection>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map(filter => (
            <button key={filter} onClick={() => { setSelectedFilter(filter); setShowAll(false); }}
              className="px-5 py-2 rounded-full transition-all text-sm"
              style={selectedFilter === filter
                ? { backgroundColor: C.accent, color: '#fff' }
                : { backgroundColor: C.bg, color: C.textSec, border: `1px solid ${C.border}` }
              }
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, i) => (
            <FadeInSection key={project.name}>
              <article
                className="rounded-xl overflow-hidden transition-all"
                style={{
                  backgroundColor: C.bg,
                  border: `1px solid ${C.border}`,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  borderTopColor: project.domainColor,
                  borderTopWidth: 3,
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.12)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <h3 className="font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>{project.name}</h3>
                    <span className="px-2 py-0.5 rounded text-xs shrink-0" style={{ backgroundColor: `${project.domainColor}15`, color: project.domainColor }}>
                      {project.domain.split(' / ')[0]}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs mb-3 inline-block" style={{ backgroundColor: C.surface, color: C.textSec }}>
                    {project.platform}
                  </span>
                  <p className="text-sm mb-4" style={{ color: C.textSec }}>
                    {project.impact}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tools.slice(0, 3).map((tool, j) => (
                      <span key={j} className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: C.surface, color: C.textSec, border: `1px solid ${C.border}` }}>
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setExpandedCard(expandedCard === project.name ? null : project.name)}
                    className="flex items-center gap-1 text-sm font-medium transition-all"
                    style={{ color: C.accent }}
                    aria-expanded={expandedCard === project.name}
                  >
                    {expandedCard === project.name ? <><ChevronUp size={16} /> View Less</> : <><ChevronRight size={16} /> View Details</>}
                  </button>
                </div>

                {expandedCard === project.name && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 pb-6 border-t"
                    style={{ borderTopColor: C.border }}
                  >
                    <div className="pt-4 space-y-3">
                      <div>
                        <p className="text-xs font-medium mb-1" style={{ color: C.textMuted }}>Testing Types</p>
                        <div className="flex flex-wrap gap-1">
                          {project.testingTypes.map((t, j) => (
                            <span key={j} className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: `${C.accent}10`, color: C.accent, border: `1px solid ${C.accent}30` }}>{t}</span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-medium mb-1" style={{ color: C.textMuted }}>Key Contributions</p>
                        <ul className="space-y-1">
                          {project.contributions.map((c, j) => (
                            <li key={j} className="text-xs flex gap-2" style={{ color: C.textSec }}>
                              <span style={{ color: C.green }}>•</span><span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </article>
            </FadeInSection>
          ))}
        </div>

        {filteredProjects.length > 6 && (
          <button className="view-more-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'View Less ↑' : `View More ↓ (${filteredProjects.length - 6} more)`}
          </button>
        )}
      </div>
    </section>
  );
}

// ─── Testing Domains ──────────────────────────────────────────────────────────
function TestingDomains() {
  const domains = [
    { icon: Gamepad2, title: 'Game Testing', description: 'Unity & Unreal Engine games, gameplay logic, physics, multiplayer sync, NFT mechanics', color: C.accent },
    { icon: Link2, title: 'Blockchain & Web3', description: 'NFT minting, crypto wallet flows, smart contract events, CNFT rewards, DeFi mechanics', color: C.amber },
    { icon: Brain, title: 'AI & LLM Testing', description: 'Prompt accuracy, RAG pipeline validation, LLM response quality, AI pricing logic', color: C.violet },
    { icon: Eye, title: 'AR/VR Testing', description: 'AR marker detection, VR environment navigation, headset compatibility, 3D rendering', color: C.accent },
    { icon: Globe, title: 'Web & Mobile', description: 'Functional, regression, cross-browser, responsive testing across web and Android/iOS', color: C.green },
    { icon: Lock, title: 'Security Testing', description: 'OWASP ZAP scanning, DDoS simulation, vulnerability assessment, auth flow testing', color: C.red },
    { icon: Activity, title: 'Performance Testing', description: 'Load/stress testing with JMeter and k6, Lighthouse audits, Android profiling', color: C.amber },
    { icon: GraduationCap, title: 'EdTech & Accessibility', description: 'Child-safe UX, localization, age-appropriate content validation, learning flow testing', color: C.violet },
  ];

  return (
    <section className="relative py-20 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Testing Domains
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            Platforms and ecosystems I've battle-tested
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, i) => (
            <FadeInSection key={i}>
              <div className="p-6 rounded-xl transition-all" style={{ backgroundColor: C.surface, borderTop: `3px solid ${domain.color}`, border: `1px solid ${C.border}`, borderTopColor: domain.color, borderTopWidth: 3, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; }}>
                <domain.icon size={36} className="mb-4" style={{ color: domain.color }} aria-hidden="true" />
                <h3 className="mb-2 font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: domain.color }}>{domain.title}</h3>
                <p className="text-sm" style={{ color: C.textSec, lineHeight: 1.6 }}>{domain.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────
function ServicesSection() {
  const [showAll, setShowAll] = useState(false);

  const services = [
    { icon: '🧪', title: 'Freelance QA', description: 'One-off testing projects, feature testing, pre-launch QA', pricing: 'Project-based pricing', bestFor: 'Startups, indie developers, small teams' },
    { icon: '📋', title: 'Contract QA', description: 'Ongoing QA support for fixed duration (1–6 months)', pricing: 'Dedicated availability, integrated into your team', bestFor: 'Product companies, funded startups' },
    { icon: '⏱️', title: 'Part-Time QA', description: 'Regular part-time QA coverage (hourly or daily)', pricing: 'Flexible scheduling', bestFor: 'Early-stage products, side projects' },
    { icon: '🎯', title: 'Project-Based QA', description: 'Complete QA for a defined project or release', pricing: 'Full test plan → execution → sign-off', bestFor: 'Game releases, dApp launches, product v1s' },
    { icon: '💡', title: 'QA Consulting', description: 'QA strategy, process setup, tool selection', pricing: 'Test plan design, team guidance', bestFor: 'Companies building their QA function' },
  ];

  const specializations = ['Gaming', 'Blockchain', 'AI/LLM', 'AR/VR', 'Web', 'Mobile', 'Security', 'Performance'];
  const visibleServices = showAll ? services : services.slice(0, 3);

  return (
    <section id="services" className="relative py-20 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
            <span className="font-bold" style={{ color: C.green }}>AVAILABLE FOR HIRE</span>
          </div>
          <h2 className="text-center mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            QA Services
          </h2>
          <p className="text-center mb-12 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            Available for freelance, contract, and consulting engagements
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {visibleServices.map((service, i) => (
            <FadeInSection key={i}>
              <div className="p-6 rounded-xl transition-all" style={{ backgroundColor: C.bg, borderLeft: `4px solid ${C.accent}`, border: `1px solid ${C.border}`, borderLeftColor: C.accent, borderLeftWidth: 4, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div className="text-4xl mb-3" aria-hidden="true">{service.icon}</div>
                <h3 className="mb-2 font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>{service.title}</h3>
                <p className="mb-3 text-sm" style={{ color: C.textSec }}>{service.description}</p>
                <p className="text-sm mb-1" style={{ color: C.accent }}>{service.pricing}</p>
                <p className="text-xs mb-4" style={{ color: C.textMuted }}>Best for: {service.bestFor}</p>
                <a href="#contact" className="flex items-center gap-2 text-sm font-medium" style={{ color: C.accent }}>
                  Get in Touch <ChevronRight size={16} />
                </a>
              </div>
            </FadeInSection>
          ))}
        </div>

        <button className="view-more-btn" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'View Less ↑' : 'View More ↓'}
        </button>

        <FadeInSection>
          <p className="text-center mt-10 mb-4" style={{ color: C.textSec }}>I specialize in:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {specializations.map((spec, i) => (
              <span key={i} className="px-4 py-2 rounded-full text-sm" style={{ backgroundColor: `${C.accent}10`, border: `1px solid ${C.accent}40`, color: C.accent }}>
                {spec}
              </span>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────
function EducationSection() {
  return (
    <section className="relative py-20 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-12" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Education & Certifications
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-2 gap-8">
          <FadeInSection>
            <div className="p-8 rounded-xl" style={{ backgroundColor: C.bg, border: `1px solid ${C.accent}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="text-sm mb-2 font-semibold" style={{ color: C.accent }}>EDUCATION</div>
              <h3 className="mb-2 font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>B.Tech — Computer Science & Engineering</h3>
              <div className="mb-4" style={{ color: C.textSec }}>Goel Institute of Technology and Management, Lucknow</div>
              <div className="flex gap-4 mb-6" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.875rem' }}>
                <span style={{ color: C.green }}>Year: 2025</span>
                <span style={{ color: C.amber }}>CGPA: 7.45</span>
              </div>
              <div className="p-4 rounded-lg" style={{ backgroundColor: `${C.violet}10`, border: `1px solid ${C.violet}` }}>
                <p className="text-sm" style={{ color: C.textSec }}>
                  <strong style={{ color: C.violet }}>Research:</strong> JETIR2505617 — ML-Enabled Cancer Detection (May 2025)
                </p>
              </div>
            </div>
          </FadeInSection>
          <FadeInSection>
            <div className="p-8 rounded-xl" style={{ backgroundColor: C.bg, border: `1px solid ${C.green}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="text-sm mb-2 font-semibold" style={{ color: C.green }}>TRAINING & CERTIFICATION</div>
              <h3 className="mb-2 font-bold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>Software Testing Training</h3>
              <div className="mb-4" style={{ color: C.textSec }}>QSPIDERS, Noida</div>
              <div className="mb-6" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.875rem', color: C.green }}>
                Jan 2025 – Jun 2025
              </div>
              <div className="flex flex-wrap gap-2">
                {['Manual Testing', 'Test Case Design', 'Bug Reporting', 'Selenium WebDriver', 'Postman', 'JIRA', 'Agile'].map((skill, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs" style={{ backgroundColor: `${C.green}10`, border: `1px solid ${C.green}`, color: C.green }}>{skill}</span>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

// ─── Resume ───────────────────────────────────────────────────────────────────
function ResumeSection() {
  return (
    <section className="relative py-20 px-6" style={{ backgroundColor: C.surface }}>
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <FadeInSection>
          <h2 className="mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Want the full picture?
          </h2>
          <p className="mb-10" style={{ color: C.textSec }}>
            Download my resume to see complete experience, projects, and skills in one place.
          </p>
          <button className="px-8 py-4 rounded-lg font-bold text-white flex items-center gap-3 mx-auto mb-6 transition-all"
            style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.violet})` }}
            aria-label="Download Himanshu Srivastava resume PDF"
          >
            Download Resume (PDF) <Download size={20} />
          </button>
          <a href="https://linkedin.com/in/himanshu1125" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 justify-center transition-colors"
            style={{ color: C.textSec }}
          >
            Or view my LinkedIn profile <ExternalLink size={16} />
          </a>
        </FadeInSection>
      </div>
    </section>
  );
}

// ─── Hire Me CTA ──────────────────────────────────────────────────────────────
function HireMeCTA({ scrollToSection }: any) {
  return (
    <section className="relative py-20 px-6 overflow-hidden" style={{ background: `linear-gradient(135deg, ${C.accent}08, ${C.violet}08, ${C.bg})` }}>
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <FadeInSection>
          <h2 className="mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, color: C.text }}>
            Let's Build Something<br />Defect-Free.
          </h2>
          <p className="mb-10 max-w-2xl mx-auto" style={{ color: C.textSec, lineHeight: 1.7 }}>
            I'm available for freelance QA, contract testing, part-time roles, and consulting engagements. Let's talk about how I can bring quality to your next product.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <button onClick={() => scrollToSection('contact')}
              className="px-8 py-4 rounded-lg font-bold text-white flex items-center gap-2 transition-all"
              style={{ backgroundColor: C.accent }}
            >
              Hire Me Now <ChevronRight size={20} />
            </button>
            <button onClick={() => scrollToSection('contact')}
              className="px-8 py-4 rounded-lg font-bold transition-all"
              style={{ border: `2px solid ${C.textMuted}`, color: C.textSec }}
            >
              Let's Talk
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-4 text-sm" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
            {['Freelance', 'Contract', 'Part-Time', 'Project-Based', 'Consulting'].map((type, i) => (
              <span key={i} className="flex items-center gap-2">
                <span style={{ color: C.green }}>✓</span>
                <span style={{ color: C.textSec }}>{type}</span>
              </span>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Freelance QA', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: 8,
    backgroundColor: C.surface, border: `1px solid ${C.border}`,
    color: C.text, outline: 'none',
    fontFamily: 'Inter, sans-serif',
  };

  return (
    <section id="contact" className="relative py-20 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2 className="text-center mb-12" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}>
            Get In Touch
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12">
          <FadeInSection>
            <div className="space-y-6">
              {[
                { icon: Phone, label: 'Phone', href: 'tel:+917267037336', text: '+91-7267037336' },
                { icon: Mail, label: 'Email', href: 'mailto:himanshusrivastava2511@gmail.com', text: 'himanshusrivastava2511@gmail.com' },
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/himanshu1125', text: 'linkedin.com/in/himanshu1125' },
                { icon: MapPin, label: 'Location', href: null, text: 'Delhi, India (Open to remote worldwide)' },
              ].map(({ icon: Icon, label, href, text }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: `${C.accent}10`, border: `1px solid ${C.accent}` }}>
                    <Icon size={20} style={{ color: C.accent }} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm" style={{ color: C.textSec }}>{label}</div>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="transition-colors" style={{ color: C.text }}>{text}</a>
                    ) : (
                      <div style={{ color: C.text }}>{text}</div>
                    )}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg" style={{ backgroundColor: `${C.green}10`, border: `1px solid ${C.green}` }}>
                <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
                <span style={{ fontFamily: 'JetBrains Mono, monospace', color: C.green }}>Available for opportunities</span>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm mb-2" style={{ color: C.textSec }}>Name</label>
                <input id="contact-name" type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={inputStyle} required aria-required="true" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm mb-2" style={{ color: C.textSec }}>Email</label>
                <input id="contact-email" type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={inputStyle} required aria-required="true" />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm mb-2" style={{ color: C.textSec }}>Subject</label>
                <select id="contact-subject" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })} style={inputStyle}>
                  <option>Freelance QA</option>
                  <option>Contract Role</option>
                  <option>Full-Time Role</option>
                  <option>Consulting</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm mb-2" style={{ color: C.textSec }}>Message</label>
                <textarea id="contact-message" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} rows={5} style={{ ...inputStyle, resize: 'none' }} required aria-required="true" />
              </div>
              <button type="submit" className="w-full px-6 py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all"
                style={{ backgroundColor: C.accent }}>
                {submitted ? '✓ Message Sent!' : <>Send Message <ChevronRight size={18} /></>}
              </button>
            </form>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer({ scrollToSection }: any) {
  return (
    <footer className="relative py-10 px-6" style={{ borderTop: `1px solid ${C.border}`, backgroundColor: C.surface }}>
      <div className="mx-auto relative z-10" style={{ maxWidth: 960 }}>
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="font-bold mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif', color: C.text }}>Himanshu Srivastava</div>
            <div className="text-sm" style={{ color: C.textSec }}>QA Engineer & SDET</div>
          </div>
          <div className="flex flex-wrap gap-6 text-sm">
            {['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map(item => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="transition-colors" style={{ color: C.textSec }}>
                {item}
              </button>
            ))}
          </div>
          <div className="flex gap-4 md:justify-end">
            <a href="https://linkedin.com/in/himanshu1125" target="_blank" rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{ backgroundColor: C.bg, border: `1px solid ${C.border}`, color: C.textSec }}
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} />
            </a>
            <a href="mailto:himanshusrivastava2511@gmail.com"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all"
              style={{ backgroundColor: C.bg, border: `1px solid ${C.border}`, color: C.textSec }}
              aria-label="Send email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
        <div className="text-center text-sm pt-6" style={{ borderTop: `1px solid ${C.border}`, color: C.textMuted }}>
          © 2025 Himanshu Srivastava · Built for quality, designed with purpose
        </div>
      </div>
    </footer>
  );
}

// ─── Utility ──────────────────────────────────────────────────────────────────
function FadeInSection({ children }: { children: React.ReactNode }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, ease: 'easeOut' }}>
      {children}
    </motion.div>
  );
}
