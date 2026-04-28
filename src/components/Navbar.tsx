'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, GraduationCap, ChevronRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/lib/site';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`sticky top-0 z-40 w-full border-b backdrop-blur transition ${scrolled ? 'border-ink-100 bg-white/95 shadow-sm' : 'border-transparent bg-white/80'}`}>
      <div className="container-lg flex items-center justify-between gap-6 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label={SITE.name}>
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 text-white shadow-soft">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-ink-900">Ridgeview</span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-700">International School</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href;
            return (
              <Link key={l.href} href={l.href} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${active ? 'bg-brand-50 text-brand-800' : 'text-ink-700 hover:bg-ink-50 hover:text-brand-800'}`}>
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/admissions" className="btn-primary">Apply Now<ChevronRight className="h-4 w-4" /></Link>
        </div>

        <button aria-label="Toggle menu" className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 lg:hidden" onClick={() => setOpen((v) => !v)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="container-lg grid gap-1 pb-4">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={`rounded-lg px-3 py-3 text-sm font-medium ${pathname === l.href ? 'bg-brand-50 text-brand-800' : 'text-ink-700 hover:bg-ink-50'}`}>
                {l.label}
              </Link>
            ))}
            <Link href="/admissions" className="btn-primary mt-2 justify-center">Apply Now</Link>
          </div>
        </div>
      )}
    </header>
  );
}
