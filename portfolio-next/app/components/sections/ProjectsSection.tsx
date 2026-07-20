'use client';
import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ChevronUp } from 'lucide-react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

type Project = {
  name: string; domain: string; platform: string; domainColor: string;
  description: string; impact: string; testingTypes: string[]; tools: string[];
  contributions: string[]; category: string;
};

// Ordered: Web/Enterprise → AI/ML → AR/VR → Blockchain/NFT → EdTech/Desktop → Gaming last
const projects: Project[] = [
  {
    name: 'FairPriceRoof', domain: 'AI / Web', platform: 'Web', domainColor: C.violet,
    description: 'AI-powered roofing estimation platform using LLM + RAG.',
    impact: 'Ensured AI output consistency and API reliability prior to launch',
    testingTypes: ['Functional', 'API', 'Regression', 'UAT', 'E2E', 'Security'],
    tools: ['Postman', 'Fiddler', 'JIRA', 'Lighthouse', 'OWASP ZAP'],
    contributions: ['Validated LLM prompt accuracy and RAG retrieval quality', 'Tested dynamic pricing logic and contractor-consumer matching flows', 'Security-tested API endpoints with OWASP ZAP'],
    category: 'Web',
  },
  {
    name: 'Chetnamanch & Admin Panel', domain: 'Web / CMS', platform: 'Web', domainColor: C.green,
    description: 'Hyperlocal digital news platform with full CMS and admin backend.',
    impact: 'Improved content publishing reliability — 10+ critical workflow bugs found',
    testingTypes: ['Functional', 'Regression', 'Admin Panel', 'Usability', 'Mobile Responsiveness', 'API'],
    tools: ['JIRA', 'Lighthouse', 'Fiddler', 'Postman'],
    contributions: ['Tested article publishing, scheduling, and CMS workflows end-to-end', 'Validated user roles, permissions, and admin panel access controls', 'Mobile responsiveness and cross-browser testing across devices'],
    category: 'Web',
  },
  {
    name: 'Abhiwan Portfolio Website', domain: 'Web / Corporate', platform: 'Web', domainColor: C.accent,
    description: 'Corporate portfolio site for Abhiwan Technologies.',
    impact: 'Improved Lighthouse performance score by 22 points',
    testingTypes: ['Functional', 'Usability', 'Performance', 'Cross-Browser', 'SEO Audit'],
    tools: ['Lighthouse', 'JIRA', 'Fiddler'],
    contributions: ['Full QA validation pass across all pages', 'Performance audit with Lighthouse — identified and reported 22-point improvement', 'Delivered UX improvement recommendations adopted by dev team'],
    category: 'Web',
  },
  {
    name: 'Thumps Up Biryani Hunt', domain: 'Web / Promotional', platform: 'Web', domainColor: C.amber,
    description: 'Coca-Cola India branded promotional web game — national campaign.',
    impact: 'Zero post-launch promotional errors for a high-visibility national brand campaign',
    testingTypes: ['Functional', 'Region-Specific', 'Compatibility', 'Promo Code', 'Cross-Browser'],
    tools: ['JIRA', 'Lighthouse', 'Fiddler'],
    contributions: ['Validated promotional code eligibility and redemption logic', 'Tested region-specific contest rules for compliance', 'Cross-browser rendering and responsiveness tests'],
    category: 'Web',
  },
  {
    name: 'Shishka Sanchay', domain: 'Enterprise / Desktop', platform: 'Electron', domainColor: C.violet,
    description: 'Electron-based school management and billing software.',
    impact: 'Ensured financial accuracy across all billing and record workflows',
    testingTypes: ['Functional', 'System', 'Regression', 'Performance', 'Desktop', 'Data Integrity'],
    tools: ['JIRA', 'Bugzilla'],
    contributions: ['Tested billing workflow end-to-end including edge cases', 'Validated student record CRUD operations and data integrity', 'Report generation accuracy and print layout testing'],
    category: 'Desktop',
  },
  {
    name: 'VR Homes & Admin Panel', domain: 'AR/VR / Real Estate', platform: 'Web + VR', domainColor: C.accent,
    description: 'VR-based interactive home walkthrough platform for real estate.',
    impact: 'Delivered smooth VR experience across headset and desktop environments',
    testingTypes: ['Functional', 'Compatibility', 'VR', 'Usability', 'Admin Panel', 'API'],
    tools: ['JIRA', 'Postman', 'Lighthouse'],
    contributions: ['Validated 3D environment navigation and interaction flows', 'Verified VR headset compatibility across devices', 'Tested admin panel for property listing management'],
    category: 'AR/VR',
  },
  {
    name: 'Drip Flip & Admin Panel', domain: 'Blockchain / Web', platform: 'Web', domainColor: C.amber,
    description: 'Blockchain reward-based web game with smart contract integration.',
    impact: 'Prevented multiple token distribution vulnerabilities before production',
    testingTypes: ['Functional', 'API', 'Security', 'Blockchain Flow', 'Regression', 'Admin Panel'],
    tools: ['Postman', 'Fiddler', 'OWASP ZAP', 'JIRA'],
    contributions: ['Validated token reward distribution accuracy and smart contract events', 'Tested wallet integration flows across multiple providers', 'Security-tested transaction endpoints with OWASP ZAP'],
    category: 'Blockchain/NFT',
  },
  {
    name: 'Diamond Hooves', domain: 'NFT / Web', platform: 'Web', domainColor: C.violet,
    description: 'NFT-based horse racing reward gaming platform.',
    impact: 'Ensured NFT integrity and reward system accuracy across all flows',
    testingTypes: ['Functional', 'API', 'Regression', 'NFT Flow', 'Compatibility'],
    tools: ['Postman', 'Fiddler', 'JIRA', 'Bugzilla'],
    contributions: ['Verified NFT ownership, rarity logic, and metadata accuracy', 'Tested reward redemption flows and wallet connectivity', 'Cross-browser compatibility testing'],
    category: 'Blockchain/NFT',
  },
  {
    name: 'Walkers CNFT', domain: 'Blockchain / Mobile', platform: 'Mobile + Web', domainColor: C.green,
    description: 'Cardano blockchain NFT walking reward app — step-to-earn.',
    impact: 'Ensured step-to-reward pipeline reliability for real-money CNFT transactions',
    testingTypes: ['Functional', 'API', 'Performance', 'Mobile', 'Blockchain Flow'],
    tools: ['Android Studio', 'ADB', 'Android Profiler', 'Postman', 'JIRA'],
    contributions: ['Validated step-tracking accuracy against device sensors', 'Tested CNFT reward issuance and wallet sync', 'Performance profiled on low-end Android devices'],
    category: 'Blockchain/NFT',
  },
  {
    name: 'Echelon Tactics & Admin Panel', domain: 'AR / Mobile', platform: 'Unity (Android)', domainColor: C.accent,
    description: 'Multiplayer AR mobile game with real-time combat and admin panel.',
    impact: 'Identified 15+ critical multiplayer sync issues before release',
    testingTypes: ['Functional', 'Compatibility', 'Multiplayer Sync', 'API', 'Regression', 'Admin Panel'],
    tools: ['Android Studio', 'ADB', 'Android Profiler', 'JIRA', 'Postman'],
    contributions: ['Tested AR marker detection accuracy across lighting conditions', 'Validated real-time multiplayer sync and session management', 'Tested admin panel for player and match management'],
    category: 'AR/VR',
  },
  {
    name: 'Kako Kids Game', domain: 'EdTech / Mobile', platform: 'Unity (Android)', domainColor: C.violet,
    description: 'Kurdish-language learning game for children — localization-heavy.',
    impact: 'Ensured culturally accurate and child-safe content delivery',
    testingTypes: ['Functional', 'Usability', 'Localization', 'Audio', 'Regression'],
    tools: ['JIRA', 'Android Studio', 'ADB'],
    contributions: ['Verified Kurdish language content accuracy and font rendering', 'Tested audio-visual synchronization across scenes', 'Age-appropriate UX and accessibility testing'],
    category: 'EdTech',
  },
  {
    name: 'AIIMS Game & Admin Panel', domain: 'Healthcare / Gaming', platform: 'Unreal Engine', domainColor: C.green,
    description: 'Cognitive focus game for ADHD children — developed with AIIMS.',
    impact: 'Zero critical defects at launch for a medically sensitive product',
    testingTypes: ['Functional', 'Regression', 'Usability', 'System', 'Admin Panel'],
    tools: ['JIRA', 'Bugzilla', 'Android Studio', 'ADB'],
    contributions: ['Tested gameplay mechanics and clinical session management', 'Validated progress tracking data accuracy for medical use', 'Ensured age-appropriate UX for child users'],
    category: 'Gaming',
  },
  {
    name: 'Enric Generals & Admin Panel', domain: 'Gaming / Quiz', platform: 'Unity (Web + Mobile)', domainColor: C.amber,
    description: 'Unity-based competitive quiz platform with leaderboard and admin panel.',
    impact: 'Zero scoring logic bugs reported post-launch',
    testingTypes: ['Functional', 'Regression', 'Multiplayer', 'Admin Panel', 'Performance'],
    tools: ['JIRA', 'Postman', 'Android Studio'],
    contributions: ['Tested quiz logic, answer validation, and scoring accuracy', 'Verified leaderboard ranking and real-time updates', 'Validated multiplayer session handling and admin controls'],
    category: 'Gaming',
  },
  {
    name: 'Ultimate Domination', domain: 'NFT / Web Gaming', platform: 'Unity (Web)', domainColor: C.accent,
    description: 'Unity-based NFT web strategy game with marketplace integration.',
    impact: 'Identified rendering inconsistencies affecting 30% of users',
    testingTypes: ['Functional', 'Regression', 'Compatibility', 'NFT Flow', 'Cross-Browser'],
    tools: ['JIRA', 'Postman', 'Fiddler', 'Lighthouse'],
    contributions: ['Tested gameplay loop, progression, and NFT asset rendering', 'Cross-browser compatibility testing across major browsers', 'Validated NFT marketplace integration flows'],
    category: 'Gaming',
  },
];

