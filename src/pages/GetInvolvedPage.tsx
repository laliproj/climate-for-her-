import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, AlertCircle, ArrowRight, Loader2, X } from 'lucide-react';
import { ScrollLabel, ScrollHeading, ScrollParagraph, ScrollReveal } from '../components/EditorialTextMotion';

const OPPORTUNITIES = [
  {
    id: 'volunteer',
    applicationType: 'Volunteer',
    title: 'Volunteer With Us',
    description:
      'Contribute your time, skills, and energy to climate and community initiatives.',
    image: '/images/climate-education.jpg',
    imageAlt: 'Community climate workshop outdoors',
  },
  {
    id: 'partner',
    applicationType: 'Partnership',
    title: 'Become a Partner',
    description:
      'Collaborate with Climate For Her through institutional, organizational, or community partnerships.',
    image: '/images/about-team.jpg',
    imageAlt: 'Climate for Her founding team and partners',
  },
  {
    id: 'programs',
    applicationType: 'Program participation',
    title: 'Join Our Programs',
    description:
      "Participate in educational, environmental, and women's empowerment initiatives.",
    image: '/images/sustainable-agriculture.jpg',
    imageAlt: 'Woman farmer planting green seedlings in rich soil',
  },
  {
    id: 'support',
    applicationType: 'Supporting the organization',
    title: 'Support Our Mission',
    description:
      "Explore ways to support the organization's activities and long-term objectives.",
    image: '/images/mission-atmosphere.jpg',
    imageAlt: 'Woman farmer tending young green crops',
  },
  {
    id: 'expertise',
    applicationType: 'Professional expertise',
    title: 'Share Your Expertise',
    description:
      'Contribute professional knowledge, technical skills, research, or mentorship.',
    image: '/images/girls-leadership-fellowship.jpg',
    imageAlt: 'Youth leaders collaborating around a meeting table',
  },
];

const APPLICATION_TYPES = [
  'Volunteer',
  'Partnership',
  'Program participation',
  'Supporting the organization',
  'Professional expertise',
];

export const CONFIGURABLE_PROGRAM_OPTIONS = [
  'Climate Education',
  "Women's Climate Leadership",
  'Sustainable Livelihoods',
  'Environmental Conservation',
  'Climate Resilience',
  'Community Empowerment',
];

