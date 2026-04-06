'use client';

import React, { useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: "We switched from Mixpanel to DataStream and saw query times drop from 8 seconds to 200ms. Our product team went from checking dashboards once a day to using them in every standup. It's completely changed how we make decisions.",
    author: "Alex Chen",
    role: "VP of Engineering",
    company: "Vercelify",
    size: "Series B · 180 employees",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
    avatarAlt: "Alex Chen, VP Engineering at Vercelify"
  },
  {
    quote: "The real-time alerting caught a critical bug 3 minutes after deployment. Without DataStream, we would have lost 40% of our daily revenue before anyone noticed. That single alert paid for 3 years of the product.",
    author: "Jordan Taylor",
    role: "Head of Product",
    company: "CommerceFlow",
    size: "Series A · 45 employees",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
    avatarAlt: "Jordan Taylor, Head of Product at CommerceFlow"
  },
  {
    quote: "Setting up event tracking used to take our engineers a week. With DataStream's auto-capture, we had meaningful data within an hour of installing the SDK. The funnel analysis is intuitive enough that our marketing team builds reports without engineering help.",
    author: "Morgan Riley",
    role: "CTO",
    company: "SprintBase",
    size: "Seed · 12 employees",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
    avatarAlt: "Morgan Riley, CTO at SprintBase"
  }
];

const logos = [
  { name: 'Vercel', text: 'Vercel' },
  { name: 'Stripe', text: 'Stripe' },
  { name: 'Notion', text: 'Notion' },
  { name: 'Linear', text: 'Linear' },
  { name: 'Figma', text: 'Figma' },
  { name: 'Slack', text: 'Slack' },
  { name: 'Shopify', text: 'Shopify' },
  { name: 'GitHub', text: 'GitHub' }
];

export default function SocialProofSection() {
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
    <section ref={sectionRef} className="py-28 px-6 md:px-10 relative">
      <div className="divider-glow mb-20" />
      <div className="max-w-7xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-14">
          <div className="w-10 h-px bg-coral" />
          <span className="feature-tag">Trusted by teams that ship fast</span>
        </div>

        <div className="reveal mb-20 overflow-hidden">
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to right, #0F1115, transparent)' }} />
            <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: 'linear-gradient(to left, #0F1115, transparent)' }} />
            <div className="overflow-hidden">
              <div className="marquee-track">
                {[...logos, ...logos].map((logo, i) => (
                  <span
                    key={i}
                    className="mx-12 text-slate-700 font-display font-semibold text-2xl tracking-tight hover:text-slate-500 transition-colors duration-300 cursor-default">
                    {logo.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-5">
          <div className="col-span-12 md:col-span-7 reveal reveal-delay-1 bento-card bg-surface border border-border rounded-xl p-10 flex flex-col justify-between">
            <div>
              <div className="font-display text-5xl text-slate-700 leading-none mb-6 select-none">&ldquo;</div>
              <blockquote className="text-slate-200 text-xl font-light leading-relaxed mb-10">
                {testimonials[0].quote}
              </blockquote>
            </div>
            <div className="flex items-center gap-4 pt-8 border-t border-border">
              <img
                src={testimonials[0].avatar}
                alt={testimonials[0].avatarAlt}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="text-slate-200 text-sm font-semibold">{testimonials[0].author}</div>
                <div className="text-muted text-xs">{testimonials[0].role} · {testimonials[0].company}</div>
                <div className="text-muted-dark text-xs">{testimonials[0].size}</div>
              </div>
              <div className="ml-auto coral-badge text-xs px-3 py-1.5 rounded-md font-medium">
                10x faster queries
              </div>
            </div>
          </div>

          <div className="col-span-12 md:col-span-5 flex flex-col gap-5">
            {testimonials.slice(1).map((t, i) => (
              <div
                key={t.author}
                className={`reveal reveal-delay-${i + 2} bento-card bg-surface border border-border rounded-xl p-7 flex-1`}>
                <blockquote className="text-muted-light text-base font-light leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.avatarAlt}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-slate-200 text-sm font-semibold">{t.author}</div>
                    <div className="text-muted text-xs">{t.role} · {t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-12 reveal reveal-delay-3 bg-midnight-deep border border-coral/20 rounded-xl p-10 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ boxShadow: '0 0 50px rgba(255, 107, 91, 0.05)' }}>
            <div className="text-center md:text-left">
              <div className="stat-number text-7xl mb-3">99.99%</div>
              <div className="text-slate-200 font-semibold text-lg">Uptime across all customers</div>
              <div className="text-muted text-base mt-1">last 12 months · 2,400+ products monitored</div>
            </div>
            <div className="flex items-center gap-10 flex-wrap justify-center">
              {[
                { body: 'API Response', note: '<50ms p99' },
                { body: 'Event Ingestion', note: '12B/month' },
                { body: 'Query Latency', note: '24ms avg' },
                { body: 'Alert Delivery', note: '<1s avg' }
              ].map((r) => (
                <div key={r.body} className="text-center">
                  <div className="text-muted text-xs uppercase tracking-widest mb-1">{r.body}</div>
                  <div className="text-coral text-base font-semibold">{r.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}