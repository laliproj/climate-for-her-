import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EditorialPhoto } from '../components/EditorialPhoto';
import { SITE_IMAGES } from '../data/images';
import { LEADERSHIP } from '../data/siteConfig';

const CORE_VALUES = [
  {
    title: 'Community Ownership',
    description:
      'Solutions endure when they are designed with—not merely for—the women and families who live with them.',
  },
  {
    title: 'Ecological Integrity',
    description:
      'Every initiative prioritizes measurable environmental stewardship, biodiversity, and long-term resource care.',
  },
  {
    title: 'Transparency & Trust',
    description:
      'We report honestly on outcomes, challenges, and financials, never overstating impact.',
  },
  {
    title: 'Intergenerational Leadership',
    description:
      'We connect seasoned community stewards with young women stepping into climate advocacy.',
  },
];

export function AboutPage() {
  return (
    <div className="pt-28">
      {/* 1. Hero */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
            About Climate For Her
          </p>
          <h1 className="mt-4 max-w-4xl font-editorial text-5xl leading-[1.06] font-semibold text-[#14221B] sm:text-6xl">
            Centering women in the work of restoring our planet.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#14221B]/75">
            Climate For Her is an organization dedicated to advancing gender-responsive climate
            action, environmental education, and community resilience.
          </p>
        </Reveal>
      </section>

      {/* 2. Founding Story */}
      <section className="border-y border-[#E5DFD3] bg-[#F2EFE9] py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <Reveal className="lg:col-span-6">
            <EditorialPhoto image={SITE_IMAGES.aboutPrimary} showCaption />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
              Background &amp; Founding Story
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B] sm:text-4xl">
              Founded by young leaders in Ethiopia.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
              Climate for Her is a board-led, non-governmental, non-profit, and non-partisan
              local organization headquartered in Addis Ababa, Ethiopia, with field work in
              the Afar and Somali regions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
              Formed by young people and students in December 2026, our goal is to ensure
              rural women—who manage water, land, and energy for their families—have a seat
              where climate decisions are made, including at COP32 in Addis Ababa.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. Core Values */}
      <section className="border-t border-[#E5DFD3] bg-[#F2EFE9] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
            Core Values
          </p>
          <h2 className="mt-3 font-editorial text-4xl font-semibold text-[#14221B]">
            Principles that guide every decision.
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.title} delay={idx * 0.06} className="border-t border-[#1B3B2B] pt-5">
                <h3 className="font-editorial text-2xl font-semibold text-[#14221B]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#14221B]/75">
                  {val.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Gender Equality Matters & 6. Organizational Approach */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B85D43]">
              Why Gender Equality Matters
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B]">
              Climate change is not gender-neutral.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
              In many communities, women are primarily responsible for securing water, food, and
              household energy. When droughts, floods, or deforestation disrupt these systems,
              women and girls face heightened economic and safety pressures—while often lacking
              equal access to land rights, credit, or climate decision-making tables.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
              Organizational Approach
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B]">
              Listen first. Build locally. Measure honestly.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#14221B]/80">
              We pair practical climate education with livelihood support and leadership
              mentorship. Rather than imposing one-size-fits-all templates, we co-design
              programs alongside local women’s groups, schools, and community leaders.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Leadership & Team + 8. Partners (Placeholders) */}
      <section className="border-t border-[#E5DFD3] bg-[#F2EFE9] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
                Leadership &amp; Team
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B]">
                People behind the mission.
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#14221B]/80">
                <p>
                  <strong className="text-[#14221B]">Founders:</strong>{' '}
                  {LEADERSHIP.founders.join(', ')}
                </p>
                <p>
                  <strong className="text-[#14221B]">Board (5 Members):</strong>{' '}
                  {LEADERSHIP.board.join(', ')}
                </p>
                <p>
                  <strong className="text-[#14221B]">Management:</strong>{' '}
                  {LEADERSHIP.management.map((m) => `${m.name} (${m.role})`).join(' · ')}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
                Partners &amp; Supporters
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B]">
                Coalitions for shared impact.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#14221B]/80">
                <strong className="text-[#14221B]">Hold My Hand</strong> — Partnering to
                strengthen community-led climate resilience, education, and women&apos;s
                empowerment initiatives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border border-[#D4CBB8] bg-[#F9F7F2] p-10 md:flex-row md:items-center">
          <div>
            <h2 className="font-editorial text-3xl font-semibold text-[#14221B]">
              Ready to collaborate with Climate For Her?
            </h2>
            <p className="mt-2 text-sm text-[#14221B]/75">
              Explore volunteer, partnership, and program participation pathways.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="inline-flex items-center gap-2 bg-[#1B3B2B] px-6 py-3.5 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#244A37]"
          >
            Get Involved
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
