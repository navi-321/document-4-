'use client';

import React, { useState } from 'react';

export default function FinalCtaSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section id="contact" className="py-36 px-6 md:px-10 relative">
      <div className="divider-glow mb-0" />
      <div className="max-w-4xl mx-auto text-center pt-20">
        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(255, 107, 91, 0.08) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 coral-badge text-xs px-4 py-2 rounded-lg mb-10 font-semibold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-coral status-dot" />
            Free forever tier available
          </div>

          <h2
            className="font-display font-semibold leading-[0.95] tracking-tight text-white mb-8"
            style={{ fontSize: 'clamp(2.5rem, 5.5vw, 5rem)' }}
          >
            Start understanding your
            <br />
            <span className="font-light text-muted-light">users in real time.</span>
          </h2>

          <p className="text-muted text-lg font-light leading-relaxed max-w-xl mx-auto mb-14">
            Join 2,400+ companies already using DataStream to make faster, 
            data-driven decisions. Setup takes 2 minutes.
          </p>

          {/* Signup form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto mb-8">
            {submitted ? (
              <div className="w-full flex items-center justify-center gap-3 coral-badge px-6 py-4 rounded-lg text-base font-medium">
                <span className="w-2 h-2 rounded-full bg-coral" />
                Welcome aboard — check your email
              </div>
            ) : (
              <>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="work@company.com"
                  className="email-input flex-1 px-5 py-4 text-base"
                />
                <button type="submit" className="cta-primary px-8 py-4 whitespace-nowrap coral-pulse">
                  Get Started Free
                </button>
              </>
            )}
          </form>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 text-sm text-muted">
            <span>Takes 2 minutes · No credit card</span>
            <span className="hidden sm:block">·</span>
            <a href="#contact" className="cta-secondary">
              Talk to sales instead →
            </a>
          </div>

          {/* Trust signals */}
          <div className="mt-20 pt-14 border-t border-border grid grid-cols-3 gap-10 max-w-2xl mx-auto">
            {[
              { n: '2,400+', label: 'companies tracked' },
              { n: '12B+', label: 'events monthly' },
              { n: '99.99%', label: 'uptime guaranteed' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="stat-number text-4xl mb-2">{s.n}</div>
                <div className="text-muted text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}