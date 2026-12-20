import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/sonner';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      {children}
      <SiteFooter />
      <Toaster />
    </div>
  );
}
