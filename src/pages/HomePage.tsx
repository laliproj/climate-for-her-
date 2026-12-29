import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { NewsletterSection } from '../components/NewsletterSection';
import { EditorialPhoto, FullBleedPhotoSection } from '../components/EditorialPhoto';
import { EditorialWorkSection } from '../components/EditorialWorkSection';
import {
  EditorialLineHeading,
  LineReveal,
  ParagraphReveal,
  WordReveal,
} from '../components/EditorialTextMotion';
import { SITE_IMAGES } from '../data/images';
import {
  FEATURED_INITIATIVES,
  IMPACT_METRICS,
  MISSION_VISION,
} from '../data/siteConfig';

export function HomePage() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div>
      {/* B. HERO SECTION — Art-directed Ethiopian landscape & integrated official logo */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-[#0E1E16] text-[#F9F7F2]">
        {/* Full-screen Ethiopian-inspired green highlands landscape */}
        <motion.img
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=2000&q=85"
          alt="Lush green Ethiopian highlands and mountains under warm natural light"
          initial={shouldReduceMotion ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Subtle deep forest-green gradient overlay for legibility without hiding the landscape */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E1E16]/90 via-[#14221B]/45 to-[#14221B]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E1E16]/75 via-[#0E1E16]/30 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-32 pb-16 lg:px-10 lg:pb-24">
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            {/* Official transparent-background Climate For Her logo */}
            <img
              src="/images/climate-for-her-logo.png"
              alt="Climate For Her official logo"
              className="mb-8 h-auto w-40 sm:w-48 lg:w-52"
            />

            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#49C539]">
              WOMEN &bull; CLIMATE &bull; FUTURE
            </p>

            <LineReveal
              lines={['Her Voice.', 'Our Land, Our Climate Future']}
              immediate
              delay={0.1}
              className="mt-4 font-editorial text-4xl leading-[1.08] font-semibold tracking-tight text-[#F9F7F2] sm:text-5xl lg:text-6xl"
            />

            <ParagraphReveal immediate delay={0.42}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F9F7F2]/85 sm:text-lg">
                Building a future where women and girls lead climate action, strengthen
                communities, and shape a more sustainable world.
              </p>
            </ParagraphReveal>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 bg-[#49C539] px-6 py-3.5 text-sm font-semibold text-[#0B120E] transition-colors hover:bg-[#3EB32F]"
              >
                Discover Our Mission
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/get-involved"
                className="inline-flex items-center gap-2 border border-[#F9F7F2]/60 px-6 py-3.5 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#F9F7F2]/10"
              >
                Join the Movement
              </Link>
            </div>
          </motion.div>

          {/* Subtle scroll indicator */}
          <div className="mt-14 hidden items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#F9F7F2]/65 lg:flex">
            <span className="h-px w-10 bg-[#49C539]" aria-hidden="true" />
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* C. INTRODUCTION SECTION — Editorial split tailored to wide landscape */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <EditorialLineHeading
              eyebrow="Why Climate For Her"
              title="Climate action needs every voice."
              eyebrowClassName="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]"
              lineColorClass="bg-[#B85D43]"
              titleClassName="mt-4 font-editorial text-4xl leading-tight font-semibold text-[#14221B] sm:text-5xl"
            />
            <ParagraphReveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-[#14221B]/80">
                Across the world, women and girls bear a disproportionate share of climate
                impacts—from water scarcity and crop failure to displacement. Yet they also hold
                deep ecological knowledge, community trust, and practical leadership.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
                Climate For Her exists to bridge that gap: investing in women-led environmental
                education, sustainable livelihoods, and local decision-making.
              </p>
            </ParagraphReveal>
            <div className="mt-8">
              <Link
                to="/about"
                className="editorial-link text-sm font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]"
              >
                Read About Our Organization
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <EditorialPhoto image={SITE_IMAGES.whyClimateForHer} showCaption />
          </Reveal>
        </div>
      </section>

      {/* D. MISSION & VISION — Minimal photography + editorial typography */}
      <section className="border-y border-[#E5DFD3] bg-[#F2EFE9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
              Purpose &amp; Direction
            </p>
            <p className="text-xs italic text-[#6E8577]">{MISSION_VISION.notice}</p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-8 lg:col-span-7">
              <Reveal className="bg-[#1B3B2B] p-10 text-[#F9F7F2] lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49C539]">
                  {MISSION_VISION.mission.title}
                </span>
                <p className="mt-5 font-editorial text-3xl leading-snug font-medium sm:text-4xl">
                  {MISSION_VISION.mission.statement}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="border border-[#D4CBB8] bg-[#F9F7F2] p-10 lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
                  {MISSION_VISION.vision.title}
                </span>
                <p className="mt-5 font-editorial text-3xl leading-snug font-medium text-[#14221B] sm:text-4xl">
                  {MISSION_VISION.vision.statement}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="lg:col-span-5">
              <EditorialPhoto image={SITE_IMAGES.missionAtmosphere} showCaption />
            </Reveal>
          </div>
        </div>
      </section>

      {/* E. WHAT WE DO — Spacious staggered editorial layout */}
      <EditorialWorkSection />

      {/* F. IMPACT SECTION — Animated counters with clear placeholder notice */}
      <section className="bg-[#1B3B2B] py-20 text-[#F9F7F2] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#2F5E46] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3B5AA]">
                Measurable Impact
              </p>
              <WordReveal
                text="Accountability in every number."
                className="mt-3 font-editorial text-4xl font-semibold sm:text-5xl"
              />
            </div>
            <p className="text-xs italic text-[#A3B5AA]">
              Placeholder figures shown until verified organizational data is provided.
            </p>
          </div>

          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="border-l border-[#2F5E46] pl-6">
                <div className="font-editorial text-5xl font-semibold text-[#F9F7F2] lg:text-6xl">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-3 text-sm font-medium text-[#E4EBE6]">{metric.label}</p>
                <p className="mt-1 text-xs text-[#A3B5AA]">{metric.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/our-impact"
              className="editorial-link text-sm font-semibold uppercase tracking-[0.14em] text-[#F9F7F2]"
            >
              View Full Impact Report
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* G. FEATURED INITIATIVES */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#E5DFD3] pb-8 md:flex-row md:items-end">
            <EditorialLineHeading
              eyebrow="Featured Initiatives"
              title="On the ground with communities."
              eyebrowClassName="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]"
              lineColorClass="bg-[#B85D43]"
              titleClassName="mt-3 font-editorial text-4xl font-semibold text-[#14221B] sm:text-5xl"
            />
          <Link
            to="/our-work"
            className="editorial-link text-sm font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]"
          >
            All Initiatives
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-12 space-y-14">
          {FEATURED_INITIATIVES.map((project, idx) => (
            <Reveal
              key={project.id}
              className="grid gap-8 border-b border-[#E5DFD3] pb-14 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden bg-[#E5DFD3]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#6E8577]">
                  <span>{project.category}</span>
                  <span>&bull;</span>
                  <span>{project.location}</span>
                </div>
                <h3 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B]">
                  {project.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#14221B]/75">
                  {project.description}
                </p>
                <div className="mt-6">
                  <Link
                    to={`/our-work#${project.slug}`}
                    className="editorial-link text-sm font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]"
                  >
                    Read More
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* I. GET INVOLVED — Full-bleed photographic banner */}
      <FullBleedPhotoSection image={SITE_IMAGES.getInvolvedBanner} className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49C539]">
                  Join Us
                </p>
                <h2 className="mt-3 font-editorial text-4xl font-semibold sm:text-5xl">
                  The future is something we build together.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F9F7F2]/85">
                  Whether you are an educator, a community organizer, a researcher, or an
                  institutional partner, there is a place for your skills in this work.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  to="/get-involved"
                  className="inline-flex items-center gap-2 bg-[#49C539] px-7 py-4 text-sm font-semibold text-[#0B120E] transition-colors hover:bg-[#3EB32F]"
                >
                  Join the Movement
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-6 border-t border-[#F9F7F2]/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                'Volunteer With Us',
                'Partner With the Organization',
                'Support Our Initiatives',
                'Participate in Programs',
              ].map((pathway) => (
                <Link
                  key={pathway}
                  to="/get-involved"
                  className="group flex items-center justify-between border border-[#F9F7F2]/25 bg-[#0E1E16]/40 px-5 py-4 text-sm font-medium text-[#F9F7F2] backdrop-blur-xs transition-colors hover:border-[#49C539]"
                >
                  <span>{pathway}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#49C539] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </FullBleedPhotoSection>

      {/* J. NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
