'use client';

import React, { useState, useEffect } from 'react';

export default function StickyDemoBar() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      setVisible(scrollPct > 0.4 && !dismissed);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [dismissed]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  if (dismissed) return null;

  return (
    <div className={`sticky-demo-bar ${visible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-coral status-dot flex-shrink-0" />
          <span className="text-muted-light text-sm font-light">
            <span className="text-slate-200 font-medium">Start tracking for free</span>
            {' '}— 10,000 events/month at no cost
          </span>
        </div>

        {submitted ? (
          <div className="flex items-center gap-2 coral-badge text-sm px-4 py-2 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-coral" />
            Account created — check your inbox
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-3 flex-shrink-0">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="work@company.com"
              className="email-input text-sm px-4 py-2.5 w-56"
            />
            <button type="submit" className="cta-primary text-sm px-6 py-2.5 whitespace-nowrap">
              Start Free
            </button>
          </form>
        )}

        <button
          onClick={() => setDismissed(true)}
          className="text-muted hover:text-muted-light transition-colors text-xl leading-none flex-shrink-0"
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  );
}