const filters = ['All', 'Web', 'Blockchain/NFT', 'AR/VR', 'Gaming', 'AI/ML', 'EdTech', 'Desktop'];

export function ProjectsSection({
  selectedFilter,
  setSelectedFilter,
}: {
  selectedFilter: string;
  setSelectedFilter: (f: string) => void;
}) {
  const [showAll, setShowAll] = useState(false);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const filtered = selectedFilter === 'All' ? projects : projects.filter(p => p.category === selectedFilter);
  const visible = showAll ? filtered : filtered.slice(0, 6);

  return (
    <section id="projects" className="relative py-14 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Projects Tested
          </h2>
          <p className="text-center mb-7 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            14+ real-world products across web, enterprise, blockchain, AR/VR, mobile, and gaming
          </p>
        </FadeInSection>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => { setSelectedFilter(filter); setShowAll(false); }}
              className="px-4 py-1.5 rounded-full transition-all text-sm"
              style={
                selectedFilter === filter
                  ? { backgroundColor: C.accent, color: '#fff' }
                  : { backgroundColor: C.bg, color: C.textSec, border: `1px solid ${C.border}` }
              }
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map(project => (
            <FadeInSection key={project.name}>
              <article
                className="rounded-xl overflow-hidden transition-all h-full"
                style={{
                  backgroundColor: C.bg,
                  border: `1px solid ${C.border}`,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  borderTopColor: project.domainColor,
                  borderTopWidth: 3,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.12)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.transform = '';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                }}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2 gap-2">
                    <h3 className="font-bold text-sm" style={{ fontFamily: F.display, color: C.text }}>{project.name}</h3>
                    <span className="px-2 py-0.5 rounded text-xs shrink-0" style={{ backgroundColor: `${project.domainColor}15`, color: project.domainColor }}>
                      {project.domain.split(' / ')[0]}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-xs mb-3 inline-block" style={{ backgroundColor: C.surface, color: C.textSec }}>
                    {project.platform}
                  </span>
                  <p className="text-sm mb-3" style={{ color: C.textSec }}>{project.impact}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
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
                    {expandedCard === project.name
                      ? <><ChevronUp size={16} /> View Less</>
                      : <><ChevronRight size={16} /> View Details</>}
                  </button>
                </div>

                {expandedCard === project.name && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-5 pb-5 border-t"
                    style={{ borderTopColor: C.border }}
                  >
                    <div className="pt-3 space-y-3">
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

        {filtered.length > 6 && (
          <button className="view-more-btn" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'View Less ↑' : `View More ↓ (${filtered.length - 6} more)`}
          </button>
        )}
      </div>
    </section>
  );
}
