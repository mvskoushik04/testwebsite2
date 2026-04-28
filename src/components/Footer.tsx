'use client';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Linkedin, Mail, Phone, MapPin, GraduationCap, ArrowRight } from 'lucide-react';
import { NAV_LINKS, SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="mt-10 bg-ink-900 text-ink-200">
      <div className="container-lg grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-600 text-white"><GraduationCap className="h-5 w-5" /></span>
            <span className="leading-tight">
              <span className="block font-display text-xl font-semibold text-white">Ridgeview</span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-300">International School</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm text-sm text-ink-300">{SITE.tagline}. A forward-looking K–12 school in Gajularamaram nurturing confident, compassionate global citizens.</p>
          <div className="mt-6 flex gap-3">
            {[
              { icon: Facebook, href: SITE.socials.facebook, label: 'Facebook' },
              { icon: Instagram, href: SITE.socials.instagram, label: 'Instagram' },
              { icon: Youtube, href: SITE.socials.youtube, label: 'YouTube' },
              { icon: Linkedin, href: SITE.socials.linkedin, label: 'LinkedIn' }
            ].map(({ icon: Icon, href, label }) => (
              <Link key={label} aria-label={label} href={href} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-ink-200 transition hover:border-accent-300 hover:bg-white/5 hover:text-accent-300">
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <h4 className="mb-4 font-display text-base font-semibold text-white">Explore</h4>
          <ul className="grid grid-cols-2 gap-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}><Link className="text-ink-300 transition hover:text-accent-300" href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h4 className="mb-4 font-display text-base font-semibold text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-ink-300">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 flex-none text-brand-400" />{SITE.address.street}, {SITE.address.locality}, {SITE.address.city} {SITE.address.postalCode}</li>
            <li><a className="flex gap-3 hover:text-accent-300" href={SITE.phoneHref}><Phone className="mt-0.5 h-4 w-4 flex-none text-brand-400" />{SITE.phone}</a></li>
            <li><a className="flex gap-3 hover:text-accent-300" href={`mailto:${SITE.email}`}><Mail className="mt-0.5 h-4 w-4 flex-none text-brand-400" />{SITE.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-lg flex flex-col items-center justify-between gap-2 py-5 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Designed for families in Gajularamaram, Hyderabad.</p>
        </div>
      </div>
    </footer>
  );
}
