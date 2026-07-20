'use client';
import { Download, ExternalLink } from 'lucide-react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

export function ResumeSection() {
  return (
    <section className="relative py-14 px-6" style={{ backgroundColor: C.surface }}>
      <div className="max-w-3xl mx-auto text-center">
        <FadeInSection>
          <h2
            className="mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Want the full picture?
          </h2>
          <p className="mb-8" style={{ color: C.textSec }}>
            Download my resume to see complete experience, projects, and skills in one place.
          </p>
          <a
            href="/Himanshu_Srivastava_QA_Resume.pdf"
            download
            className="px-8 py-4 rounded-lg font-bold text-white flex items-center gap-3 mx-auto mb-6 transition-all w-fit"
            style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.violet})` }}
            aria-label="Download Himanshu Srivastava resume PDF"
          >
            Download Resume (PDF) <Download size={20} />
          </a>
          <a
            href="https://linkedin.com/in/himanshu1125"
            target="_blank"
            rel="noopener noreferrer"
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
