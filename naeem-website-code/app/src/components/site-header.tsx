'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Stethoscope, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about/' },
  { name: 'Services', href: '/services/' },
  { name: 'Testimonials', href: '/#testimonials' },
  { name: 'Contact', href: '/contact/' },
];

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-3 backdrop-blur-xl bg-white/90 shadow-dental' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group" style={{ perspective: '500px' }}>
            <div className="w-10 h-10 bg-dental-blue rounded-xl flex items-center justify-center transform group-hover:rotate-y-12 transition-transform duration-300">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="font-display font-semibold text-xl text-dental-dark">
              Dr Naeem Dental <span className="text-dental-blue">and Aesthetic Clinic</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="relative text-sm font-medium text-gray-600 hover:text-dental-blue transition-colors duration-300 group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dental-blue transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              asChild
              className="bg-dental-blue hover:bg-dental-dark text-white px-6 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-dental-lg"
            >
              <Link href="/contact/">Book Appointment</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-dental-dark" />
            ) : (
              <Menu className="w-6 h-6 text-dental-dark" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-100 animate-slide-up">
            <nav aria-label="Mobile" className="flex flex-col gap-4 mt-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-600 hover:text-dental-blue transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="bg-dental-blue hover:bg-dental-dark text-white w-full mt-2">
                <Link href="/contact/" onClick={() => setIsMobileMenuOpen(false)}>
                  Book Appointment
                </Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
