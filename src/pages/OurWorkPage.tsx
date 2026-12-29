import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { PROGRAMS } from '../data/siteConfig';

export function OurWorkPage() {
  return (
    <div className="pt-28">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
            Our Work &amp; Programs
          </p>
          <h1 className="mt-4 max-w-4xl font-editorial text-5xl leading-[1.06] font-semibold text-[#14221B] sm:text-6xl">
            Practical programs built for lasting community stewardship.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#14221B]/75">
            Each program is structured to grow alongside the communities we serve—combining
            education, leadership, and ecological restoration.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-[#E5DFD3] pt-6">
          {PROGRAMS.map((prog) => (
            <a
              key={prog.id}
              href={`#${prog.slug}`}
              className="border border-[#D4CBB8] bg-[#F2EFE9] px-4 py-2 text-xs font-medium text-[#14221B] transition-colors hover:border-[#1B3B2B] hover:bg-[#1B3B2B] hover:text-[#F9F7F2]"
            >
              {prog.title}
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-24 px-6 pb-24 lg:px-10">
        {PROGRAMS.map((prog, index) => (
          <Reveal
            key={prog.id}
            className="scroll-mt-28 border-t border-[#D4CBB8] pt-14"
          >
            <div id={prog.slug} className="grid gap-10 lg:grid-cols-12">
              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <img
                  src={prog.image}
                  alt={prog.imageAlt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
                  Program 0{index + 1}
                </span>
                <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#14221B]">
                  {prog.title}
                </h2>
                <p className="mt-2 text-base font-medium text-[#B85D43]">{prog.subtitle}</p>
                <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
                  {prog.overview}
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B3B2B]">
                      Objectives
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#14221B]/80">
                      {prog.objectives.map((obj) => (
                        <li key={obj} className="flex gap-2">
                          <span className="text-[#B85D43]">&mdash;</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1B3B2B]">
                      Key Activities
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[#14221B]/80">
                      {prog.activities.map((act) => (
                        <li key={act} className="flex gap-2">
                          <span className="text-[#B85D43]">&mdash;</span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-[#E5DFD3] pt-6 text-sm text-[#14221B]/80">
                  <p>
                    <strong className="font-semibold text-[#14221B]">Target Communities:</strong>{' '}
                    {prog.targetCommunities}
                  </p>
                  <p className="mt-2">
                    <strong className="font-semibold text-[#14221B]">Expected Outcomes:</strong>{' '}
                    {prog.expectedOutcomes.join(' ')}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    to="/get-involved"
                    className="editorial-link text-sm font-semibold uppercase tracking-[0.14em] text-[#1B3B2B]"
                  >
                    Participate or Partner on This Program
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
