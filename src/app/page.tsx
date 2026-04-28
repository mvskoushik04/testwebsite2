import Hero from '@/components/Hero';
import { AboutPreview, Pillars, Programs } from '@/components/HomeSections';
import { CampusHighlights, Events, Testimonials, CTA } from '@/components/MoreSections';
import PopupModal from '@/components/PopupModal'; // Add this import

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Pillars />
      <Programs />
      <CampusHighlights />
      <Events />
      <Testimonials />
      <CTA />
      
      {/* Add the popup component - it will appear automatically */}
      <PopupModal 
        imageSrc="/images/popup.jpeg"  // Change this to your actual PNG path
        delay={2}  // Shows after 2 seconds
        showOncePerSession={true}  // Only shows once per browser session
      />
    </>
  );
}