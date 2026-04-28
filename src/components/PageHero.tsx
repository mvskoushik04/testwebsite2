import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  breadcrumbs?: { label: string; href?: string }[];
};

export default function PageHero({ eyebrow, title, description, image, breadcrumbs = [] }: Props) {
  return (
    <section className="relative isolate">
      <div className="relative h-[46vh] min-h-[320px] w-full overflow-hidden">
        <Image src={image} alt={title} fill sizes="100vw" priority className="object-cover" />
        <div className="absolute inset-0 gradient-hero" />
      </div>
      <div className="container-lg -mt-44 md:-mt-56">
        <div className="relative rounded-3xl border border-white/20 bg-white/10 p-8 text-white shadow-soft backdrop-blur md:p-12">
          {eyebrow && <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest">{eyebrow}</span>}
          <h1 className="h-display mt-4 max-w-4xl text-white sm:text-5xl md:text-6xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-ink-100">{description}</p>}
          <nav aria-label="Breadcrumb" className="mt-6 flex items-center gap-2 text-xs text-brand-100">
            <Link href="/" className="inline-flex items-center gap-1 hover:text-accent-300"><Home className="h-3.5 w-3.5" /> Home</Link>
            {breadcrumbs.map((b) => (
              <span key={b.label} className="inline-flex items-center gap-2"><ChevronRight className="h-3.5 w-3.5" />{b.href ? <Link href={b.href} className="hover:text-accent-300">{b.label}</Link> : <span className="text-white">{b.label}</span>}</span>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
