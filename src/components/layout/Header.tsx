'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/utils';
import { WHATSAPP_MESSAGE } from '@/lib/constants';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, WHATSAPP_MESSAGE);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-card' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 rounded"
            aria-label={`${SITE_CONFIG.name} — Beranda`}
          >
            <Image
              src="/logo/logo-full-color.svg"
              alt={SITE_CONFIG.name}
              width={260}
              height={68}
              className="h-9 w-auto md:h-10"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-small font-medium text-gray-600 hover:text-navy-700 relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-0.5 after:bg-navy-700 after:transition-all after:duration-200 hover:after:w-full transition-colors duration-150 cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-small font-semibold text-navy-700 border border-navy-300 rounded-xl hover:bg-navy-50 hover:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all duration-200 cursor-pointer"
            >
              WhatsApp
            </a>
            <a
              href="#konsultasi"
              className="inline-flex items-center justify-center px-5 py-2.5 text-small font-semibold bg-navy-700 text-white rounded-xl hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer"
            >
              Diskusi Gratis
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-gray-700 hover:text-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 rounded cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-white border-t border-gray-100 shadow-card-lg"
        >
          <Container>
            <nav className="flex flex-col py-4 gap-1" aria-label="Navigasi mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-3 text-body font-medium text-gray-700 hover:text-navy-700 hover:bg-navy-50 rounded-xl transition-colors duration-150 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-gray-100 flex flex-col gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-3 text-body font-semibold text-navy-700 border border-navy-300 rounded-xl hover:bg-navy-50 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all duration-200 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  WhatsApp Kami
                </a>
                <a
                  href="#konsultasi"
                  className="flex items-center justify-center px-6 py-3 text-body font-semibold bg-navy-700 text-white rounded-xl hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card transition-all duration-200 cursor-pointer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Jadwalkan Diskusi Gratis
                </a>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
