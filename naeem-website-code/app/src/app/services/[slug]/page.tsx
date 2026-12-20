import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import JsonLd from '@/components/json-ld';
import PageShell from '@/components/page-shell';
import { pageMetadata } from '@/lib/metadata';
import { getService, services } from '@/lib/services';
import { clinicName, siteUrl } from '@/lib/seo';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return pageMetadata({
    title: service.metaTitle,
    description: service.description,
    path: `/services/${service.slug}/`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${siteUrl}/services/${service.slug}/`;
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        url,
        name: service.metaTitle,
        description: service.description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#clinic` },
      },
      {
        '@type': 'Service',
        name: service.name,
        serviceType: service.name,
        description: service.description,
        url,
        areaServed: { '@type': 'City', name: 'Digri' },
        provider: { '@id': `${siteUrl}/#clinic`, name: clinicName },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services/` },
          { '@type': 'ListItem', position: 3, name: service.name, item: url },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={structuredData} />
      <main className="bg-white px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <article className="max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
            <Link href="/" className="hover:text-dental-blue">
              Home
            </Link>
            <span aria-hidden="true"> / </span>
            <Link href="/services/" className="hover:text-dental-blue">
              Services
            </Link>
            <span aria-hidden="true"> / </span>
            <span className="text-dental-dark">{service.name}</span>
          </nav>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-dental-dark mt-4">
            {service.metaTitle}
          </h1>
          <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h2 className="font-display text-2xl font-semibold text-dental-dark mt-10">What this visit covers</h2>
          <ul className="mt-4 space-y-3">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-dental-green mt-0.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contact/" className="inline-flex rounded-full bg-dental-blue px-6 py-3 font-medium text-white">
              Book this visit
            </Link>
            <a href="tel:+923123980694" className="inline-flex rounded-full border border-dental-blue px-6 py-3 font-medium text-dental-blue">
              Call +92 3123980694
            </a>
          </div>
          <h2 className="font-display text-2xl font-semibold text-dental-dark mt-12">Other services</h2>
          <ul className="mt-4 space-y-2">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/services/${item.slug}/`} className="text-dental-blue font-medium hover:underline">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </article>
      </main>
    </PageShell>
  );
}
