'use client';

import Container from '@/components/ui/Container';
import ConsultationForm from '@/components/features/ConsultationForm';
import { SITE_CONFIG } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/utils';
import { WHATSAPP_MESSAGE } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, viewportOnce } from '@/lib/animation';

export default function CTASection() {
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, WHATSAPP_MESSAGE);

  return (
    <section id="konsultasi" aria-labelledby="cta-heading" className="bg-navy-900 section-padding">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <p className="text-tiny text-amber-500 uppercase tracking-widest mb-3 font-semibold">
            Mulai Sekarang
          </p>
          <h2
            id="cta-heading"
            className="text-h1 md:text-[32px] md:leading-[40px] font-bold text-white mb-4"
          >
            Siap membangun tim yang lebih solid?
          </h2>
          <p className="text-lead text-navy-100">
            Mulai dengan diskusi awal gratis. Kami akan mendengarkan kebutuhan Anda dan memberikan
            rekomendasi yang paling sesuai.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-xl mx-auto"
        >
          <ConsultationForm variant="dark" />

          {/* WhatsApp alternative */}
          <p className="mt-6 text-center text-small text-navy-200">
            Atau{' '}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 font-semibold hover:text-amber-400 hover:underline focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-navy-900 rounded transition-colors duration-150 cursor-pointer"
            >
              langsung chat WhatsApp →
            </a>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
