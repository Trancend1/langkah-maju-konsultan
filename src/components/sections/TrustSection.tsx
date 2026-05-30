'use client';

import Image from 'next/image';
import Container from '@/components/ui/Container';
import { TESTIMONIALS, CLIENT_LOGOS } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';

export default function TrustSection() {
  return (
    <section id="kepercayaan" aria-labelledby="trust-heading" className="bg-white section-padding">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <p className="section-label">Kepercayaan</p>
          <h2 id="trust-heading" className="text-h1 text-navy-900">
            Dipercaya oleh Perusahaan Terkemuka
          </h2>
        </motion.div>

        {/* Client logos */}
        <div className="mb-16">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-small text-gray-500 mb-6"
          >
            Klien yang pernah bekerja sama:
          </motion.p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {CLIENT_LOGOS.map((client) => (
              <motion.div
                key={client.id}
                variants={staggerItem}
                className="flex items-center justify-center h-20 bg-gray-50 border border-gray-200 rounded-xl px-4 hover:border-navy-300 shadow-card hover:shadow-card-hover transition-all duration-200"
              >
                <Image
                  src={client.src}
                  alt={client.alt}
                  width={160}
                  height={80}
                  className="object-contain w-auto h-10 opacity-70 hover:opacity-100 transition-opacity duration-150"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Testimonials */}
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="text-small text-gray-500 mb-6"
          >
            Apa kata klien kami:
          </motion.p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {TESTIMONIALS.map((testimonial) => (
              <motion.figure
                key={testimonial.id}
                variants={staggerItem}
                className="card-base p-6 md:p-7 flex flex-col"
              >
                <blockquote className="text-body text-gray-700 mb-6 leading-relaxed flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full bg-navy-100 flex items-center justify-center text-navy-700 font-semibold text-small shrink-0"
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-small font-medium text-navy-900">{testimonial.authorName}</p>
                    <p className="text-tiny text-gray-500">
                      {testimonial.authorTitle}, {testimonial.authorCompany}
                    </p>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
