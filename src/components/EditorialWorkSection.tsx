import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FOCUS_AREAS, type FocusArea } from '../data/siteConfig';

interface EditorialWorkCardProps {
  area: FocusArea;
  delay?: number;
}

function EditorialWorkCard({ area, delay = 0 }: EditorialWorkCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/our-work#${area.programSlug}`} className="block">
        <div className="relative overflow-hidden bg-[#E5DFD3]">
          <img
            src={area.image}
            alt={area.imageAlt}
            loading="lazy"
            className="block h-auto w-full transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:brightness-105 group-hover:contrast-[1.03]"
          />
          {/* Subtle editorial label revealed on hover */}
          <div className="pointer-events-none absolute top-4 left-4 bg-[#14221B]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F9F7F2] opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100">
            Program
          </div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: delay + 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex items-start justify-between gap-4"
        >
          <div>
            <h3 className="font-editorial text-2xl font-semibold text-[#14221B] sm:text-3xl">
              {area.title}
            </h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#14221B]/75">
              {area.summary}
            </p>
          </div>
          <ArrowUpRight
            className="mt-1.5 h-5 w-5 shrink-0 text-[#49C539] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.div>
      </Link>
    </motion.article>
  );
}

export function EditorialWorkSection() {
  const shouldReduceMotion = useReducedMotion();

  // Distribute focus areas into 3 staggered editorial columns
  const col1 = FOCUS_AREAS.filter((_, i) => i === 0);
  const col2 = FOCUS_AREAS.filter((_, i) => i === 1 || i === 3);
  const col3 = FOCUS_AREAS.filter((_, i) => i === 2 || i === 4);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-36">
      {/* Section Introduction */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col justify-between gap-8 border-b border-[#E5DFD3] pb-12 lg:flex-row lg:items-end lg:pb-16"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#49C539]">
            WHAT WE DO
          </p>
          <h2 className="mt-4 font-editorial text-4xl leading-[1.08] font-semibold text-[#14221B] sm:text-5xl">
            Turning climate ambition into meaningful action.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#14221B]/75 sm:text-lg">
            From empowering women to strengthening communities, our work creates pathways
            toward a more resilient and sustainable future.
          </p>
        </div>

        <Link
          to="/our-work"
          className="editorial-link shrink-0 text-sm font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]"
        >
          Explore All Programs
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </motion.div>

      {/* Staggered 3-Column Editorial Layout */}
      <div className="mt-16 grid gap-y-16 md:grid-cols-2 md:gap-x-12 lg:mt-24 lg:grid-cols-3 lg:gap-x-14 xl:gap-x-16">
        {/* Column 1 */}
        <div className="space-y-16 lg:space-y-24">
          {col1.map((area) => (
            <EditorialWorkCard key={area.id} area={area} delay={0} />
          ))}
        </div>

        {/* Column 2 — Staggered lower */}
        <div className="space-y-16 lg:space-y-24 lg:pt-20">
          {col2.map((area, idx) => (
            <EditorialWorkCard key={area.id} area={area} delay={0.14 + idx * 0.14} />
          ))}
        </div>

        {/* Column 3 — Staggered medium */}
        <div className="space-y-16 md:col-span-2 lg:col-span-1 lg:space-y-24 lg:pt-10">
          {col3.map((area, idx) => (
            <EditorialWorkCard key={area.id} area={area} delay={0.28 + idx * 0.14} />
          ))}
        </div>
      </div>
    </section>
  );
}
