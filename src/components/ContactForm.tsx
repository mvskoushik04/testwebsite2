"use client";

import { SITE } from '@/lib/site';
import dynamic from 'next/dynamic';

const GoogleFormEmbed = dynamic(
  () => import('./GoogleFormEmbed').then((mod) => mod.default),
  { 
    ssr: false,
    loading: () => (
      <div className="flex h-[550px] items-center justify-center rounded-xl border border-ink-200 bg-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-brand-600 border-t-transparent"></div>
          <p className="mt-3 text-sm text-ink-500">Loading form...</p>
        </div>
      </div>
    )
  }
);

export default function ContactForm() {
  if (!SITE.googleForm.embedUrl) {
    return (
      <div className="rounded-xl border border-ink-200 bg-white p-6 text-center">
        <p className="text-ink-600">Form is being configured. Please contact us directly.</p>
        <a 
          href={SITE.phoneHref}  // Changed from SITE.phone to SITE.phoneHref
          className="mt-4 inline-flex items-center gap-2 text-brand-600 hover:text-brand-700"
        >
          Call us at {SITE.phone}  // This still shows the formatted number with spaces
        </a>
      </div>
    );
  }

  return <GoogleFormEmbed embedUrl={SITE.googleForm.embedUrl} height={650} />;
}