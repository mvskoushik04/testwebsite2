import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { IMAGES, SITE } from '@/lib/site';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us — Ridgeview International School, Gajularamaram',
  description: 'Get in touch with Ridgeview International School. Reach our admissions team, visit our campus in Gajularamaram, or send us a message online.',
  alternates: { canonical: '/contact' }
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Say hello — we'd love to meet you" description="Our team is happy to answer questions, plan a tour or walk you through admissions." image={IMAGES.campusBuilding1} breadcrumbs={[{ label: 'Contact' }]} />

      <section className="section-pad">
        <div className="container-lg grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">Reach us</span>
            <h2 className="h-display mt-5 text-4xl">Three easy ways to connect</h2>
            <div className="mt-8 space-y-5">
              {[
                { icon: MapPin, title: 'Campus Address', text: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}` },
                { icon: Phone, title: 'Admissions Helpline', text: SITE.phone, href: SITE.phoneHref },
                { icon: Mail, title: 'Email', text: SITE.email, href: `mailto:${SITE.email}` },
                { icon: Clock, title: 'Office Hours', text: 'Mon – Sat • 9:00 AM to 4:00 PM' }
              ].map(({ icon: Icon, title, text, href }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-white p-5">
                  <div className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-brand-50 text-brand-700"><Icon className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">{title}</p>
                    {href ? <a className="mt-1 block text-ink-900 hover:text-brand-700" href={href}>{text}</a> : <p className="mt-1 text-ink-900">{text}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 overflow-hidden rounded-3xl border border-ink-100">
              <iframe title="Ridgeview School Location" loading="lazy" className="h-64 w-full" src="https://www.google.com/maps?q=Gajularamaram,+Hyderabad&output=embed" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-ink-100 bg-white p-6 md:p-10">
              <span className="eyebrow">Enquire</span>
              <h2 className="h-display mt-5 text-3xl">Send us a message</h2>
              <p className="mt-2 text-sm text-ink-600">Our admissions team responds within one working day.</p>
              <div className="mt-6"><ContactForm /></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}