'use client';
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Download } from 'lucide-react';
import { C, F } from '../theme';

const terminalLines = [
  '> Loading test environment...',
  '> Scanning 14 active projects',
  '> Test types: manual, automation,',
  '  api, security, performance',
  '✓ All checks passed (0 critical)',
  '✓ Bug reports: filed & resolved',
  '> Status: READY FOR DEPLOYMENT',
];

export function HeroSection({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  const [terminalText, setTerminalText] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTerminalText(prev => (prev + 1) % terminalLines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center pt-20 px-6"
      style={{ background: 'linear-gradient(135deg, #F0F4F8 0%, #FFFFFF 60%)' }}
    >
      <div className="mx-auto w-full grid md:grid-cols-2 gap-10 items-center relative z-10" style={{ maxWidth: 960 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
            style={{ backgroundColor: `${C.green}15`, border: `1px solid ${C.green}` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
            <span className="text-sm" style={{ fontFamily: F.mono, color: C.green }}>
              [ Open to QA Opportunities ]
            </span>
          </motion.div>

          <motion.h1
            className="mb-4"
            style={{
              fontFamily: F.display,
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              color: C.text,
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Himanshu<br />Srivastava
          </motion.h1>

          <motion.p
            className="mb-4"
            style={{ fontSize: '1.25rem', color: C.textSec }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            QA Engineer · SDET · Automation QA
          </motion.p>

          <motion.p
            className="mb-8 max-w-lg"
            style={{ color: C.textMuted, lineHeight: 1.7 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Sole QA engineer across 14+ live products — web apps, enterprise platforms, blockchain, AI, AR/VR, and games. End-to-end quality from test planning to release sign-off.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all text-white"
              style={{ backgroundColor: C.accent }}
            >
              View My Work <ChevronRight size={18} />
            </button>
            <a
              href="/Himanshu_Srivastava_QA_Resume.pdf"
              download
              className="px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-all"
              style={{ border: `1px solid ${C.textMuted}`, color: C.textSec }}
            >
              Download Resume <Download size={18} />
            </a>
          </motion.div>

          <motion.div
            className="flex flex-wrap gap-6 text-sm"
            style={{ fontFamily: F.mono }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>14+</strong> Projects</span>
            <span style={{ color: C.textMuted }}>·</span>
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>1+</strong> Years</span>
            <span style={{ color: C.textMuted }}>·</span>
            <span style={{ color: C.textSec }}><strong style={{ color: C.accent }}>16</strong> Tools</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="rounded-lg p-6"
          style={{
            backgroundColor: '#0F1318',
            border: `1px solid ${C.accent}`,
            fontFamily: F.mono,
            fontSize: '0.875rem',
          }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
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
