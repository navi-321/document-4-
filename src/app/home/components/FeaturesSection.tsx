'use client';

import React, { useEffect, useRef } from 'react';

const features = [
  {
    tag: 'Event Streaming',
    headline: 'Capture every interaction instantly',
    body: 'Deploy our lightweight SDK in seconds. Track page views, clicks, custom events, and user properties with automatic batching and retry logic. Average 24ms event delivery.',
    stat: { n: '24ms', label: 'delivery time' },
    icon: 'BoltIcon',
    span: 'col-span-12 md:col-span-7',
    tall: false,
    mockup: <EventStreamMockup />,
  },
  {
    tag: 'Real-time Analytics',
    headline: 'See data as it happens',
    body: 'Live dashboards update every second. Monitor active users, event volumes, conversion funnels, and custom metrics without refreshing. Query billions of rows in milliseconds.',
    stat: { n: '<1s', label: 'query latency' },
    icon: 'ChartBarIcon',
    span: 'col-span-12 md:col-span-5',
    tall: false,
    mockup: <LiveAnalyticsMockup />,
  },
  {
    tag: 'Funnel Analysis',
    headline: 'Understand user journeys',
    body: 'Build conversion funnels in clicks, not code. Identify drop-off points, compare cohorts, and see exactly where users leave your product. Auto-detected funnels from common patterns.',
    stat: { n: '12', label: 'funnel types' },
    icon: 'ArrowTrendingUpIcon',
    span: 'col-span-12 md:col-span-5',
    tall: false,
    mockup: <FunnelMockup />,
  },
  {
    tag: 'Intelligent Alerts',
    headline: 'Know before your users do',
    body: 'ML-powered anomaly detection spots issues automatically. Get notified via Slack, PagerDuty, or webhook when metrics spike, drop, or behave unexpectedly. Custom thresholds and scheduled reports.',
    stat: { n: '340ms', label: 'alert speed' },
    icon: 'BellAlertIcon',
    span: 'col-span-12 md:col-span-7',
    tall: false,
    mockup: <AlertsMockup />,
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    sectionRef?.current?.querySelectorAll('.reveal')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="platform" ref={sectionRef} className="py-28 px-6 md:px-10 relative">
      <div className="divider-glow mb-20" />
      <div className="max-w-7xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-5">
          <div className="w-10 h-px bg-coral" />
          <span className="feature-tag">Platform</span>
        </div>
        <h2 className="reveal reveal-delay-1 font-display font-semibold text-4xl md:text-5xl text-white mb-16 leading-tight tracking-tight">
          Everything you need to understand
          <br />
          <span className="font-light text-muted-light">your product and users.</span>
        </h2>

        <div className="grid grid-cols-12 gap-5">
          {features?.map((f, i) => (
            <div
              key={f?.tag}
              className={`${f?.span} reveal reveal-delay-${(i % 4) + 1} bento-card bg-surface border border-border rounded-xl overflow-hidden flex flex-col`}
            >
              {/* Mockup area */}
              <div className="bg-midnight-deep border-b border-border p-6 flex-shrink-0">
                {f?.mockup}
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center justify-between mb-5">
                  <span className="feature-tag">{f?.tag}</span>
                  <span
                    className="coral-badge text-xs px-3 py-1.5 rounded-md font-semibold"
                  >
                    {f?.stat?.n} {f?.stat?.label}
                  </span>
                </div>
                <h3 className="text-slate-200 font-semibold text-xl mb-4 leading-snug">{f?.headline}</h3>
                <p className="text-muted text-sm font-light leading-relaxed flex-1">{f?.body}</p>
                <a href="#demo" className="cta-secondary mt-6 inline-block">
                  Explore feature →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Mini mockup components */
function EventStreamMockup() {
  return (
    <div className="relative h-40 flex items-end justify-center">
      {/* Event stream visualization */}
      <div className="w-full h-32 bg-surface-raised rounded-lg border border-border overflow-hidden p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-coral animate-pulse" />
          <span className="text-xs text-muted font-mono">events.stream</span>
        </div>
        <div className="space-y-2">
          {[
            { evt: 'page_view', user: 'usr_8x2', time: '24ms' },
            { evt: 'button_click', user: 'usr_9a1', time: '18ms' },
            { evt: 'purchase', user: 'usr_2k5', time: '31ms' },
            { evt: 'signup', user: 'usr_7m3', time: '22ms' },
          ].map((e, i) => (
            <div key={i} className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-mono">{e.evt}</span>
              <div className="flex items-center gap-3">
                <span className="text-muted">{e.user}</span>
                <span className="text-coral">{e.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LiveAnalyticsMockup() {
  return (
    <div className="h-40 flex flex-col justify-center gap-3">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Active Users', val: '1,247', change: '+12%' },
          { label: 'Events/sec', val: '892', change: '+5%' },
        ].map((s) => (
          <div key={s.label} className="bg-surface-raised rounded-lg p-3 border border-border">
            <div className="text-xs text-muted mb-1">{s.label}</div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-semibold text-slate-200">{s.val}</span>
              <span className="text-xs text-emerald-400">{s.change}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-surface-raised rounded-lg p-3 border border-border">
        <div className="flex items-end gap-1 h-12">
          {[35, 42, 38, 55, 48, 62, 58, 71, 65, 78, 72, 85].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                background: i >= 10 ? '#FF6B5B' : 'rgba(255, 107, 91, 0.3)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function FunnelMockup() {
  const steps = [
    { name: 'Visit', count: '10,000', pct: 100 },
    { name: 'Sign Up', count: '4,200', pct: 42 },
    { name: 'Activate', count: '2,800', pct: 28 },
    { name: 'Purchase', count: '840', pct: 8.4 },
  ];
  return (
    <div className="h-40 flex flex-col justify-center">
      <div className="space-y-3">
        {steps.map((s, i) => (
          <div key={s.name} className="flex items-center gap-3">
            <div className="w-20 text-xs text-muted">{s.name}</div>
            <div className="flex-1 h-6 bg-midnight-deep rounded-md overflow-hidden">
              <div
                className="h-full bg-coral rounded-md flex items-center justify-end pr-2"
                style={{ width: `${s.pct}%`, opacity: 0.7 + (i * 0.1) }}
              >
                <span className="text-xs text-white font-medium">{s.count}</span>
              </div>
            </div>
            <div className="w-12 text-xs text-muted text-right">{s.pct}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AlertsMockup() {
  return (
    <div className="h-40 flex flex-col gap-2 justify-center">
      {[
        { type: 'Anomaly', msg: 'Conversion rate dropped 15%', status: 'alert', time: '2m ago' },
        { type: 'Spike', msg: 'Error rate above threshold', status: 'warning', time: '5m ago' },
        { type: 'Info', msg: 'Daily report ready', status: 'info', time: '1h ago' },
      ].map((a, i) => (
        <div
          key={i}
          className="flex items-center gap-3 bg-surface-rounded rounded-lg px-4 py-2.5 border border-border"
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{
              background: a.status === 'alert' ? '#FF6B5B' : a.status === 'warning' ? '#F59E0B' : '#6366F1',
            }}
          />
          <div className="flex-1">
            <div className="text-xs text-slate-300">{a.msg}</div>
          </div>
          <span className="text-xs text-muted">{a.time}</span>
        </div>
      ))}
    </div>
  );
}