import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/json-ld';
import PageShell from '@/components/page-shell';
import { pageMetadata } from '@/lib/metadata';
import { services } from '@/lib/services';
import { siteUrl } from '@/lib/seo';

const description =
  'Dental services in Digri: checkups, whitening, braces, children’s dentistry, urgent visits, and implants. Dr Naeem Dental and Aesthetic Clinic, near Civil Hospital.';

export const metadata: Metadata = pageMetadata({
  title: 'Dental Services in Digri',
  description,
  path: '/services/',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  url: `${siteUrl}/services/`,
  name: 'Dental services in Digri',
  description,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.name,
      url: `${siteUrl}/services/${service.slug}/`,
    })),
  },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <JsonLd data={structuredData} />
      <main className="bg-dental-secondary/40 px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium uppercase tracking-wider text-dental-blue">Services</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-dental-dark mt-3">
            Dental care in Digri
          </h1>
          <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed">{description}</p>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="bg-white rounded-2xl p-6 shadow-dental hover:shadow-dental-lg transition-shadow"
              >
                <h2 className="font-display text-2xl font-semibold text-dental-dark">{service.name}</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">{service.summary}</p>
                <span className="mt-4 inline-flex text-dental-blue font-medium">Read about this service</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}
