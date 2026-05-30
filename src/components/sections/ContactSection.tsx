'use client';

import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import Container from '@/components/ui/Container';
import { SITE_CONFIG } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

export default function ContactSection() {
  return (
    <section id="kontak" aria-labelledby="contact-heading" className="bg-white section-padding">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12"
        >
          <p className="section-label">Kontak</p>
          <h2 id="contact-heading" className="text-h1 text-navy-900">
            Temukan Kami
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <ul className="flex flex-col gap-4">
              <motion.li
                variants={staggerItem}
                className="bg-gray-50 rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-navy-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-small font-semibold text-navy-900 mb-0.5">Alamat</p>
                  <p className="text-body text-gray-600 leading-relaxed">{SITE_CONFIG.address}</p>
                </div>
              </motion.li>

              <motion.li
                variants={staggerItem}
                className="bg-gray-50 rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-navy-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-small font-semibold text-navy-900 mb-0.5">Telepon</p>
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/\D/g, '')}`}
                    className="text-body text-navy-700 hover:text-navy-900 font-medium transition-colors duration-150"
                  >
                    {SITE_CONFIG.phone}
                  </a>
                </div>
              </motion.li>

              <motion.li
                variants={staggerItem}
                className="bg-gray-50 rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-navy-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-small font-semibold text-navy-900 mb-0.5">Email</p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-body text-navy-700 hover:text-navy-900 font-medium transition-colors duration-150"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </motion.li>

              <motion.li
                variants={staggerItem}
                className="bg-gray-50 rounded-xl p-5 flex items-start gap-4"
              >
                <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-navy-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-small font-semibold text-navy-900 mb-0.5">Jam Operasional</p>
                  <p className="text-body text-gray-600">{SITE_CONFIG.operationalHours}</p>
                </div>
              </motion.li>
            </ul>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Langkah Maju Konsultan"
                className="bg-gray-50 border border-gray-100 rounded-xl inline-flex items-center gap-2 px-4 py-2.5 text-small font-medium text-gray-600 hover:text-navy-700 hover:border-navy-200 transition-all duration-150"
              >
                <LinkedInIcon className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Langkah Maju Konsultan"
                className="bg-gray-50 border border-gray-100 rounded-xl inline-flex items-center gap-2 px-4 py-2.5 text-small font-medium text-gray-600 hover:text-navy-700 hover:border-navy-200 transition-all duration-150"
              >
                <InstagramIcon className="w-4 h-4" aria-hidden="true" />
                Instagram
              </a>
            </div>
          </motion.div>

          {/* Google Maps embed */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-xl overflow-hidden border border-gray-200 h-72 lg:h-auto bg-gray-50 shadow-card"
          >
            <iframe
              title="Lokasi Langkah Maju Konsultan di Surabaya"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.5!2d112.7378!3d-7.2575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMTUnMjcuMCJTIDExMsKwNDQnMTYuMSJF!5e0!3m2!1sid!2sid!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '288px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
