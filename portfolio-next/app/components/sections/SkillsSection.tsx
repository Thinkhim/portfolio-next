'use client';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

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

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-14 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Skills & Arsenal
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            Tools, technologies, and testing disciplines I work with
          </p>
        </FadeInSection>

        <div className="space-y-6">
          {skillCategories.map((category, i) => (
            <FadeInSection key={i}>
              <div>
                <h3 className="mb-4" style={{ fontFamily: F.display, fontWeight: 700, color: category.color }}>
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, j) => (
                    <span
                      key={j}
                      className="px-4 py-2 rounded-full text-sm transition-all hover:scale-105 cursor-default"
                      style={{ backgroundColor: `${category.color}12`, color: category.color, border: `1px solid ${category.color}40` }}
                    >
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
