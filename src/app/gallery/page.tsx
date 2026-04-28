import type { Metadata } from 'next';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import { CTA } from '@/components/MoreSections';
import { IMAGES } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Gallery — Life at Ridgeview International School',
  description: 'A visual journey through classrooms, labs, sports grounds and celebrations at Ridgeview International School, Gajularamaram.',
  alternates: { canonical: '/gallery' }
};

const items = [
  { src: IMAGES.heroClassroom, span: 'lg:col-span-2 lg:row-span-2', alt: 'Students engaged in classroom' },
  { src: IMAGES.library1, span: '', alt: 'Reading in the school library' },
  { src: IMAGES.scienceLab, span: '', alt: 'Science lab experiment' },
  { src: IMAGES.sports1, span: 'lg:col-span-2', alt: 'Sports ground' },
  { src: IMAGES.graduation2, span: '', alt: 'Kindergarten moments' },
  { src: IMAGES.campusBuilding1, span: '', alt: 'Campus building' },
  { src: IMAGES.classroom2, span: '', alt: 'Primary classroom' },
  { src: IMAGES.library2, span: '', alt: 'Reading buddies' },
  { src: IMAGES.scienceLab2, span: 'lg:col-span-2', alt: 'Chemistry lab' },
  { src: IMAGES.sports2, span: '', alt: 'Field sports' },
  { src: IMAGES.graduation1, span: '', alt: 'Graduation celebration' },
  { src: IMAGES.campusBuilding2, span: 'lg:col-span-2', alt: 'Modern architecture of the campus' }
];

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Everyday beauty of school life" description="Photographs from assemblies, labs, playgrounds and quiet study corners." image={IMAGES.library2} breadcrumbs={[{ label: 'Gallery' }]} />

      <section className="section-pad">
        <div className="container-lg">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {items.map((it, i) => (
              <figure key={i} className={`relative aspect-square overflow-hidden rounded-2xl ${it.span}`}>
                <Image src={it.src} alt={it.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
