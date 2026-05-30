'use client';

import { Award, Building2, Users, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';
import { STATS } from '@/lib/constants';
import { motion } from 'motion/react';
import { staggerContainer, staggerItem, viewportOnce } from '@/lib/animation';
import AnimatedCounter from '@/components/features/AnimatedCounter';

const ICON_MAP = {
  Award,
  Building2,
  Users,
  MapPin,
} as const;

type IconName = keyof typeof ICON_MAP;

function parseStatValue(value: string): { target: number; suffix: string } | null {
  const match = value.match(/^(\d+)\+?$/);
  if (!match) return null;
  return { target: parseInt(match[1], 10), suffix: value.includes('+') ? '+' : '' };
}

export default function StatsSection() {
  return (
    <section
      id="pencapaian"
      aria-label="Angka pencapaian Langkah Maju Konsultan"
      className="bg-navy-900"
    >
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="py-12 md:py-16 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {STATS.map((stat) => {
            const Icon = ICON_MAP[stat.icon as IconName];
            const parsed = parseStatValue(stat.value);
            return (
              <motion.div key={stat.icon} variants={staggerItem} className="text-center">
                {Icon && (
                  <div className="flex justify-center mb-3">
                    <Icon className="w-6 h-6 text-amber-500" aria-hidden="true" />
                  </div>
                )}
                <p className="text-h1 font-bold text-white mb-1">
                  {parsed ? (
                    <AnimatedCounter target={parsed.target} suffix={parsed.suffix} />
                  ) : (
                    stat.value
                  )}
                </p>
                <p className="text-small text-navy-100">{stat.label}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
