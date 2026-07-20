'use client';
import { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, ChevronRight, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const contactLinks = [
  { icon: Mail, label: 'Email', href: 'mailto:himanshusrivastava2511@gmail.com', text: 'himanshusrivastava2511@gmail.com' },
  { icon: LinkedInIcon, label: 'LinkedIn', href: 'https://linkedin.com/in/himanshu1125', text: 'linkedin.com/in/himanshu1125' },
  { icon: GitHubIcon, label: 'GitHub', href: 'https://github.com/himanshu1125', text: 'github.com/himanshu1125' },
  { icon: MapPin, label: 'Location', href: null, text: 'Delhi, India (Open to remote worldwide)' },
];

const subjectOptions = ['Full-Time Role', 'Internship', 'Collaboration', 'Other'];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = 'idle' | 'loading' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validateClient(data: FormData): FieldErrors {
  const errors: FieldErrors = {};
  if (!data.name.trim() || data.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (data.name.trim().length > 50) errors.name = 'Name must be 50 characters or less.';
  if (!data.email.trim() || !EMAIL_RE.test(data.email.trim())) errors.email = 'Enter a valid email address.';
  if (!data.subject) errors.subject = 'Please select a subject.';
  if (!data.message.trim() || data.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (data.message.trim().length > 2000) errors.message = 'Message must be 2000 characters or less.';
  return errors;
}

export function ContactSection() {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', subject: 'Full-Time Role', message: '' });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  // Honeypot: hidden field — must stay empty
  const [honeypot, setHoneypot] = useState('');
  // Track when the form was first rendered (min-time bot detection)
  const loadedAt = useRef<number>(Date.now());
  // Prevent duplicate submissions
  const submitting = useRef(false);

  // Reset loadedAt whenever form resets to idle
  useEffect(() => {
    if (status === 'idle') loadedAt.current = Date.now();
  }, [status]);

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: 8,
    backgroundColor: C.surface, border: `1px solid ${C.border}`,
    color: C.text, outline: 'none', fontFamily: F.sans,
    fontSize: '14px',
  };

  const errorInputStyle = { ...inputStyle, border: `1px solid ${C.red}` };

  const handleChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
    // Clear field error on change
    if (fieldErrors[field]) setFieldErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current || status === 'loading') return;

    // Client-side validation
    const errors = validateClient(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    submitting.current = true;
    setStatus('loading');
    setStatusMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
          website: honeypot,       // honeypot field
          loadedAt: loadedAt.current, // min-time field
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus('success');
        setStatusMessage('Message sent! I\'ll get back to you soon.');
        setFormData({ name: '', email: '', subject: 'Full-Time Role', message: '' });
        setFieldErrors({});
      } else {
        setStatus('error');
        setStatusMessage(data.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage('Network error. Please check your connection and try again.');
    } finally {
      submitting.current = false;
    }
  };

  const isLoading = status === 'loading';

  return (
    <section id="contact" className="relative py-14 px-6" style={{ backgroundColor: C.bg }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-8"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            Get In Touch
          </h2>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-10">
          {/* ── Contact Info ── */}
          <FadeInSection>
            <div className="space-y-6">
              {contactLinks.map(({ icon: Icon, label, href, text }) => (
                <div key={label} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${C.accent}10`, border: `1px solid ${C.accent}` }}
                  >
                    <Icon size={20} style={{ color: C.accent }} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-sm" style={{ color: C.textSec }}>{label}</div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: C.text }}
                      >
                        {text}
                      </a>
                    ) : (
                      <div style={{ color: C.text }}>{text}</div>
                    )}
                  </div>
                </div>
              ))}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-lg"
                style={{ backgroundColor: `${C.green}10`, border: `1px solid ${C.green}` }}
              >
                <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: C.green }} />
                <span style={{ fontFamily: F.mono, color: C.green }}>Open to opportunities</span>
              </div>
            </div>
          </FadeInSection>

          {/* ── Contact Form ── */}
          <FadeInSection>
            {status === 'success' ? (
              <div
                className="flex flex-col items-center justify-center gap-4 p-10 rounded-xl text-center h-full"
                style={{ backgroundColor: `${C.green}08`, border: `1px solid ${C.green}` }}
              >
                <CheckCircle size={48} style={{ color: C.green }} />
                <p className="font-bold text-lg" style={{ fontFamily: F.display, color: C.text }}>Message Sent!</p>
                <p style={{ color: C.textSec }}>{statusMessage}</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{ border: `1px solid ${C.green}`, color: C.green }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot — hidden from real users, visible to bots */}
                <div style={{ position: 'absolute', left: '-9999px', opacity: 0, pointerEvents: 'none' }} aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    value={honeypot}
                    onChange={e => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm mb-2" style={{ color: C.textSec }}>
                    Name <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    style={fieldErrors.name ? errorInputStyle : inputStyle}
                    disabled={isLoading}
                    maxLength={50}
                    autoComplete="name"
                  />
                  {fieldErrors.name && (
                    <p className="text-xs mt-1" style={{ color: C.red }}>{fieldErrors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm mb-2" style={{ color: C.textSec }}>
                    Email <span style={{ color: C.red }}>*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange('email')}
                    style={fieldErrors.email ? errorInputStyle : inputStyle}
                    disabled={isLoading}
                    maxLength={254}
                    autoComplete="email"
                  />
                  {fieldErrors.email && (
                    <p className="text-xs mt-1" style={{ color: C.red }}>{fieldErrors.email}</p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="contact-subject" className="block text-sm mb-2" style={{ color: C.textSec }}>
                    Subject <span style={{ color: C.red }}>*</span>
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={handleChange('subject')}
                    style={fieldErrors.subject ? errorInputStyle : inputStyle}
                    disabled={isLoading}
                  >
                    {subjectOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                  {fieldErrors.subject && (
                    <p className="text-xs mt-1" style={{ color: C.red }}>{fieldErrors.subject}</p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm mb-2" style={{ color: C.textSec }}>
                    Message <span style={{ color: C.red }}>*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={handleChange('message')}
                    rows={5}
                    style={{ ...(fieldErrors.message ? errorInputStyle : inputStyle), resize: 'none' }}
                    disabled={isLoading}
                    maxLength={2000}
                  />
                  <div className="flex justify-between mt-1">
                    {fieldErrors.message
                      ? <p className="text-xs" style={{ color: C.red }}>{fieldErrors.message}</p>
                      : <span />
                    }
                    <p className="text-xs" style={{ color: C.textMuted }}>{formData.message.length}/2000</p>
                  </div>
                </div>

                {/* Server error banner */}
                {status === 'error' && (
                  <div
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm"
                    style={{ backgroundColor: `${C.red}10`, border: `1px solid ${C.red}`, color: C.red }}
                    role="alert"
                  >
                    <AlertCircle size={16} />
                    {statusMessage}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all"
                  style={{
                    backgroundColor: C.accent,
                    opacity: isLoading ? 0.7 : 1,
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isLoading ? (
                    <><Loader2 size={18} className="animate-spin" /> Sending…</>
                  ) : (
                    <>Send Message <ChevronRight size={18} /></>
                  )}
                </button>
              </form>
            )}
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}
