'use client';

import Link from 'next/link';
import { Facebook, Instagram, Linkedin, MapPin, Phone, Stethoscope } from 'lucide-react';
import { toast } from 'sonner';
import { services } from '@/lib/services';
import { clinicPhoneDisplay, mapsUrl, whatsappUrl } from '@/lib/seo';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about/' },
  { name: 'Services', href: '/services/' },
  { name: 'Testimonials', href: '/#testimonials' },
  { name: 'Contact', href: '/contact/' },
];

const socials = [
  { Icon: Facebook, label: 'Facebook', link: 'https://www.facebook.com/naeem.jarwar.908' },
  { Icon: Instagram, label: 'Instagram', link: 'https://www.instagram.com/naeem_jarwar2/' },
  { Icon: Linkedin, label: 'LinkedIn', link: 'https://www.linkedin.com/in/naeem-ullah-jarwar-92252b188/' },
];

export default function SiteFooter() {
  return (
    <footer className="bg-dental-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-dental-blue rounded-xl flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <span className="font-display font-semibold text-xl">
                Dr Naeem Dental <span className="text-dental-blue">and Aesthetic Clinic</span>
              </span>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              Dental clinic near Civil Hospital, Digri. Open Saturday and Sunday, 10am to 5pm.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-dental-blue transition-all duration-300 hover:-translate-y-1"
                >
                  <social.Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg mb-6">Quick Links</h2>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-dental-blue transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-dental-blue transition-all duration-300 group-hover:w-4" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg mb-6">Services</h2>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="text-gray-400 hover:text-dental-blue transition-colors duration-300 inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-dental-blue transition-all duration-300 group-hover:w-4" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display font-semibold text-lg mb-6">Contact Info</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-dental-blue mt-0.5" />
                <a href="tel:+923123980694" className="text-gray-400 hover:text-dental-blue transition-colors">
                  {clinicPhoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-dental-blue mt-0.5" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-dental-blue transition-colors"
                >
                  WhatsApp the clinic
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-dental-blue mt-0.5" />
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-dental-blue transition-colors"
                >
                  Near Civil Hospital, Digri
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">© 2026 Dr Naeem Dental and Aesthetic Clinic. All rights reserved.</p>
            <div className="flex gap-6 text-sm">
              <button
                type="button"
                className="text-gray-400 hover:text-dental-blue transition-colors"
                onClick={() => toast.success('Privacy policy coming soon!')}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                className="text-gray-400 hover:text-dental-blue transition-colors"
                onClick={() => toast.success('Terms of service coming soon!')}
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
