import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';
import { Award, Compass, HeartHandshake, Leaf, Target, Users2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Ridgeview — Best International School in Gajularamaram',
  description: 'Discover our mission, vision, leadership team and 16 years of nurturing future-ready students at Ridgeview International School, Gajularamaram, Hyderabad.',
  alternates: { canonical: '/about' }
};

const values = [
  { icon: Compass, title: 'Curiosity', text: 'Asking better questions is the first step to better answers.' },
  { icon: HeartHandshake, title: 'Kindness', text: 'Empathy guides how we learn, lead and live together.' },
  { icon: Target, title: 'Excellence', text: 'We pursue mastery with discipline and joyful persistence.' },
  { icon: Leaf, title: 'Sustainability', text: 'We build habits that care for our community and planet.' },
  { icon: Users2, title: 'Inclusion', text: 'Every child belongs; every voice shapes our culture.' },
  { icon: Award, title: 'Integrity', text: 'We do the right thing — especially when no one’s watching.' }
];

const leaders = [
  { name: 'Dr. Ananya Raghavan', role: 'Principal', img: IMAGES.graduation1 },
  { name: 'Mr. Kiran Patil', role: 'Head of Academics', img: IMAGES.classroom2 },
  { name: 'Ms. Leena Fernandes', role: 'Head of Primary', img: IMAGES.library2 },
  { name: 'Mr. Rohit Sharma', role: 'Director of Sports', img: IMAGES.sports2 }
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title="A school with a heart as strong as its academics" description="For over 16 years, Ridgeview has been a trusted partner in the lives of families across Gajularamaram and Hyderabad." image={IMAGES.campusBuilding2} breadcrumbs={[{ label: 'About' }]} />

      <section className="section-pad">
        <div className="container-lg grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Our Story</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">From a small neighbourhood school to a leading K–12 campus</h2>
          </div>
          <div className="space-y-5 text-ink-600 lg:col-span-7">
            <p>Founded in 2008 on a modest campus, Ridgeview began with one belief — that children flourish when they feel safe, seen and challenged in the right measure. Today, we span six acres in Gajularamaram with dedicated blocks for the early years, primary and secondary learners.</p>
            <p>We stay intentionally mid-sized. Classrooms cap at 24, teachers know every child’s story, and families genuinely know one another. Our alumni go on to top universities in India and abroad, but more importantly, they go on to be thoughtful citizens.</p>
            <p>Whether your child is dipping their toes into Pre-KG or stepping into Grade 12, we hope you’ll find Ridgeview a place that feels like home — only with more books and a louder playground.</p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-50">
        <div className="container-lg grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <span className="eyebrow">Mission</span>
            <h3 className="h-display mt-4 text-3xl">To help every child discover what they are capable of</h3>
            <p className="mt-4 text-ink-600">We design learning that blends academic depth with creative expression, physical wellbeing and community responsibility — in a warm environment that treats children as whole humans.</p>
          </div>
          <div className="rounded-3xl bg-brand-700 p-8 text-white shadow-card">
            <span className="eyebrow bg-white/10 text-brand-100 border-white/20">Vision</span>
            <h3 className="h-display mt-4 text-3xl text-white">To be the school Gajularamaram families recommend first</h3>
            <p className="mt-4 text-brand-100">A school where character and competence grow together; where excellence is expected and kindness is non-negotiable.</p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lg">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Values</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">What we believe, in six words</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-ink-100 bg-white p-7 card-hover">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-50 text-accent-600"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 font-display text-xl font-semibold text-ink-900">{title}</h3>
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
              <span className="eyebrow">Leadership</span>
              <h2 className="h-display mt-5 text-4xl sm:text-5xl">The people behind Ridgeview</h2>
            </div>
            <Link href="/contact" className="btn-secondary self-start">Meet the team</Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {leaders.map((p) => (
              <article key={p.name} className="card-hover overflow-hidden rounded-3xl bg-white">
                <div className="relative aspect-[4/5]"><Image src={p.img} alt={p.name} fill sizes="(min-width:1024px) 300px, 100vw" className="object-cover" /></div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold text-ink-900">{p.name}</h3>
                  <p className="text-sm text-brand-700">{p.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
