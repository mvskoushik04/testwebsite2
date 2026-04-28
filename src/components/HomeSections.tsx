import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, Users, Palette, Beaker, Globe2, HeartHandshake } from 'lucide-react';
import { IMAGES } from '@/lib/site';

const pillars = [
  { icon: BookOpen, title: 'Academic Rigor', desc: 'CBSE-aligned curriculum enriched with inquiry-based learning, STEM and global perspectives.' },
  { icon: Palette, title: 'Creative Arts', desc: 'Dedicated studios for visual arts, music, theatre and dance with performance-led learning.' },
  { icon: Beaker, title: 'Science & Innovation', desc: 'Modern labs, robotics, AI Club and a yearly Innovation Fair for hands-on problem solvers.' },
  { icon: Globe2, title: 'Global Mindset', desc: 'MUN, exchange programmes and Cambridge assessments prepare students for the world.' },
  { icon: HeartHandshake, title: 'Values & Wellbeing', desc: 'Counsellors, mentors and a values curriculum that nurtures empathy, ethics and resilience.' },
  { icon: Users, title: 'Community', desc: 'Active parent councils, clubs and service learning that make every child feel seen.' }
];

export function Pillars() {
  return (
    <section className="section-pad bg-ink-50">
      <div className="container-lg">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Our Promise</span>
          <h2 className="h-display mt-5 text-4xl sm:text-5xl">Six pillars that shape the Ridgeview experience</h2>
          <p className="mt-4 text-ink-600">We build strong minds and kind hearts — through a thoughtful, well-rounded programme where every child is known and every talent is nurtured.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="card-hover rounded-3xl border border-ink-100 bg-white p-7">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></div>
              <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm text-ink-600">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const programs = [
  { grade: 'Pre-Primary', range: 'Pre-KG • KG', image: IMAGES.graduation2, points: ['Play-based learning', 'Phonics & early numeracy', 'Warm, safe environment'] },
  { grade: 'Primary', range: 'Grade 1 – 5', image: IMAGES.classroom2, points: ['Thematic curriculum', 'Reading Buddies', 'Experiential science'] },
  { grade: 'Middle School', range: 'Grade 6 – 8', image: IMAGES.scienceLab, points: ['Project-based STEM', 'Sports electives', 'Leadership clubs'] },
  { grade: 'Senior School', range: 'Grade 9 – 12', image: IMAGES.library1, points: ['CBSE Board track', 'Career guidance', 'University counselling'] }
];

export function Programs() {
  return (
    <section className="section-pad">
      <div className="container-lg">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Programmes</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">A joyful path from Pre-KG to Grade 12</h2>
          </div>
          <Link href="/academics" className="btn-secondary self-start">Explore academics<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <Link key={p.grade} href="/academics" className="card-hover group overflow-hidden rounded-3xl border border-ink-100 bg-white">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={p.image} alt={`${p.grade} at Ridgeview’s Gajularamaram campus`} fill sizes="(min-width:1024px) 300px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-800">{p.range}</div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-ink-900">{p.grade}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-600">
                  {p.points.map((pt) => <li key={pt} className="flex gap-2"><span className="mt-2 inline-block h-1.5 w-1.5 flex-none rounded-full bg-accent-400" />{pt}</li>)}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section className="section-pad">
      <div className="container-lg grid items-center gap-12 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
            <Image src={IMAGES.campusBuilding1} alt="Ridgeview campus in Gajularamaram" fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -right-4 -bottom-6 hidden max-w-xs rounded-2xl bg-white p-5 shadow-soft ring-1 ring-ink-100 md:block">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-700">Since 2008</p>
            <p className="mt-1 font-display text-base font-semibold text-ink-900">Trusted by 3,000+ families across Hyderabad</p>
          </div>
        </div>
        <div className="lg:col-span-6">
          <span className="eyebrow">Who we are</span>
          <h2 className="h-display mt-5 text-4xl sm:text-5xl">A community school with an international outlook</h2>
          <p className="mt-5 text-ink-600">At Ridgeview, learning is more than marks. We nurture problem-solvers and storytellers, athletes and artists — children who understand themselves, their community and the planet they share.</p>
          <ul className="mt-6 grid gap-3 text-sm text-ink-700 sm:grid-cols-2">
            {['Qualified, caring faculty','Low student–teacher ratio','Safe 6-acre campus','Transport across North Hyderabad'].map((f) => (
              <li key={f} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand-700" />{f}</li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/about" className="btn-primary">About the school<ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="btn-secondary">Visit campus</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
