export const siteUrl = 'https://dental-clinic-ten-plum.vercel.app';

export const clinicName = 'Dr Naeem Dental and Aesthetic Clinic';

export const clinicShortName = 'Dr Naeem Dental Clinic';

export const clinicDescription =
  'Dr Naeem Dental and Aesthetic Clinic in Digri, near Civil Hospital. General dentistry, teeth whitening, braces, implants, and emergency dental care. Open Saturday and Sunday, 10am to 5pm.';

export const pageTitle = 'Best Dentist in Digri | Dr Naeem Dental Clinic';

export const clinicPhone = '+92-312-3980694';

export const clinicPhoneDisplay = '+92 3123980694';

export const whatsappUrl = 'https://wa.me/923123980694';

export const mapsUrl = 'https://maps.app.goo.gl/cCDvCPzFiUAKTzdLA';

export const heroImage = {
  path: '/hero-dentist.jpg',
  width: 1024,
  height: 1536,
  alt: 'Dentist at Dr Naeem Dental and Aesthetic Clinic in Digri, near Civil Hospital',
} as const;

export const socialProfiles = [
  'https://www.facebook.com/naeem.jarwar.908',
  'https://www.instagram.com/naeem_jarwar2/',
  'https://www.linkedin.com/in/naeem-ullah-jarwar-92252b188/',
] as const;

const services = [
  {
    name: 'General Dentistry',
    description: 'Regular checkups, cleanings, and preventive care to keep your smile healthy.',
  },
  {
    name: 'Cosmetic Dentistry',
    description: 'Teeth whitening, veneers, and smile makeovers for a confident you.',
  },
  {
    name: 'Orthodontics',
    description: 'Braces and aligners to straighten teeth and correct bite issues.',
  },
  {
    name: 'Pediatric Dentistry',
    description: 'Gentle, child-friendly dental care for your little ones.',
  },
  {
    name: 'Emergency Dental Care',
    description: 'Urgent care for toothaches, broken teeth, and dental emergencies.',
  },
  {
    name: 'Dental Implants',
    description: 'Permanent tooth replacement solutions that look and feel natural.',
  },
] as const;

const reviews = [
  {
    name: 'Rehan Malik',
    treatment: 'RCT',
    quote:
      'My RCT was smooth and almost painless. Dr. Naeem explained everything clearly and my tooth feels perfect now.',
  },
  {
    name: 'Aqsa Leghari',
    treatment: 'Scaling and Polishing',
    quote:
      'Scaling and polishing went very well. My teeth look clean and fresh, and the care was gentle and professional.',
  },
  {
    name: 'Sahib Khanzada',
    treatment: 'Extraction',
    quote:
      'I was nervous about the extraction, but it was quick and comfortable. Pain was minimal and recovery was easy.',
  },
  {
    name: 'Saifullah Achakzai',
    treatment: 'Partial Denture',
    quote: 'My partial denture fits perfectly and looks natural. I can eat and smile with confidence again.',
  },
] as const;

export const clinicStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Dentist', 'MedicalClinic'],
      '@id': `${siteUrl}/#clinic`,
      name: clinicName,
      alternateName: clinicShortName,
      description: clinicDescription,
      url: siteUrl,
      telephone: clinicPhone,
      image: {
        '@type': 'ImageObject',
        url: `${siteUrl}${heroImage.path}`,
        width: heroImage.width,
        height: heroImage.height,
      },
      logo: `${siteUrl}${heroImage.path}`,
      priceRange: '$$',
      currenciesAccepted: 'PKR',
      hasMap: mapsUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Near Civil Hospital',
        addressLocality: 'Digri',
        addressRegion: 'Sindh',
        postalCode: '69330',
        addressCountry: 'PK',
      },
      areaServed: {
        '@type': 'City',
        name: 'Digri',
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: 'Sindh',
        },
      },
      medicalSpecialty: 'Dentistry',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'https://schema.org/Saturday',
          opens: '10:00',
          closes: '17:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'https://schema.org/Sunday',
          opens: '10:00',
          closes: '17:00',
        },
      ],
      sameAs: [...socialProfiles],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Dental services',
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'MedicalProcedure',
            name: service.name,
            description: service.description,
          },
        })),
      },
      review: reviews.map((review) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: review.name,
        },
        reviewBody: review.quote,
        name: review.treatment,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1',
        },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: clinicName,
      description: clinicDescription,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#clinic` },
    },
  ],
};

export const homePageStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${siteUrl}/#webpage`,
  url: `${siteUrl}/`,
  name: pageTitle,
  description: clinicDescription,
  inLanguage: 'en',
  isPartOf: { '@id': `${siteUrl}/#website` },
  about: { '@id': `${siteUrl}/#clinic` },
  primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${siteUrl}${heroImage.path}`,
  },
};

export const publicPaths = [
  '/',
  '/about/',
  '/services/',
  '/contact/',
] as const;
