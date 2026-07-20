'use client';
import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Grid, Bug, CheckSquare, Wrench, Layers, Terminal } from 'lucide-react';
import { FadeInSection } from '../FadeInSection';
import { C, F } from '../theme';

const metrics = [
  { label: 'Projects Tested', value: 14, icon: Grid, color: C.accent },
  { label: 'Defects Reported', value: 2000, icon: Bug, color: C.red },
  { label: 'Testing Types Mastered', value: 15, icon: CheckSquare, color: C.violet },
  { label: 'Tools & Platforms', value: 16, icon: Wrench, color: C.accent },
  { label: 'Domains Covered', value: 7, icon: Layers, color: C.amber },
  { label: 'Test Cases Executed', value: 500, icon: Terminal, color: C.green },
];

function MetricCard({ metric, delay }: { metric: typeof metrics[0]; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const Icon = metric.icon;

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = metric.value;
    const increment = end / (2000 / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, metric.value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
      className="p-6 rounded-xl"
      style={{
        backgroundColor: C.bg,
        border: `1px solid ${C.border}`,
        borderLeftColor: metric.color,
        borderLeftWidth: 4,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      <div className="flex items-start justify-between mb-4">
        <h3 style={{ fontFamily: F.mono, color: metric.color, fontSize: '2rem', fontWeight: 700 }}>
          {count}+
        </h3>
        <Icon size={32} style={{ color: metric.color, opacity: 0.5 }} aria-hidden="true" />
      </div>
      <p style={{ color: C.textSec }}>{metric.label}</p>
    </motion.div>
  );
}

export function MetricsDashboard() {
  return (
    <section className="relative py-14 px-6" style={{ backgroundColor: C.surface }}>
      <div className="mx-auto" style={{ maxWidth: 960 }}>
        <FadeInSection>
          <h2
            className="text-center mb-3"
            style={{ fontFamily: F.display, fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: C.text }}
          >
            QA At A Glance
          </h2>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: C.textSec }}>
            A snapshot of quality delivered across platforms and domains
          </p>
        </FadeInSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {metrics.map((metric, i) => (
            <MetricCard key={i} metric={metric} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
