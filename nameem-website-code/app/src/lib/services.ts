export type DentalService = {
  slug: string;
  name: string;
  summary: string;
  metaTitle: string;
  description: string;
  paragraphs: readonly string[];
  includes: readonly string[];
};

export const services = [
  {
    slug: 'general-dentistry',
    name: 'General Dentistry',
    summary: 'Regular checkups, cleanings, and preventive care to keep your smile healthy.',
    metaTitle: 'General Dentistry in Digri',
    description:
      'Checkups, scaling, fillings, root canals, and extractions at Dr Naeem Dental and Aesthetic Clinic near Civil Hospital, Digri. Open Saturday and Sunday, 10am to 5pm.',
    paragraphs: [
      'General dentistry at Dr Naeem Dental and Aesthetic Clinic covers the care most families in Digri need: a checkup, a cleaning, and a clear plan before a small problem becomes an emergency.',
      'Patients visit for scaling and polishing, fillings, root canal treatment, extractions, and partial dentures. Dr. Naeem explains the tooth, the options, and what recovery usually feels like before treatment starts.',
      'The clinic is near Civil Hospital and is open Saturday and Sunday, 10am to 5pm. Call or WhatsApp to ask which visit fits a toothache, a loose denture, or a routine cleaning.',
    ],
    includes: [
      'Dental checkups and oral exams',
      'Scaling and polishing',
      'Fillings',
      'Root canal treatment',
      'Extractions',
      'Partial dentures',
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    summary: 'Teeth whitening, veneers, and smile makeovers for a confident you.',
    metaTitle: 'Teeth Whitening in Digri',
    description:
      'Teeth whitening, veneers, and smile makeovers in Digri at Dr Naeem Dental and Aesthetic Clinic, near Civil Hospital. Weekend appointments, Saturday and Sunday.',
    paragraphs: [
      'Cosmetic visits start with the health of the tooth. Whitening and veneers are planned only after Dr. Naeem has looked at stains, chips, and the bite.',
      'Teeth whitening is the usual first step for patients who want a brighter smile without changing the shape of their teeth. Veneers are discussed when a tooth is chipped, uneven, or still dark after cleaning.',
      'The clinic sees cosmetic patients on Saturday and Sunday, 10am to 5pm, near Civil Hospital in Digri. Bring any older dental photos or notes if you already started treatment somewhere else.',
    ],
    includes: [
      'Teeth whitening',
      'Veneers',
      'Smile makeovers',
      'Stain and chip assessment before treatment',
    ],
  },
  {
    slug: 'orthodontics',
    name: 'Orthodontics',
    summary: 'Braces and aligners to straighten teeth and correct bite issues.',
    metaTitle: 'Braces and Aligners in Digri',
    description:
      'Braces and aligners at Dr Naeem Dental and Aesthetic Clinic in Digri. Bite and crowding visits near Civil Hospital, Saturday and Sunday, 10am to 5pm.',
    paragraphs: [
      'Orthodontic visits in Digri are for crowded teeth, gaps, and bites that do not meet comfortably. Dr. Naeem looks at how the teeth sit before talking about braces or aligners.',
      'Braces stay on the teeth and are adjusted over later visits. Aligners are a removable option for patients who can wear them as directed. The right choice depends on the crowding, not on a package name.',
      'Reviews happen at the clinic near Civil Hospital while it is open, Saturday and Sunday from 10am to 5pm. A first visit is a look at the teeth and a discussion of how many review appointments to expect.',
    ],
    includes: [
      'Crowding and gap assessment',
      'Braces',
      'Aligners',
      'Bite review',
    ],
  },
  {
    slug: 'pediatric-dentistry',
    name: 'Pediatric Dentistry',
    summary: 'Gentle, child-friendly dental care for your little ones.',
    metaTitle: 'Children’s Dentist in Digri',
    description:
      'Gentle dental visits for children in Digri at Dr Naeem Dental and Aesthetic Clinic, near Civil Hospital. Checkups and toothache care on Saturday and Sunday.',
    paragraphs: [
      'Children are seen in the same clinic, with time to explain the chair, the mirror, and what the visit is for. The aim of a first visit is a calm checkup, not a rushed procedure.',
      'Parents bring children for checkups, cleaning, and toothaches. If a tooth needs treatment, Dr. Naeem tells the parent what will happen and whether it can be done the same day.',
      'The clinic is near Civil Hospital in Digri and is open Saturday and Sunday, 10am to 5pm. Weekend hours are the ones to book for school-age children.',
    ],
    includes: [
      'First dental visits',
      'Checkups and cleaning for children',
      'Toothache visits',
      'Parent present during the explanation',
    ],
  },
  {
    slug: 'emergency-dental-care',
    name: 'Emergency Dental Care',
    summary: 'Urgent care for toothaches, broken teeth, and dental emergencies.',
    metaTitle: 'Emergency Dentist in Digri',
    description:
      'Urgent toothache and broken-tooth visits in Digri, Saturday and Sunday, 10am to 5pm, at Dr Naeem Dental and Aesthetic Clinic near Civil Hospital.',
    paragraphs: [
      'Emergency visits are for pain, swelling, a broken tooth, or a tooth that has been knocked. The clinic is not open overnight or on Monday to Friday.',
      'On Saturday and Sunday, from 10am to 5pm, call or WhatsApp before you travel. Say when the pain started and whether the tooth is broken, so the visit can be planned around patients already booked.',
      'The clinic is near Civil Hospital in Digri. If bleeding will not stop or the face is swelling quickly, go to the hospital emergency department first, then arrange dental follow-up during clinic hours.',
    ],
    includes: [
      'Toothache visits during open hours',
      'Broken teeth',
      'Same-day urgent visits on Saturday and Sunday when a slot is free',
    ],
  },
  {
    slug: 'dental-implants',
    name: 'Dental Implants',
    summary: 'Permanent tooth replacement solutions that look and feel natural.',
    metaTitle: 'Dental Implants in Digri',
    description:
      'Dental implant consultations in Digri with Dr. Naeem, who completed C-Implant training. Clinic near Civil Hospital, open Saturday and Sunday, 10am to 5pm.',
    paragraphs: [
      'A dental implant replaces a missing tooth with a fixture in the jaw and a tooth on top. It is a planned treatment, not a same-day cosmetic visit, and it depends on the bone and the health of the gums.',
      'Dr. Naeem completed a Dental Implantology (C-Implant) course with HealthCure at Bhitai Dental College. The Digri consultation is where he checks the gap, talks through the stages, and says if an implant is suitable.',
      'Consultations are at Dr Naeem Dental and Aesthetic Clinic, near Civil Hospital, on Saturday and Sunday, 10am to 5pm. Bring any older X-rays if you have them.',
    ],
    includes: [
      'Missing-tooth consultation',
      'Implant suitability check',
      'Discussion of treatment stages',
      'Review of existing X-rays',
    ],
  },
] as const satisfies readonly DentalService[];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export const servicePaths = services.map((service) => `/services/${service.slug}/`);
