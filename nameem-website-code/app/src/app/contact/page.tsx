import type { Metadata } from 'next';
import { Clock, MapPin, Phone } from 'lucide-react';
import AppointmentForm from '@/components/appointment-form';
import JsonLd from '@/components/json-ld';
import PageShell from '@/components/page-shell';
import { pageMetadata } from '@/lib/metadata';
import { clinicPhoneDisplay, mapsUrl, siteUrl, whatsappUrl } from '@/lib/seo';

const description =
  'Call, WhatsApp, or visit Dr Naeem Dental and Aesthetic Clinic near Civil Hospital, Digri. Open Saturday and Sunday, 10am to 5pm. Closed Monday to Friday.';

export const metadata: Metadata = pageMetadata({
  title: 'Contact and Appointments',
  description,
  path: '/contact/',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${siteUrl}/contact/`,
  name: 'Contact Dr Naeem Dental and Aesthetic Clinic',
  description,
  about: { '@id': `${siteUrl}/#clinic` },
};

export default function ContactPage() {
  return (
    <PageShell>
      <JsonLd data={structuredData} />
      <main className="bg-gradient-to-b from-white to-dental-light px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-wider text-dental-blue">Contact</p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-dental-dark mt-3">
              Book a visit in Digri
            </h1>
            <p className="mt-4 text-gray-600 leading-relaxed">{description}</p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 mt-12">
            <div className="lg:col-span-2 space-y-6">
              <a href="tel:+923123980694" className="block bg-white rounded-2xl p-6 shadow-dental">
                <Phone className="w-6 h-6 text-dental-blue" />
                <div className="mt-3 text-sm text-gray-500">Call</div>
                <div className="font-semibold text-dental-dark text-lg">{clinicPhoneDisplay}</div>
                <div className="text-sm text-gray-400">Sat–Sun 10am–5pm</div>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-2xl p-6 shadow-dental"
              >
                <Phone className="w-6 h-6 text-dental-blue" />
                <div className="mt-3 text-sm text-gray-500">WhatsApp</div>
                <div className="font-semibold text-dental-dark text-lg">{clinicPhoneDisplay}</div>
                <div className="text-sm text-gray-400">Appointment messages come here</div>
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white rounded-2xl p-6 shadow-dental"
              >
                <MapPin className="w-6 h-6 text-dental-blue" />
                <div className="mt-3 text-sm text-gray-500">Visit</div>
                <div className="font-semibold text-dental-dark text-lg">Near Civil Hospital, Digri</div>
                <div className="text-sm text-gray-400">Digri, Mirpur Khas, Sindh 69330</div>
              </a>
              <div className="bg-dental-blue rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6" />
                  <h2 className="font-semibold text-lg">Working hours</h2>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>10:00 AM – 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monday – Friday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
