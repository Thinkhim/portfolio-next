'use client';
import { Globe, Lock, Activity, Brain, Eye, Link2, GraduationCap, Gamepad2, LayoutDashboard, Smartphone } from 'lucide-react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

const domains = [
  { icon: Globe, title: 'Web Application Testing', description: 'Functional, regression, cross-browser, responsive, and SEO audits across web platforms', color: C.accent },
  { icon: LayoutDashboard, title: 'Admin Panel Testing', description: 'Role-based access, CMS workflows, user management, data integrity, and CRUD operations', color: C.green },
  { icon: Smartphone, title: 'Mobile Testing', description: 'Android functional, compatibility, and performance testing with ADB and Android Profiler', color: C.violet },
  { icon: Activity, title: 'Performance Testing', description: 'Load and stress testing with JMeter and k6, Lighthouse audits, Android profiling', color: C.amber },
  { icon: Lock, title: 'Security Testing', description: 'OWASP ZAP scanning, DDoS simulation, vulnerability assessment, and auth flow testing', color: C.red },
  { icon: Brain, title: 'AI & LLM Testing', description: 'Prompt accuracy, RAG pipeline validation, LLM response quality, and AI pricing logic', color: C.violet },
  { icon: Link2, title: 'Blockchain & Web3', description: 'NFT minting, crypto wallet flows, smart contract events, CNFT rewards, and DeFi mechanics', color: C.amber },
  { icon: Eye, title: 'AR/VR Testing', description: 'AR marker detection, VR environment navigation, headset compatibility, and 3D rendering', color: C.accent },
  { icon: GraduationCap, title: 'EdTech & Localization', description: 'Child-safe UX, localization testing, age-appropriate content validation, and learning flows', color: C.green },
  { icon: Gamepad2, title: 'Game Testing', description: 'Unity and Unreal Engine games — gameplay logic, physics, multiplayer sync, and NFT mechanics', color: C.textSec },
];

export function TestingDomains() {
  return (
    <section className="relative py-14 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Testing Domains
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            A versatile QA engineer across web, enterprise, mobile, security, blockchain, AR/VR, and gaming
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {domains.map((domain, i) => (
            <FadeInSection key={i}>
              <div
                className="p-5 rounded-xl transition-all"
                style={{
                  backgroundColor: C.surface,
                  border: `1px solid ${C.border}`,
                  borderTopColor: domain.color,
                  borderTopWidth: 3,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ''; }}
              >
                <domain.icon size={28} className="mb-3" style={{ color: domain.color }} aria-hidden="true" />
                <h3 className="mb-1.5 font-bold text-sm" style={{ fontFamily: F.display, color: domain.color }}>{domain.title}</h3>
                <p className="text-xs" style={{ color: C.textSec, lineHeight: 1.6 }}>{domain.description}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
