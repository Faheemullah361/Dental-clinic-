import App from '../App';
import JsonLd from '@/components/json-ld';
import { pageMetadata } from '@/lib/metadata';
import { clinicDescription, homePageStructuredData, pageTitle } from '@/lib/seo';

export const metadata = pageMetadata({
  title: pageTitle,
  absoluteTitle: pageTitle,
  description: clinicDescription,
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homePageStructuredData} />
      <App />
    </>
  );
}
