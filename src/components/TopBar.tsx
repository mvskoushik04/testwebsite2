import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { SITE } from '@/lib/site';

export default function TopBar() {
  return (
    <div className="hidden bg-brand-900 text-brand-50 md:block">
      <div className="container-lg flex items-center justify-between py-2 text-xs">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{SITE.address.locality}, {SITE.address.city}</span>
          <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 hover:text-accent-300"><Phone className="h-3.5 w-3.5" />{SITE.phone}</a>
          <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 hover:text-accent-300"><Mail className="h-3.5 w-3.5" />{SITE.email}</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/admissions" className="hover:text-accent-300">Admissions Open 2025-26</Link>
          <span className="text-brand-300">•</span>
          <Link href="/contact" className="hover:text-accent-300">Book a Campus Tour</Link>
        </div>
      </div>
    </div>
  );
}
