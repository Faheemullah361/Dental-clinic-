import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import PageShell from '@/components/page-shell';
import JsonLd from '@/components/json-ld';
import { pageMetadata } from '@/lib/metadata';
import { clinicName, siteUrl } from '@/lib/seo';

const description =
  'Dr. Naeem’s training and the Digri clinic near Civil Hospital. House job in Mirpurkhas, clinical work in Talagang, and MSc Oral and Maxillofacial Surgery at LUMHS Jamshoro.';

export const metadata: Metadata = pageMetadata({
  title: 'About Dr Naeem',
  description,
  path: '/about/',
});

const experience = [
  '4-month internship at DHQ Hospital, Mirpurkhas.',
  '1-year house job at Bhitai Dental and Medical Hospital, Mirpurkhas.',
  '1-year clinical experience at Huzaifa Dental Care, Talagang.',
  '1-year clinical experience during MSc Oral and Maxillofacial Surgery at LUMHS, Jamshoro.',
];

const courses = [
  ['Master Class on Parotid Surgery & Facial Nerve Preservation', 'LUMHS, Hyderabad (6th International Dental Conference)', '05 Jan 2026'],
  ['Orbital Floor Reconstruction Skill Lab', 'LUMHS, Jamshoro', '24 Dec 2025'],
  ['Primary Surgical Skills Course', 'Bhitai Dental and Medical College', '31 May 2023'],
  ['Basic Life Support (BLS)', 'Bhitai Dental and Medical College', '24 Oct 2023'],
  ['Clinical Dentistry (3 Months Hands-on)', 'Naeem and Almas Dental Clinics and School', 'Dec 2022 – Mar 2023'],
  ['Dental Implantology (C-Implant)', 'HealthCure, held at Bhitai Dental College', 'Completed during training'],
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: `${siteUrl}/about/`,
  name: `About ${clinicName}`,
  description,
  about: { '@id': `${siteUrl}/#clinic` },
  isPartOf: { '@id': `${siteUrl}/#website` },
};

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={structuredData} />
      <main className="bg-white px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <article className="max-w-3xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-wider text-dental-blue">About Us</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-dental-dark mt-3">
            Dr. Naeem, dentist in Digri
          </h1>
          <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
            <p>
              Dr Naeem Dental and Aesthetic Clinic is near Civil Hospital in Digri. Dr. Naeem sees
              patients for general dentistry, whitening, braces, implants, and children&apos;s visits.
              The clinic is open Saturday and Sunday, 10am to 5pm.
            </p>
            <p>
              His clinical time adds up to a little over three years: a house job and internship in
              Mirpurkhas, a year in Talagang, and a year at LUMHS Jamshoro during his MSc in Oral and
              Maxillofacial Surgery. That is the experience behind the chair, not a larger team claim.
            </p>
          </div>

          <h2 className="font-display text-2xl font-semibold text-dental-dark mt-10">Clinical experience</h2>
          <ul className="mt-4 space-y-3">
            {experience.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-dental-green mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-display text-2xl font-semibold text-dental-dark mt-10">
            Courses and skill labs
          </h2>
          <ul className="mt-4 space-y-4">
            {courses.map(([title, organizer, date]) => (
              <li key={title} className="rounded-2xl border border-dental-blue/10 bg-dental-light/40 p-4">
                <div className="font-medium text-dental-dark">{title}</div>
                <div className="text-sm text-gray-600 mt-1">{organizer}</div>
                <div className="text-sm text-dental-blue mt-1">{date}</div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/contact/"
              className="inline-flex rounded-full bg-dental-blue px-6 py-3 font-medium text-white"
            >
              Book a visit
            </Link>
            <Link href="/services/" className="inline-flex rounded-full border border-dental-blue px-6 py-3 font-medium text-dental-blue">
              View services
            </Link>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
