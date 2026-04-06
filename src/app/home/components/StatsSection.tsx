'use client';

import React, { useEffect, useRef } from 'react';

const stats = [
  {
    number: '24',
    unit: 'ms',
    label: 'Average query response time',
    sub: 'Industry average: 450ms. Our edge-computed analytics engine processes billions of events with sub-50ms latency.',
    span: 'col-span-12 md:col-span-4',
    accent: false,
  },
  {
    number: '12B+',
    unit: '',
    label: 'Events processed monthly',
    sub: 'Across 2,400+ products. From seed startups to Fortune 500s. Scale automatically from 1K to 1M events per second.',
    span: 'col-span-12 md:col-span-4',
    accent: false,
  },
  {
    number: '99.99',
    unit: '%',
    label: 'Platform uptime guarantee',
    sub: 'Enterprise SLA with automatic failover. Multi-region redundancy. Zero maintenance windows required.',
    span: 'col-span-12 md:col-span-4',
    accent: false,
  },
  {
    number: '2',
    unit: 'min',
    label: 'From signup to first insights',
    sub: 'Drop in our SDK, define your events, see data flowing instantly. No complex configuration or data mapping needed.',
    span: 'col-span-12 md:col-span-6',
    accent: false,
  },
  {
    number: '340',
    unit: 'ms',
    label: 'Alert detection to notification',
    sub: 'Anomalies detected in real-time. Slack, PagerDuty, or webhook notifications before users notice issues.',
    span: 'col-span-12 md:col-span-6',
    accent: false,
  },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const reveals = sectionRef?.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-28 px-6 md:px-10 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-14">
          <div className="w-10 h-px bg-coral" />
          <span className="feature-tag">Performance at scale</span>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-12 gap-5">
          {stats?.map((stat, i) => (
            <div
              key={stat?.label}
              className={`${stat?.span} reveal reveal-delay-${i + 1} bento-card bg-surface border border-border rounded-xl p-8`}
            >
              {/* Stat number */}
              <div className="flex items-baseline gap-2 mb-4">
                <span className="stat-number" style={{ fontSize: 'clamp(2.8rem, 5vw, 4.5rem)' }}>
                  {stat?.number}
                </span>
                {stat?.unit && (
                  <span className="font-display text-2xl text-muted-dark">{stat?.unit}</span>
                )}
              </div>

              {/* Label */}
              <h3 className="text-slate-200 font-semibold text-lg mb-3">{stat?.label}</h3>

              {/* Sub */}
              <p className="text-muted text-sm font-light leading-relaxed">{stat?.sub}</p>

              {/* Secondary CTA */}
              <a href="#contact" className="cta-secondary mt-5 inline-block">
                See performance benchmarks →
              </a>
            </div>
          ))}

          {/* Progress bar card */}
          <div className="col-span-12 reveal reveal-delay-4 bento-card bg-surface border border-border rounded-xl p-8">
            <div className="feature-tag mb-8">Data source integrations</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Web SDK', pct: 98, color: '#FF6B5B' },
                { label: 'Mobile SDKs', pct: 95, color: '#FF6B5B' },
                { label: 'Server-side API', pct: 97, color: '#FF6B5B' },
                { label: 'Cloud Connectors', pct: 89, color: '#64748B' },
                { label: 'Warehouse Sync', pct: 94, color: '#64748B' },
                { label: 'Third-party Tools', pct: 82, color: '#64748B' },
              ]?.map((r) => (
                <div key={r?.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-muted-light">{r?.label}</span>
                    <span className="text-xs font-semibold" style={{ color: r?.color }}>{r?.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-midnight-deep rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${r?.pct}%`,
                        background: r?.color,
                        boxShadow: r?.color === '#FF6B5B' ? '0 0 10px rgba(255, 107, 91, 0.4)' : 'none',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}