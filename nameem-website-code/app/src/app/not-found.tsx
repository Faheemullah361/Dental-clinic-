import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-lg text-center space-y-4">
        <p className="text-sm font-medium uppercase tracking-wider text-dental-blue">404</p>
        <h1 className="font-display text-4xl font-bold text-dental-dark">This page does not exist</h1>
        <p className="text-gray-600">
          The page you requested is not part of Dr Naeem Dental and Aesthetic Clinic. Go back to the
          Digri clinic homepage to book a visit.
        </p>
        <Link
          href="/"
          className="inline-flex rounded-full bg-dental-blue px-6 py-3 font-medium text-white"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
