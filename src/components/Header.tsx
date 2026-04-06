'use client';

import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed z-50 w-full top-0 transition-all duration-500 ${
        scrolled
          ? 'bg-midnight/95 backdrop-blur-xl border-b border-border'
          : 'bg-transparent'
      }`}
      style={{ mixBlendMode: scrolled ? 'normal' : undefined }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => router?.push('/home')}>
          <AppLogo
            size={28}
            iconName="ChartBarIcon"
            text="DataStream"
            className="text-white"
          />
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10 text-xs font-medium tracking-wide text-muted">
          {['Platform', 'Solutions', 'Pricing', 'Docs']?.map((item) => (
            <a
              key={item}
              href={`#${item?.toLowerCase()}`}
              className="relative group hover:text-slate-200 transition-colors duration-300"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-coral transition-all duration-300 group-hover:w-full rounded-full" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#demo"
          className="cta-primary text-xs px-5 py-2.5 rounded-lg font-semibold"
        >
          Start Free
        </a>
      </div>
    </nav>
  );
}