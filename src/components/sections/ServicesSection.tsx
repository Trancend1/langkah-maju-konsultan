'use client';

import Image from 'next/image';
import { UserPlus, GraduationCap, ClipboardCheck, Network, BarChart3 } from 'lucide-react';
import Container from '@/components/ui/Container';
import { SERVICES } from '@/lib/constants';
import { motion } from 'motion/react';
import { fadeUp, staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';

const ICON_MAP = {
  UserPlus,
  GraduationCap,
  ClipboardCheck,
  Network,
  BarChart3,
} as const;

type IconName = keyof typeof ICON_MAP;

interface BentoItem {
  type: 'card' | 'image';
  serviceIndex?: number;
  imageSrc?: string;
  imageAlt?: string;
  spanClass: string;
  objectPosition?: string;
}

const ITEMS: BentoItem[] = [
  {
    type: 'image',
    imageSrc: '/images/hero/office-workshop.webp',
    imageAlt: 'Suasana workshop SDM bersama Langkah Maju Konsultan',
    spanClass: 'md:col-span-2',
  },
  {
    type: 'card',
    serviceIndex: 0,
    spanClass: 'md:col-span-1',
  },
  {
    type: 'card',
    serviceIndex: 1,
    spanClass: 'md:col-span-1',
  },
  {
    type: 'image',
    imageSrc: '/images/hero/consultant-presenting.webp',
    imageAlt: 'Konsultan Langkah Maju sedang menyampaikan presentasi di depan papan tulis',
    spanClass: 'md:col-span-2',
    objectPosition: 'object-top',
  },
  {
    type: 'card',
    serviceIndex: 2,
    spanClass: 'md:col-span-1',
  },
  {
    type: 'card',
    serviceIndex: 3,
    spanClass: 'md:col-span-1',
  },
  {
    type: 'card',
    serviceIndex: 4,
    spanClass: 'md:col-span-1',
  },
];

export default function ServicesSection() {
  return (
    <section id="layanan" aria-labelledby="services-heading" className="bg-gray-50 section-padding">
      <Container>
        {/* Section heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 md:mb-16"
        >
          <p className="section-label">Layanan</p>
          <h2 id="services-heading" className="text-h1 text-navy-900 mb-4">
            Apa yang Kami Kerjakan
          </h2>
          <p className="text-lead text-gray-700">
            Lima layanan utama yang dirancang untuk memperkuat fondasi SDM perusahaan Anda.
          </p>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {ITEMS.map((item, index) => {
            if (item.type === 'image') {
              return (
                <motion.div
                  key={`img-${index}`}
                  variants={staggerItem}
                  className={`relative aspect-[4/3] md:aspect-auto md:min-h-[280px] rounded-xl overflow-hidden bg-navy-50 ${item.spanClass}`}
                >
                  <Image
                    src={item.imageSrc!}
                    alt={item.imageAlt!}
                    fill
                    className={`object-cover ${item.objectPosition ?? ''}`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </motion.div>
              );
            }

            const service = SERVICES[item.serviceIndex!];
            const Icon = ICON_MAP[service.icon as IconName];
            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
                className="card-base p-6 flex flex-col justify-center"
              >
                {Icon && (
                  <div className="w-11 h-11 bg-navy-50 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-navy-700" aria-hidden="true" />
                  </div>
                )}
                <h3 className="text-h3 text-navy-900 mb-2">{service.title}</h3>
                <p className="text-body text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA nudge */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-12 text-center"
        >
          <a
            href="#konsultasi"
            className="inline-flex items-center gap-2 px-6 py-3 bg-navy-700 text-white font-semibold text-body rounded-xl hover:bg-navy-900 focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer"
          >
            Diskusikan kebutuhan Anda dengan kami
            <span aria-hidden="true" className="text-lg leading-none">
              →
            </span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
