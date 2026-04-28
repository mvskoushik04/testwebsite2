import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';
import { CheckCircle2, FileText, CalendarDays, Phone, MapPin, CreditCard } from 'lucide-react';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Admissions 2025–26 — Ridgeview International School, Gajularamaram',
  description: 'Apply for admission to Ridgeview International School in Gajularamaram, Hyderabad. Simple 4-step process for Pre-KG to Grade 12.',
  alternates: { canonical: '/admissions' }
};

const steps = [
  { t: 'Enquire', d: 'Submit a short online enquiry form or visit our campus.' },
  { t: 'Apply', d: 'Fill the admission application and pay a nominal registration fee.' },
  { t: 'Interact', d: 'An age-appropriate interaction for the child and a parent meeting.' },
  { t: 'Enrol', d: 'Receive the admission offer and complete enrolment formalities.' }
];

const fees = [
  { stage: 'Pre-Primary', tuition: '₹ 92,000 / yr', registration: '₹ 1,500', transport: '₹ 14,000 – 22,000' },
  { stage: 'Primary (1–5)', tuition: '₹ 1,05,000 / yr', registration: '₹ 1,500', transport: '₹ 14,000 – 22,000' },
  { stage: 'Middle (6–8)', tuition: '₹ 1,18,000 / yr', registration: '₹ 2,000', transport: '₹ 14,000 – 22,000' },
  { stage: 'Senior (9–12)', tuition: '₹ 1,34,000 / yr', registration: '₹ 2,000', transport: '₹ 14,000 – 22,000' }
];

const dates = [
  { d: 'Nov 15', t: 'Applications open (2025–26)' },
  { d: 'Jan 20', t: 'Phase 1 interactions begin' },
  { d: 'Feb 28', t: 'Phase 1 offers released' },
  { d: 'Mar 10', t: 'Enrolment window opens' }
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero eyebrow="Admissions 2025–26" title="A simple, transparent admissions journey" description="We keep the process warm and respectful. Here’s everything you need to apply with confidence." image={IMAGES.graduation2} breadcrumbs={[{ label: 'Admissions' }]} />

      <section className="section-pad">
        <div className="container-lg grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Process</span>
            <h2 className="h-display mt-5 text-4xl">Four friendly steps</h2>
            <p className="mt-4 text-ink-600">We believe admissions should feel like a conversation, not a test. Our team will guide your family through each step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Start your enquiry</Link>
              <a href={SITE.phoneHref} className="btn-secondary"><Phone className="h-4 w-4" /> Talk to admissions</a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="grid gap-5 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.t} className="relative rounded-3xl border border-ink-100 bg-white p-6 card-hover">
                  <span className="absolute -top-3 left-6 inline-flex h-7 w-7 items-center justify-center rounded-full bg-accent-400 font-display text-sm font-semibold text-ink-900">{i + 1}</span>
                  <h3 className="font-display text-xl font-semibold text-ink-900">{s.t}</h3>
                  <p className="mt-2 text-sm text-ink-600">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink-50">
        <div className="container-lg grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow"><CreditCard className="h-3.5 w-3.5" /> Fee Structure</span>
            <h2 className="h-display mt-5 text-4xl">Transparent, value-led fees</h2>
            <p className="mt-3 text-ink-600">Fees below are indicative for 2025–26. Termly plans are available. Siblings receive a 5% concession.</p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-ink-100 bg-white">
              <table className="w-full text-sm">
                <thead className="bg-brand-50 text-left text-brand-800">
                  <tr><th className="px-5 py-3 font-semibold">Stage</th><th className="px-5 py-3 font-semibold">Tuition</th><th className="px-5 py-3 font-semibold">Registration</th><th className="px-5 py-3 font-semibold">Transport</th></tr>
                </thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.stage} className="border-t border-ink-100"><td className="px-5 py-3 font-semibold text-ink-900">{f.stage}</td><td className="px-5 py-3 text-ink-700">{f.tuition}</td><td className="px-5 py-3 text-ink-700">{f.registration}</td><td className="px-5 py-3 text-ink-700">{f.transport}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="lg:col-span-5">
            <span className="eyebrow"><CalendarDays className="h-3.5 w-3.5" /> Key Dates</span>
            <h3 className="h-display mt-5 text-3xl">Admission calendar</h3>
            <ul className="mt-6 space-y-4">
              {dates.map((d) => (
                <li key={d.t} className="flex items-center justify-between rounded-2xl border border-ink-100 bg-white px-5 py-4">
                  <span className="font-display text-lg font-semibold text-brand-700">{d.d}</span>
                  <span className="text-sm text-ink-700">{d.t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-lg grid gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow"><FileText className="h-3.5 w-3.5" /> Documents</span>
            <h2 className="h-display mt-5 text-4xl">What you’ll need to apply</h2>
            <ul className="mt-6 space-y-3 text-sm text-ink-700">
              {['Completed online application','Birth certificate (for Pre-KG – Grade 1)','Latest school report (for Grade 2 onwards)','Transfer certificate (if applicable)','Parent & student Aadhaar copy','Two passport-size photographs'].map((x) => <li key={x} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-600" />{x}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand-50 p-8">
            <span className="eyebrow"><MapPin className="h-3.5 w-3.5" /> Visit Us</span>
            <h3 className="h-display mt-5 text-3xl">Stop by for a cup of chai</h3>
            <p className="mt-3 text-ink-700">Our admissions office is open Monday–Saturday, 9:00 AM to 4:00 PM. Walk in or book a guided tour.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Book a tour</Link>
              <a href={SITE.phoneHref} className="btn-secondary">Call admissions</a>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
