'use client';

import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { SITE } from '@/lib/site';

interface GoogleFormEmbedProps {
  embedUrl: string;
  height?: number;
}

export default function GoogleFormEmbed({ embedUrl, height = 550 }: GoogleFormEmbedProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-ink-200 bg-white">
      {/* Loading State */}
      {isLoading && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center bg-white"
          style={{ height: `${height}px` }}
        >
          <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
          <p className="mt-3 text-sm text-ink-500">Loading form...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div 
          className="absolute inset-0 flex flex-col items-center justify-center bg-white"
          style={{ height: `${height}px` }}
        >
          <p className="text-sm text-red-600">Unable to load the form.</p>
          <p className="mt-2 text-xs text-ink-400">Please refresh the page or contact us directly.</p>
          <a 
            href={SITE.phoneHref}  // Changed from SITE.phone to SITE.phoneHref
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm text-white hover:bg-brand-700"
          >
            Call us instead
          </a>
        </div>
      )}

      {/* Google Form Iframe */}
      <iframe
        src={embedUrl}
        height={height}
        width="100%"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        title="Enquiry Form"
        className="w-full"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setError(true);
        }}
        style={{
          visibility: isLoading ? 'hidden' : 'visible',
          minHeight: `${height}px`
        }}
      >
        Loading form...
      </iframe>
    </div>
  );
}