'use client';
import { useState } from 'react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

const philosophies = [
  { icon: '🧪', text: 'Test everything. Assume nothing.' },
  { icon: '🐛', text: 'Every bug found is a user protected.' },
  { icon: '🚀', text: "Quality is not a phase. It's a discipline." },
];

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative py-14 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <FadeInSection>
            <div className="relative">
              <div
                className="w-56 h-56 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{
                  background: `linear-gradient(135deg, ${C.accent}20, ${C.violet}20)`,
                  border: `4px solid ${C.accent}30`,
                }}
              >
                <div className="w-48 h-48 rounded-full flex items-center justify-center text-6xl" style={{ backgroundColor: C.surface }}>
                  👨‍💻
                </div>
              </div>
              <div
                className="flex items-center justify-center gap-2 px-4 py-2 rounded-full w-fit mx-auto"
                style={{ backgroundColor: `${C.green}15`, border: `1px solid ${C.green}` }}
              >
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
                <span className="text-sm" style={{ fontFamily: F.mono, color: C.green }}>
                  Open to QA Opportunities
                </span>
              </div>
            </div>
          </FadeInSection>

          <FadeInSection>
            <h2
              className="mb-6"
              style={{ fontFamily: F.display, fontSize: 'clamp(1.5rem, 3.5vw, 2rem)', fontWeight: 800, color: C.text }}
            >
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
            </div>
            <button
              className="view-more-btn mt-4"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'View Less ↑' : 'View More ↓'}
            </button>
          </FadeInSection>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {philosophies.map((phil, i) => (
            <FadeInSection key={i}>
              <div
                className="p-6 rounded-xl"
                style={{
                  backgroundColor: C.surface,
                  border: `1px solid ${C.border}`,
                  borderLeftColor: C.accent,
                  borderLeftWidth: 4,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <div className="text-4xl mb-3" aria-hidden="true">{phil.icon}</div>
                <p className="italic" style={{ color: C.textSec }}>{phil.text}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
