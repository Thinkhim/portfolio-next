'use client';
import { useState } from 'react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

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
  },
];

export function ExperienceTimeline() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? experiences : experiences.slice(0, 2);

  return (
    <section id="experience" className="relative py-14 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Career Timeline
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            From training ground to owning quality at scale
          </p>
        </FadeInSection>

        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5" style={{ backgroundColor: C.border }} />
          <div className="space-y-6 pl-14">
            {visible.map((exp, i) => (
              <FadeInSection key={i}>
                <article className="relative">
                  <div
                    className="absolute top-5 w-4 h-4 rounded-full"
                    style={{
                      left: '-2.85rem',
                      backgroundColor: exp.isCurrent ? exp.badgeColor : C.bg,
                      border: `2px solid ${exp.badgeColor}`,
                      boxShadow: exp.isCurrent ? `0 0 0 4px ${exp.badgeColor}25` : 'none',
                    }}
                  />
                  <div
                    className="p-6 rounded-xl"
                    style={{
                      backgroundColor: C.bg,
                      border: `1px solid ${exp.isCurrent ? exp.badgeColor : C.border}`,
                      boxShadow: exp.isCurrent
                        ? `0 0 0 1px ${exp.badgeColor}20, 0 4px 16px rgba(0,0,0,0.08)`
                        : '0 2px 8px rgba(0,0,0,0.06)',
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <span
                          className="inline-block px-3 py-1 rounded-full text-xs mb-2"
                          style={{ backgroundColor: `${exp.badgeColor}15`, color: exp.badgeColor, border: `1px solid ${exp.badgeColor}` }}
                        >
                          {exp.badge}
                        </span>
                        <h3 className="font-bold" style={{ fontFamily: F.display, color: C.text }}>{exp.role}</h3>
                        <div className="mt-1" style={{ color: exp.badgeColor, fontWeight: 500 }}>{exp.company}</div>
                      </div>
                      <div className="text-sm" style={{ fontFamily: F.mono, color: C.textMuted }}>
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
