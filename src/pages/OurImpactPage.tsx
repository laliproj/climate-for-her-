import { FileText, MapPin } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { IMPACT_METRICS } from '../data/siteConfig';

export function OurImpactPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
            Our Impact
          </p>
          <h1 className="mt-4 max-w-4xl font-editorial text-5xl leading-[1.06] font-semibold text-[#14221B] sm:text-6xl">
            Measuring what matters, with transparency.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#14221B]/75">
            We are committed to honest reporting. All metrics below are clearly marked as
            placeholders until verified program data is published.
          </p>
        </Reveal>
      </section>

      {/* Verified Statistics Placeholder */}
      <section className="bg-[#1B3B2B] py-20 text-[#F9F7F2]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="border-l border-[#2F5E46] pl-6">
                <div className="font-editorial text-5xl font-semibold">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </div>
                <p className="mt-3 text-sm font-medium text-[#E4EBE6]">{metric.label}</p>
                <p className="mt-1 text-xs text-[#A3B5AA]">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Geographic Reach & Outcomes */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal className="border border-[#D4CBB8] bg-[#F2EFE9] p-10">
            <div className="flex items-center gap-3 text-[#B85D43]">
              <MapPin className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Geographic Reach
              </span>
            </div>
            <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#14221B]">
              Regions &amp; Communities
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#14221B]/80">
              <strong className="text-[#14221B]">Afar Region, Ethiopia</strong> — Our active
              fieldwork and community resilience initiatives are currently focused in the Afar
              region, supported from our head office in Addis Ababa.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="border border-[#D4CBB8] bg-[#F2EFE9] p-10">
            <div className="flex items-center gap-3 text-[#1B3B2B]">
              <FileText className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                Annual Reports &amp; Publications
              </span>
            </div>
            <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#14221B]">
              Public Accountability
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#14221B]/80">
              Downloadable annual impact reports and financial summaries will be published here
              as each program cycle concludes.
            </p>
            <p className="mt-4 text-xs italic text-[#6E8577]">
              No fabricated reports are listed. Upload PDF links here when available.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
