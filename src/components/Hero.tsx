import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, PlayCircle, Sparkles, Shield, Trophy, Users } from 'lucide-react';
import { IMAGES } from '@/lib/site';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-pattern opacity-60" />
      <div className="container-lg grid items-center gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="eyebrow"><Sparkles className="h-3.5 w-3.5" /> Admissions Open • 2025–26</span>
          <h1 className="h-display mt-6 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            A school where <span className="italic text-brand-700">curiosity</span> meets <span className="italic text-accent-500">courage</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-600">
            Ridgeview International School in Gajularamaram, Hyderabad blends rigorous academics with the arts, sports and real-world learning — guiding children from Pre-KG to Grade 12 to become confident, compassionate leaders.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/admissions" className="btn-primary">Start Admission<ArrowRight className="h-4 w-4" /></Link>
            <Link href="/about" className="btn-secondary"><PlayCircle className="h-4 w-4" /> Take a Virtual Tour</Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6">
            {[
              { icon: Trophy, k: '16+', v: 'Years of excellence' },
              { icon: Users, k: '2,400', v: 'Students & alumni' },
              { icon: Shield, k: '98%', v: 'Board pass rate' }
            ].map(({ icon: Icon, k, v }) => (
              <div key={v}>
                <Icon className="h-5 w-5 text-brand-700" />
                <dt className="mt-2 font-display text-2xl font-semibold text-ink-900">{k}</dt>
                <dd className="text-xs text-ink-500">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] shadow-soft">
            <Image src={IMAGES.heroClassroom} alt="Students engaged in a bright Ridgeview classroom" fill sizes="(min-width:1024px) 560px, 100vw" priority className="object-cover animate-slow-zoom" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/70 to-transparent" />
            <div className="absolute left-5 right-5 bottom-5 flex items-center justify-between rounded-2xl bg-white/95 p-4 shadow-soft backdrop-blur">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-widest text-brand-700">CBSE • K–12</p>
                <p className="font-display text-base font-semibold text-ink-900">Future-ready learning in Gajularamaram</p>
              </div>
              <Link href="/academics" className="grid h-10 w-10 place-items-center rounded-full bg-brand-700 text-white transition hover:bg-brand-800"><ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
          <div className="absolute -left-6 -top-6 hidden rotate-[-6deg] rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink-100 md:block">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-accent-600">Now enrolling</p>
            <p className="font-display text-sm font-semibold text-ink-900">Pre-KG • KG • Grade 1</p>
          </div>
          <div className="absolute -right-4 top-1/3 hidden rotate-[4deg] rounded-2xl bg-brand-700 p-4 text-white shadow-soft md:block">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-brand-200">Avg. class size</p>
            <p className="font-display text-2xl font-semibold">22 students</p>
          </div>
        </div>
      </div>
    </section>
  );
}
