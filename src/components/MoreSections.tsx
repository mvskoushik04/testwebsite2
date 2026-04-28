import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, MapPin, Quote, Star } from 'lucide-react';
import { IMAGES } from '@/lib/site';

export function CampusHighlights() {
  const items = [
    { title: 'State-of-the-art Science Labs', image: IMAGES.scienceLab2, tag: 'Academics' },
    { title: 'Quiet, well-stocked Library', image: IMAGES.library2, tag: 'Reading' },
    { title: 'Sports fields & athletics track', image: IMAGES.sports1, tag: 'Sports' },
    { title: 'Art & performance studios', image: IMAGES.graduation1, tag: 'Arts' }
  ];
  return (
    <section className="section-pad gradient-band">
      <div className="container-lg">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Campus</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">Spaces designed for every kind of learner</h2>
          </div>
          <Link href="/campus-life" className="btn-secondary self-start">See campus life<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <figure key={it.title} className="group relative overflow-hidden rounded-3xl">
              <div className="relative aspect-[4/5]">
                <Image src={it.image} alt={it.title} fill sizes="(min-width:1024px) 300px, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/75 via-ink-900/10 to-transparent" />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-flex rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest backdrop-blur">{it.tag}</span>
                <p className="mt-3 font-display text-lg font-semibold">{it.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Events() {
  const events = [
    { date: 'Aug 15', title: 'Independence Day Parade', where: 'Main Ground', tag: 'Celebration' },
    { date: 'Sep 05', title: 'Teachers’ Day Gratitude Assembly', where: 'Auditorium', tag: 'Assembly' },
    { date: 'Oct 12', title: 'Ridgeview Innovation Fair', where: 'STEM Block', tag: 'Academics' },
    { date: 'Dec 20', title: 'Annual Day — ‘One World’', where: 'Open-Air Theatre', tag: 'Arts' }
  ];
  return (
    <section className="section-pad">
      <div className="container-lg">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Calendar</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">News & events you’ll want to mark</h2>
          </div>
          <Link href="/news" className="btn-secondary self-start">All updates<ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {events.map((e) => (
            <article key={e.title} className="card-hover rounded-3xl border border-ink-100 bg-white p-6">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 font-semibold uppercase tracking-widest text-brand-800"><Calendar className="h-3.5 w-3.5" />{e.date}</span>
                <span className="font-semibold text-accent-600">{e.tag}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{e.title}</h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-500"><MapPin className="h-3.5 w-3.5" />{e.where}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const quotes = [
    { name: 'Shruti K.', role: 'Parent, Grade 4', quote: 'Our daughter looks forward to school every morning. The teachers truly know every child by name and story.' },
    { name: 'Arjun M.', role: 'Alumnus, Batch of 2021', quote: 'Ridgeview gave me the confidence to speak, lead and question. The Model UN club changed my career path.' },
    { name: 'Dr. Priya R.', role: 'Parent, Grade 9', quote: 'Strong academics, strong values, and a genuine love for children — it’s rare to find all three under one roof.' }
  ];
  return (
    <section className="section-pad bg-brand-900 text-white">
      <div className="container-lg">
        <div className="max-w-2xl">
          <span className="eyebrow bg-white/10 text-brand-100 border-white/20">Voices</span>
          <h2 className="h-display mt-5 text-4xl text-white sm:text-5xl">What our families say</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {quotes.map((q) => (
            <blockquote key={q.name} className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <Quote className="h-6 w-6 text-accent-300" />
              <p className="mt-4 text-ink-100">{q.quote}</p>
              <div className="mt-6 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{q.name}</p>
                  <p className="text-xs text-brand-200">{q.role}</p>
                </div>
                <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-accent-300 text-accent-300" />)}</div>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="section-pad">
      <div className="container-lg">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 via-white to-accent-50 p-10 md:p-16">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-200/60 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-brand-200/70 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="eyebrow">Join Ridgeview</span>
              <h2 className="h-display mt-5 text-4xl sm:text-5xl">Begin your child’s Ridgeview journey today</h2>
              <p className="mt-4 max-w-xl text-ink-600">Schedule a campus tour, meet our educators, and see why families in Gajularamaram trust Ridgeview with their child’s future.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/admissions" className="btn-primary">Apply for 2025–26<ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact" className="btn-accent">Book a tour</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
