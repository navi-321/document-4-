'use client';

import React, { useState } from 'react';

export default function HeroSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden subtle-grid pt-20"
    >
      {/* Ambient gradient glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 107, 91, 0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full pt-20 pb-12">
        {/* Status badge */}
        <div className="fade-in-up flex items-center gap-3 mb-10">
          <span className="coral-badge text-xs font-semibold px-3 py-1.5 tracking-wide uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-coral status-dot inline-block" />
            Real-time processing live
          </span>
          <span className="text-xs text-muted-light uppercase tracking-wide">
            Events · Metrics · Insights
          </span>
        </div>

        {/* Headline */}
        <h1
          className="fade-in-up delay-100 font-display font-semibold leading-[0.95] tracking-tight mb-8"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)', color: '#F1F5F9' }}
        >
          Understand your users
          <br />
          <span className="font-light" style={{ color: '#94A3B8' }}>
            in milliseconds, not hours.
          </span>
        </h1>

        {/* Sub */}
        <p className="fade-in-up delay-200 text-muted-light text-lg font-light leading-relaxed max-w-2xl mb-12">
          DataStream transforms raw events into actionable intelligence instantly. Track user journeys, 
          monitor system health, and surface insights that drive growth — all in real time.
        </p>

        {/* CTA Form */}
        <form
          id="demo"
          onSubmit={handleSubmit}
          className="fade-in-up delay-300 flex flex-col sm:flex-row gap-4 max-w-md mb-6"
        >
          {submitted ? (
            <div className="flex items-center gap-3 coral-badge px-5 py-3.5 rounded-lg text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-coral" />
              Account created — check your inbox
            </div>
          ) : (
            <>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="email-input flex-1 px-4 py-3.5 text-sm"
              />
              <button type="submit" className="cta-primary px-7 py-3.5 whitespace-nowrap">
                Get Started Free
              </button>
            </>
          )}
        </form>

        <p className="fade-in-up delay-400 text-xs text-muted mb-20">
          No credit card required · 10,000 events/month free · Setup in under 2 minutes
        </p>

        {/* Dashboard screenshot */}
        <div className="fade-in-up delay-500 relative">
          {/* Glow under screenshot */}
          <div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-2/3 h-32 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse, rgba(255, 107, 91, 0.1) 0%, transparent 70%)',
              filter: 'blur(30px)',
            }}
          />

          <div
            className="dashboard-tilt rounded-xl overflow-hidden border border-border-strong"
            style={{
              boxShadow: '0 50px 100px rgba(0,0,0,0.5), 0 0 0 1px rgba(255, 107, 91, 0.05)',
            }}
          >
            {/* Mock dashboard UI */}
            <DashboardMockup />
          </div>

          {/* Crop fade at bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent, #0F1115)',
            }}
          />
        </div>
      </div>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="bg-surface w-full" style={{ minHeight: '440px' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-midnight-deep border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="ml-4 text-xs text-muted font-mono">app.datastream.io/dashboard</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="coral-badge text-xs px-2.5 py-1 rounded-md font-semibold tracking-wide">LIVE</span>
          <span className="text-xs text-muted">Apr 6, 2026 · 14:32 UTC</span>
        </div>
      </div>

      {/* Dashboard content */}
      <div className="p-6 grid grid-cols-4 gap-4">
        {/* Stat cards */}
        {[
          { label: 'Events Today', value: '2.4M', sub: '+18% from yesterday', highlight: true },
          { label: 'Active Users', value: '89.2K', sub: 'Peak: 12:45 PM', highlight: false },
          { label: 'Avg Latency', value: '24ms', sub: 'p99: 89ms', highlight: true },
          { label: 'Error Rate', value: '0.02%', sub: '3 alerts today', highlight: true },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-surface-raised rounded-lg p-5 border border-border"
          >
            <div className="text-xs text-muted uppercase tracking-wider mb-2">{s.label}</div>
            <div
              className="font-display font-semibold text-3xl mb-1"
              style={{ color: s.highlight ? '#FF6B5B' : '#F1F5F9' }}
            >
              {s.value}
            </div>
            <div className="text-xs text-muted-light">{s.sub}</div>
          </div>
        ))}

        {/* Event stream chart */}
        <div className="col-span-3 bg-surface-raised rounded-lg p-5 border border-border">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs text-muted uppercase tracking-wider">Event Stream — Live</span>
            <span className="coral-badge text-xs px-2 py-0.5 rounded-md">Real-time</span>
          </div>
          <div className="flex items-end gap-1 h-20">
            {[45, 52, 48, 61, 58, 72, 68, 85, 79, 94, 88, 102, 96, 115, 108, 124, 118, 132, 128, 145, 142, 138, 156, 148].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: i >= 20 ? '#FF6B5B' : 'rgba(255, 107, 91, 0.25)',
                }}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted mt-2">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>Now</span>
          </div>
        </div>

        {/* Top events */}
        <div className="col-span-1 bg-surface-raised rounded-lg p-5 border border-border">
          <div className="text-xs text-muted uppercase tracking-wider mb-4">Top Events</div>
          {[
            { name: 'page_view', count: '856K', pct: 92 },
            { name: 'button_click', count: '234K', pct: 68 },
            { name: 'purchase', count: '12.4K', pct: 45 },
          ].map((r) => (
            <div key={r.name} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs text-slate-300 font-mono">{r.name}</span>
                <span className="text-xs text-muted-light">{r.count}</span>
              </div>
              <div className="h-1.5 bg-midnight-deep rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-coral"
                  style={{ width: `${r.pct}%`, opacity: 0.8 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}