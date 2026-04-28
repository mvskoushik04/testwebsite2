import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';
import { Music2, Trophy, Palette, Bus, Utensils, HeartPulse, Users, Sprout } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Campus Life — Clubs, Sports, Arts | Ridgeview Gajularamaram',
  description: 'Clubs, sports, arts, transport, dining and wellbeing at Ridgeview International School, Gajularamaram — a campus built for whole-child growth.',
  alternates: { canonical: '/campus-life' }
};

const highlights = [
  { icon: Trophy, title: 'Sports & Athletics', text: 'Football, cricket, basketball, skating, chess, swimming and an annual inter-house championship.' },
  { icon: Palette, title: 'Arts & Design', text: 'Studios for drawing, ceramics, fashion, photography and graphic design.' },
  { icon: Music2, title: 'Music & Theatre', text: 'Choir, school band, classical traditions and two annual theatre productions.' },
  { icon: Users, title: 'Clubs & Leadership', text: 'MUN, Debate, Robotics, Eco, Finance and more than 25 student-run clubs.' },
  { icon: Sprout, title: 'Service Learning', text: 'Monthly community service partnerships with local NGOs and schools.' },
  { icon: HeartPulse, title: 'Wellbeing', text: 'Full-time counsellor, yoga, mindfulness and life-skills curriculum.' },
  { icon: Utensils, title: 'Healthy Dining', text: 'In-house nutritionist, freshly cooked meals and allergen-aware menus.' },
  { icon: Bus, title: 'Safe Transport', text: 'GPS-enabled buses and trained female attendants on every route.' }
];

const gallery = [IMAGES.sports1, IMAGES.library2, IMAGES.scienceLab, IMAGES.classroom2, IMAGES.graduation1, IMAGES.campusBuilding1];

export default function CampusLifePage() {
  return (
    <>
      <PageHero eyebrow="Campus Life" title="More than a school day — a full childhood" description="From the first morning assembly to the last match of the season, every part of the day is designed with intention." image={IMAGES.sports2} breadcrumbs={[{ label: 'Campus Life' }]} />

      <section className="section-pad">
        <div className="container-lg">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Beyond the Classroom</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">Eight ways Ridgeview feels different</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-ink-100 bg-white p-6 card-hover">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm text-ink-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-50">
        <div className="container-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow">Campus</span>
              <h2 className="h-display mt-5 text-4xl sm:text-5xl">A glimpse of our day</h2>
            </div>
            <Link href="/gallery" className="btn-secondary self-start">Full gallery</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((g, i) => (
              <div key={i} className={`relative overflow-hidden rounded-2xl ${i === 0 || i === 4 ? 'row-span-2 aspect-[3/5]' : 'aspect-[4/3]'}`}>
                <Image src={g} alt="Campus moment at Ridgeview" fill sizes="(min-width:768px) 33vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
