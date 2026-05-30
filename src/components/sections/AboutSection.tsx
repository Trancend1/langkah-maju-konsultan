'use client';

import Image from 'next/image';
import Container from '@/components/ui/Container';
import { FOUNDERS } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';

export default function AboutSection() {
  return (
    <section id="tentang" aria-labelledby="about-heading" className="bg-white section-padding">
      <Container>
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <p className="section-label">Tentang Kami</p>
          <h2 id="about-heading" className="text-h1 text-navy-900 mb-6">
            Tim yang Mendampingi Perusahaan Anda
          </h2>
          <div className="flex flex-col gap-5 text-body text-gray-700 leading-relaxed">
            <p className="text-lead text-gray-700">
              Langkah Maju Konsultan didirikan tahun 2019 oleh dua konsultan senior yang sebelumnya
              bertahun-tahun bekerja di perusahaan multinasional. Kami memahami bagaimana sistem HR
              yang baik bekerja di skala besar, dan bagaimana mengadaptasinya agar pas dengan
              kebutuhan perusahaan menengah Indonesia.
            </p>
            <p>
              Kami percaya bahwa sistem HR yang efektif bukan tentang menyalin praktik perusahaan
              besar mentah-mentah. Tetapi tentang membangun pondasi yang sesuai dengan ukuran,
              budaya, dan tujuan perusahaan Anda — sehingga bisa bertumbuh bersama bisnis Anda.
            </p>
          </div>
        </motion.div>

        {/* Founder cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {FOUNDERS.map((founder) => (
            <motion.div
              key={founder.id}
              variants={staggerItem}
              className="card-base flex flex-col sm:flex-row gap-5 p-6 md:p-7"
            >
              {/* Founder photo */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-navy-100 shrink-0 ring-2 ring-navy-100">
                <Image
                  src={founder.imageSrc}
                  alt={founder.imageAlt}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>

              {/* Founder info */}
              <div className="min-w-0">
                <h3 className="text-h3 text-navy-900 mb-0.5">
                  {founder.name}
                  <span className="text-small text-navy-500 font-normal ml-1.5">
                    {founder.credentials}
                  </span>
                </h3>
                <p className="text-small text-navy-500 font-medium mb-3">{founder.position}</p>
                <p className="text-body text-gray-700 leading-relaxed">{founder.bio}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
