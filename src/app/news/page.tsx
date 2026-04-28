import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';
import { ArrowUpRight, Calendar, Tag } from 'lucide-react';

export const metadata: Metadata = {
  title: 'News & Events — Ridgeview International School',
  description: 'Campus updates, academic achievements, sports results and upcoming events at Ridgeview International School, Gajularamaram.',
  alternates: { canonical: '/news' }
};

const posts = [
  { title: 'Ridgeview robotics team qualifies for national finals', tag: 'STEM', date: 'July 02, 2025', image: IMAGES.scienceLab, excerpt: 'Our Grade 9 robotics squad engineered an autonomous rover that placed 2nd at the Hyderabad Regionals.' },
  { title: 'Annual Day 2024 — ‘One World, One Rhythm’', tag: 'Arts', date: 'Dec 22, 2024', image: IMAGES.graduation1, excerpt: 'A record 420 students across seven countries’ cultures took to the stage for a night to remember.' },
  { title: 'Reading Marathon crosses 12,000 books', tag: 'Reading', date: 'Nov 10, 2024', image: IMAGES.library1, excerpt: 'Our campaign encouraged every Grade 3–8 student to pick a book a week. The response was heartening.' },
  { title: 'Under-14 football team wins inter-school cup', tag: 'Sports', date: 'Oct 18, 2024', image: IMAGES.sports1, excerpt: 'A penalty shoot-out thriller against Greenwood ended with Ridgeview lifting the trophy.' },
  { title: 'New Innovation Lab inaugurated', tag: 'Campus', date: 'Sep 05, 2024', image: IMAGES.scienceLab2, excerpt: 'A 3,200 sq.ft. makerspace for 3D printing, electronics, woodworking and design thinking.' },
  { title: 'MUN delegation returns with 11 awards', tag: 'Leadership', date: 'Aug 22, 2024', image: IMAGES.campusBuilding2, excerpt: 'Our delegates represented seven councils at the Hyderabad International MUN and came home decorated.' }
];

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="News & Events" title="Stories from the heart of Ridgeview" description="Wins on the field, moments in the lab and quiet acts of kindness — here’s what’s been happening on campus." image={IMAGES.classroom2} breadcrumbs={[{ label: 'News' }]} />

      <section className="section-pad">
        <div className="container-lg">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <Link key={p.title} href="/" className="group card-hover overflow-hidden rounded-3xl border border-ink-100 bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 380px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-800"><Tag className="h-3 w-3" />{p.tag}</span>
                </div>
                <div className="p-6">
                  <p className="inline-flex items-center gap-1.5 text-xs text-ink-500"><Calendar className="h-3.5 w-3.5" />{p.date}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink-900 group-hover:text-brand-700">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-ink-600">{p.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">Read story <ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
