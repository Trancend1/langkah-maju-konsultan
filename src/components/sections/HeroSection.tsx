'use client';

import Image from 'next/image';
import Container from '@/components/ui/Container';
import { SITE_CONFIG } from '@/lib/constants';
import { buildWhatsAppUrl } from '@/lib/utils';
import { WHATSAPP_MESSAGE } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, fadeIn } from '@/lib/animation';

export default function HeroSection() {
  const waUrl = buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, WHATSAPP_MESSAGE);

  return (
    <section
      id="hero"
      aria-label="Hero — SDM yang Kuat, Bisnis yang Tumbuh"
      className="pt-16 bg-white"
    >
      <Container>
        <div className="py-16 md:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14 items-center">
          {/* Text content */}
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="section-label"
            >
              Konsultan HR & Pengembangan SDM — Surabaya
            </motion.p>
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="text-display lg:text-display-lg text-navy-900 mb-6"
            >
              SDM yang Kuat,
              <br />
              Bisnis yang Tumbuh.
            </motion.h1>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
              className="text-lead text-gray-700 mb-8 max-w-xl"
            >
              Kami membantu perusahaan Anda membangun sistem HR yang efektif, terukur, dan
              berkelanjutan.
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <a
                href="#konsultasi"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-navy-700 text-white font-semibold text-body rounded-xl hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer"
              >
                Jadwalkan Diskusi Gratis
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-white text-navy-700 font-semibold text-body rounded-xl border border-navy-300 hover:bg-navy-50 hover:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 transition-all duration-200 cursor-pointer"
              >
                WhatsApp Kami
              </a>
            </motion.div>
          </div>

          {/* Hero image */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.35 }}
            className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-navy-50 shadow-card-lg"
          >
            <Image
              src="/images/hero/hero-team-meeting.webp"
              alt="Tim Langkah Maju Konsultan sedang berdiskusi di ruang meeting"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