export function GetInvolvedPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [applicationType, setApplicationType] = useState('Volunteer');
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([]);
  const [motivation, setMotivation] = useState('');
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const toggleProgram = (program: string) => {
    setSelectedPrograms((prev) =>
      prev.includes(program) ? prev.filter((p) => p !== program) : [...prev, program]
    );
  };

  const selectOpportunity = (type: string) => {
    setApplicationType(type);
    const el = document.getElementById('application-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !country.trim() ||
      !city.trim() ||
      !applicationType ||
      selectedPrograms.length === 0 ||
      !motivation.trim()
    ) {
      setStatus('error');
      setFeedback(
        'Please complete all required fields, enter a valid email, and select at least one program.'
      );
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          country: country.trim(),
          city: city.trim(),
          applicationType,
          programs: selectedPrograms,
          motivation: motivation.trim(),
          skills: skills.trim(),
          availability: availability.trim(),
          additionalInfo: additionalInfo.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setFeedback(
          data.error || 'Unable to submit your application right now. Please try again later.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.reference || '');
      setFullName('');
      setEmail('');
      setPhone('');
      setCountry('');
      setCity('');
      setSelectedPrograms([]);
      setMotivation('');
      setSkills('');
      setAvailability('');
      setAdditionalInfo('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F7F6F0] text-[#183D2B]">
      {/* Editorial Hero */}
      <section className="bg-[#183D2B] text-[#F7F6F0]">
        <div className="mx-auto w-full max-w-7xl px-6 pt-36 pb-20 lg:px-10 lg:pb-24">
          <ScrollLabel className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48C93F]">
            BE PART OF THE CHANGE
          </ScrollLabel>
          <ScrollHeading
            as="h1"
            lines={['Change begins with', 'people who care.']}
            className="mt-4 max-w-3xl font-editorial text-5xl leading-[1.06] font-semibold sm:text-6xl"
          />
          <ScrollParagraph className="mt-5 max-w-2xl text-base leading-relaxed text-[#F7F6F0]/85 sm:text-lg">
            Whether you want to volunteer, collaborate, support our initiatives, or contribute
            your expertise, there is a place for you in building a more sustainable future.
          </ScrollParagraph>
          <div className="mt-8">
            <a
              href="#opportunities"
              className="inline-flex items-center gap-2 bg-[#48C93F] px-6 py-3.5 text-sm font-semibold text-[#183D2B] transition-colors hover:bg-[#3EB32F]"
            >
              Explore Opportunities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Participation Opportunities */}
      <section id="opportunities" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <ScrollLabel className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087344]">
          Pathways to Participate
        </ScrollLabel>
        <ScrollHeading
          lines={['Five ways to work with us.']}
          className="mt-3 font-editorial text-4xl font-semibold text-[#183D2B] sm:text-5xl"
        />

        <div className="mt-14 space-y-16">
          {OPPORTUNITIES.map((opp, idx) => (
            <ScrollReveal
              key={opp.id}
              delay={idx * 0.05}
              className="grid gap-8 border-t border-[#E2E1D8] pt-12 lg:grid-cols-12 lg:items-center"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden bg-[#EFEEE5]">
                  <img
                    src={opp.image}
                    alt={opp.imageAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-[center_25%] transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <h3 className="font-editorial text-3xl font-semibold text-[#183D2B]">
                  {opp.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-[#62665F]">
                  {opp.description}
                </p>
                <button
                  type="button"
                  onClick={() => selectOpportunity(opp.applicationType)}
                  className="mt-6 inline-flex items-center gap-2 bg-[#183D2B] px-5 py-3 text-sm font-medium text-[#F7F6F0] transition-colors hover:bg-[#087344]"
                >
                  Apply Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Application Form + Live Summary */}
      <section id="application-form" className="border-t border-[#E2E1D8] bg-[#EFEEE5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ScrollLabel className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087344]">
            Application Portal
          </ScrollLabel>
          <ScrollHeading
            lines={['Submit your application.']}
            className="mt-3 font-editorial text-4xl font-semibold text-[#183D2B]"
          />

          {status === 'success' ? (
            <div
              role="status"
              className="mt-10 border border-[#48C93F] bg-[#F7F6F0] p-10 lg:p-14"
            >
              <div className="flex items-start gap-4">
                <CheckCircle2 className="mt-1 h-7 w-7 shrink-0 text-[#087344]" aria-hidden="true" />
                <div>
                  <h3 className="font-editorial text-3xl font-semibold text-[#183D2B]">
                    Thank you for wanting to be part of Climate For Her.
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#62665F]">
                    Your application has been received. Our team will review your submission and
                    get in touch if there is a suitable opportunity.
                  </p>
                  {referenceId && (
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#183D2B]">
                      Application Reference: {referenceId}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
              <form onSubmit={handleSubmit} noValidate className="space-y-10 lg:col-span-8">
                {/* Personal Information */}
                <div className="space-y-6 border-t border-[#E2E1D8] pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087344]">
                    Personal Information
                  </h3>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-name" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        Full Name *
                      </label>
                      <input
                        id="app-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label htmlFor="app-email" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        Email Address *
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label htmlFor="app-phone" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        Phone Number
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label htmlFor="app-country" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        Country *
                      </label>
                      <input
                        id="app-country"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="app-city" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        City *
                      </label>
                      <input
                        id="app-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                  </div>
                </div>

                {/* Participation Information */}
                <div className="space-y-6 border-t border-[#E2E1D8] pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087344]">
                    Participation Information
                  </h3>
                  <div>
                    <label htmlFor="app-type" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                      Application Type *
                    </label>
                    <select
                      id="app-type"
                      value={applicationType}
                      onChange={(e) => setApplicationType(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    >
                      {APPLICATION_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Program Selection */}
                  <div>
                    <p className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                      Select Programs of Interest * (Choose one or more)
                    </p>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {CONFIGURABLE_PROGRAM_OPTIONS.map((program) => {
                        const isSelected = selectedPrograms.includes(program);
                        return (
                          <label
                            key={program}
                            className={`flex cursor-pointer items-center justify-between border px-4 py-3.5 text-sm transition-colors ${
                              isSelected
                                ? 'border-[#087344] bg-[#183D2B] text-[#F7F6F0]'
                                : 'border-[#E2E1D8] bg-[#F7F6F0] text-[#183D2B] hover:border-[#087344]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleProgram(program)}
                              className="sr-only"
                            />
                            <span className="font-medium">{program}</span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center border ${
                                isSelected
                                  ? 'border-[#48C93F] bg-[#48C93F] text-[#183D2B]'
                                  : 'border-[#E2E1D8]'
                              }`}
                            >
                              {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Additional Questions */}
                <div className="space-y-6 border-t border-[#E2E1D8] pt-8">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#087344]">
                    Your Background &amp; Motivation
                  </h3>
                  <div>
                    <label htmlFor="app-motivation" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                      Why would you like to get involved? *
                    </label>
                    <textarea
                      id="app-motivation"
                      rows={3}
                      required
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="app-skills" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                      What skills or experience would you contribute?
                    </label>
                    <textarea
                      id="app-skills"
                      rows={3}
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="app-availability" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        What is your availability?
                      </label>
                      <input
                        id="app-availability"
                        type="text"
                        placeholder="e.g., Weekends, 5 hrs/week"
                        value={availability}
                        onChange={(e) => setAvailability(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                    <div>
                      <label htmlFor="app-extra" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#183D2B]">
                        Anything else you would like us to know?
                      </label>
                      <input
                        id="app-extra"
                        type="text"
                        value={additionalInfo}
                        onChange={(e) => setAdditionalInfo(e.target.value)}
                        className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                      />
                    </div>
                  </div>
                </div>

                {status === 'error' && (
                  <div role="alert" className="flex items-center gap-2 text-sm text-[#9E4B33]">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 bg-[#183D2B] px-8 py-4 text-sm font-semibold text-[#F7F6F0] transition-colors hover:bg-[#087344] disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {isSubmitting ? 'Submitting Application...' : 'Submit Application'}
                </button>
              </form>

              {/* Live Application Summary */}
              <aside className="border border-[#E2E1D8] bg-[#F7F6F0] p-8 lg:sticky lg:top-28 lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087344]">
                  Application Summary
                </p>
                <div className="mt-6 space-y-4 text-sm">
                  <div>
                    <span className="block text-xs text-[#62665F]">Applicant</span>
                    <span className="font-medium text-[#183D2B]">
                      {fullName.trim() || 'Not entered yet'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#62665F]">Email</span>
                    <span className="font-medium text-[#183D2B]">
                      {email.trim() || 'Not entered yet'}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#62665F]">Application Type</span>
                    <span className="font-medium text-[#183D2B]">{applicationType}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#62665F]">Selected Programs</span>
                    {selectedPrograms.length === 0 ? (
                      <span className="text-xs italic text-[#62665F]">
                        No programs selected yet
                      </span>
                    ) : (
                      <ul className="mt-2 space-y-1.5">
                        {selectedPrograms.map((prog) => (
                          <li
                            key={prog}
                            className="flex items-center justify-between bg-[#EFEEE5] px-3 py-1.5 text-xs font-medium text-[#183D2B]"
                          >
                            <span>&#10003; {prog}</span>
                            <button
                              type="button"
                              onClick={() => toggleProgram(prog)}
                              aria-label={`Remove ${prog}`}
                              className="text-[#62665F] hover:text-[#183D2B]"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
