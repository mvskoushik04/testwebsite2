export const SITE = {
  name: 'Ridgeview International School',
  shortName: 'Ridgeview',
  tagline: 'Shaping curious minds, courageous hearts',
  description:
    'Ridgeview International School in Gajularamaram, Hyderabad is a top CBSE-affiliated K–12 international school offering holistic, future-ready education with world-class academics, sports and the arts.',
  url: 'https://ridgeviewschool.edu.in',
  locale: 'en_IN',
  email: 'admissions@ridgeviewschool.edu.in',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  address: {
    street: 'Plot No. 42, Ridgeview Avenue',
    locality: 'Gajularamaram',
    city: 'Hyderabad',
    region: 'Telangana',
    postalCode: '500055',
    country: 'India'
  },
  socials: {
    facebook: '/',
    instagram: '/',
    youtube: '/',
    linkedin: '/',
    twitter: '/'
  },
  keywords: [
    'best school in Gajularamaram',
    'top CBSE school Hyderabad',
    'international school Gajularamaram',
    'Ridgeview International School',
    'admissions Hyderabad 2025-26',
    'K-12 school Gajularamaram',
    'play school Gajularamaram',
    'best primary school Gajularamaram',
    'secondary school Hyderabad',
    'CBSE schools near Gajularamaram'
  ],
  googleForm: {
    // ✅ CORRECT - Only the URL string, no iframe wrapper
    embedUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfdeLIEhny3BcVhhOLubxZaOsLVZGpvHVPcLTwr5r-OPTuVwA/viewform?embedded=true',
    // Keep these for backward compatibility
    actionUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfdeLIEhny3BcVhhOLubxZaOsLVZGpvHVPcLTwr5r-OPTuVwA/formResponse',
    fields: {
      name: 'entry.111111111',
      email: 'entry.222222222',
      phone: 'entry.333333333',
      grade: 'entry.444444444',
      message: 'entry.555555555'
    }
  }
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Campus Life', href: '/campus-life' },
  { label: 'News & Events', href: '/news' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' }
];

export const IMAGES = {
  heroClassroom: 'https://images.unsplash.com/photo-1573894998033-c0cef4ed722b?auto=format&fit=crop&w=2000&q=80',
  classroom2: 'https://images.unsplash.com/photo-1573894999291-f440466112cc?auto=format&fit=crop&w=1600&q=80',
  campusBuilding1: 'https://images.pexels.com/photos/30945258/pexels-photo-30945258.jpeg?auto=compress&cs=tinysrgb&w=1600',
  campusBuilding2: 'https://images.unsplash.com/photo-1774600787271-86f8f714c410?auto=format&fit=crop&w=1600&q=80',
  scienceLab: 'https://images.unsplash.com/photo-1758685734030-a31d96462eec?auto=format&fit=crop&w=1600&q=80',
  scienceLab2: 'https://images.pexels.com/photos/5427819/pexels-photo-5427819.jpeg?auto=compress&cs=tinysrgb&w=1600',
  library1: 'https://images.pexels.com/photos/8499550/pexels-photo-8499550.jpeg?auto=compress&cs=tinysrgb&w=1600',
  library2: 'https://images.pexels.com/photos/8500306/pexels-photo-8500306.jpeg?auto=compress&cs=tinysrgb&w=1600',
  sports1: 'https://images.unsplash.com/photo-1609422644211-a85c36ee36a7?auto=format&fit=crop&w=1600&q=80',
  sports2: 'https://images.pexels.com/photos/8337502/pexels-photo-8337502.jpeg?auto=compress&cs=tinysrgb&w=1600',
  graduation1: 'https://images.unsplash.com/photo-1686213011371-2aff28a08f16?auto=format&fit=crop&w=1600&q=80',
  graduation2: 'https://images.pexels.com/photos/32189784/pexels-photo-32189784.jpeg?auto=compress&cs=tinysrgb&w=1600'
};