import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';
import { Beaker, BookOpen, Brush, Calculator, Cpu, Globe, Languages, Music } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Academics — CBSE Curriculum, STEM, Arts | Ridgeview',
  description: 'Explore Ridgeview’s CBSE-aligned K–12 curriculum with specialist programmes in STEM, languages, arts, sports and global learning.',
  alternates: { canonical: '/academics' }
};

const stages = [
  { grade: 'Pre-Primary', range: 'Ages 3–5', highlights: ['Play-led learning centres', 'Phonics & Jolly Grammar', 'Motor & sensory development', 'Circle time & values'], image: IMAGES.graduation2 },
  { grade: 'Primary', range: 'Grade 1–5', highlights: ['Thematic IPC-inspired units', 'Daily reading studios', 'Math labs & Vedic math', 'Swim & skating electives'], image: IMAGES.classroom2 },
  { grade: 'Middle School', range: 'Grade 6–8', highlights: ['Project-based STEM', 'Second & third languages', 'Student-led conferences', 'Robotics & AI Club'], image: IMAGES.scienceLab },
  { grade: 'Senior School', range: 'Grade 9–12', highlights: ['CBSE Board preparation', 'Career & college counselling', 'Science, Commerce & Humanities streams', 'Olympiads & competitive prep'], image: IMAGES.library1 }
];

const subjects = [
  { icon: Calculator, title: 'Mathematics', desc: 'Problem-first approach with hands-on manipulatives, math journals and real-world modelling.' },
  { icon: Beaker, title: 'Sciences', desc: 'Inquiry labs from Grade 3. Physics, Chemistry and Biology taught by specialist educators.' },
  { icon: BookOpen, title: 'English & Literature', desc: 'Reading-rich classrooms, book clubs, Oxford readers and a school newspaper.' },
  { icon: Languages, title: 'Languages', desc: 'Hindi, Telugu, Sanskrit and French — taught with immersion and cultural storytelling.' },
  { icon: Globe, title: 'Humanities', desc: 'History, Geography, Civics and Economics with field trips, MUNs and debates.' },
  { icon: Cpu, title: 'Technology', desc: 'Coding from Grade 3, Scratch to Python to AI literacy by Senior School.' },
  { icon: Brush, title: 'Visual Arts', desc: 'Dedicated studios for drawing, clay, printmaking and digital art.' },
  { icon: Music, title: 'Performing Arts', desc: 'Western & Indian music, dance, theatre with annual productions.' }
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero eyebrow="Academics" title="A rigorous, joyful curriculum for every age" description="Our CBSE-aligned programme is enriched with international best practices, specialist teachers and meaningful assessments." image={IMAGES.scienceLab} breadcrumbs={[{ label: 'Academics' }]} />

      <section className="section-pad">
        <div className="container-lg">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">The Learning Journey</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">Four stages, one thoughtful arc</h2>
            <p className="mt-4 text-ink-600">Our curriculum grows with your child — shifting from play to projects, exploration to expertise.</p>
          </div>
          <div className="mt-14 space-y-10">
            {stages.map((s, i) => (
              <article key={s.grade} className="grid items-center gap-8 rounded-3xl border border-ink-100 bg-white p-6 md:p-10 lg:grid-cols-12">
                <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <Image src={s.image} alt={s.grade} fill sizes="(min-width:1024px) 460px, 100vw" className="object-cover" />
                </div>
                <div className="lg:col-span-7">
                  <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-brand-800">{s.range}</span>
                  <h3 className="h-display mt-3 text-3xl">{s.grade}</h3>
                  <ul className="mt-5 grid gap-2.5 text-sm text-ink-700 sm:grid-cols-2">
                    {s.highlights.map((h) => <li key={h} className="flex items-start gap-2"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent-400" />{h}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-50">
        <div className="container-lg">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Subjects</span>
            <h2 className="h-display mt-5 text-4xl sm:text-5xl">Every subject taught by specialists</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {subjects.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-3xl border border-ink-100 bg-white p-6 card-hover">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink-900">{title}</h3>
                <p className="mt-2 text-sm text-ink-600">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center"><Link href="/admissions" className="btn-primary">Apply for 2025–26</Link></div>
        </div>
      </section>

      <CTA />
    </>
  );
}
