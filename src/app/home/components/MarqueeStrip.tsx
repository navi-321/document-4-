import React from 'react';

const items = [
  'Real-time Events', 'User Analytics', 'Event Streaming', 'Data Pipeline',
  'Performance Metrics', 'Funnel Analysis', 'Cohort Tracking', 'A/B Testing',
  'Real-time Events', 'User Analytics', 'Event Streaming', 'Data Pipeline',
  'Performance Metrics', 'Funnel Analysis', 'Cohort Tracking', 'A/B Testing',
];

export default function MarqueeStrip() {
  return (
    <div className="border-y border-border py-5 overflow-hidden bg-midnight-elevated">
      <div className="overflow-hidden">
        <div className="marquee-track">
          {items?.map((item, i) => (
            <span
              key={i}
              className="mx-10 text-xs font-medium tracking-widest uppercase text-slate-600"
            >
              {item}
              <span className="mx-10 text-slate-800">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}