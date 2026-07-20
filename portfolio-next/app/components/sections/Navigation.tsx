'use client';
import { Menu, X } from 'lucide-react';
import { C, F } from '../theme';

interface NavProps {
  isScrolled: boolean;
  isMenuOpen: boolean;
  setIsMenuOpen: (v: boolean) => void;
  activeSection: string;
  scrollToSection: (id: string) => void;
}

const NAV_ITEMS = ['About', 'Skills', 'Experience', 'Projects', 'Contact'];

export function Navigation({ isScrolled, isMenuOpen, setIsMenuOpen, activeSection, scrollToSection }: NavProps) {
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
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${C.accent}, ${C.violet})`, fontFamily: F.display }}
            >
              HS
            </div>
            <span className="font-bold" style={{ fontFamily: F.display, color: C.text }}>
              Himanshu Srivastava
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm transition-colors"
                style={{ color: activeSection === item.toLowerCase() ? C.accent : C.textSec }}
              >
                {item}
              </button>
            ))}
            <a
              href="/Himanshu_Srivastava_QA_Resume.pdf"
              download
              className="px-5 py-2 rounded-lg transition-all text-sm font-medium"
              style={{ border: `1px solid ${C.accent}`, color: C.accent }}
            >
              Resume
            </a>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
            style={{ color: C.accent }}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden pt-20 px-6" style={{ backgroundColor: C.bg }}>
          <div className="flex flex-col gap-6">
            {NAV_ITEMS.map(item => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-xl text-left transition-colors"
                style={{ color: C.textSec }}
              >
                {item}
              </button>
            ))}
            <a
              href="/Himanshu_Srivastava_QA_Resume.pdf"
              download
              className="px-6 py-3 rounded-lg text-center font-medium"
              style={{ border: `2px solid ${C.accent}`, color: C.accent }}
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </>
  );
}
