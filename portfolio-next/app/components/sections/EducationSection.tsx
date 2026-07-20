'use client';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

export function EducationSection() {
  return (
    <section className="relative py-14 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-8"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Education & Certifications
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-2 gap-6">
          <FadeInSection>
            <div className="p-8 rounded-xl" style={{ backgroundColor: C.bg, border: `1px solid ${C.accent}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <div className="text-sm mb-2 font-semibold" style={{ color: C.accent }}>EDUCATION</div>
              <h3 className="mb-2 font-bold" style={{ fontFamily: F.display, color: C.text }}>
                B.Tech — Computer Science & Engineering
              </h3>
              <div className="mb-4" style={{ color: C.textSec }}>Goel Institute of Technology and Management, Lucknow</div>
              <div className="flex gap-4 mb-6" style={{ fontFamily: F.mono, fontSize: '0.875rem' }}>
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
              <h3 className="mb-2 font-bold" style={{ fontFamily: F.display, color: C.text }}>Software Testing Training</h3>
              <div className="mb-4" style={{ color: C.textSec }}>QSPIDERS, Noida</div>
              <div className="mb-6" style={{ fontFamily: F.mono, fontSize: '0.875rem', color: C.green }}>
                Jan 2025 – Jun 2025
              </div>
              <div className="flex flex-wrap gap-2">
                {['Manual Testing', 'Test Case Design', 'Bug Reporting', 'Selenium WebDriver', 'Postman', 'JIRA', 'Agile'].map((skill, i) => (
                  <span key={i} className="px-3 py-1 rounded text-xs" style={{ backgroundColor: `${C.green}10`, border: `1px solid ${C.green}`, color: C.green }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
