import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Mail, Phone, MapPin, Loader2, ArrowLeft } from 'lucide-react';
import { ScrollLabel, ScrollHeading, ScrollParagraph } from '../components/EditorialTextMotion';
import { SITE_META } from '../data/siteConfig';

const CONTACT_REASONS = [
  'General Inquiry',
  'Program Information',
  'Partnership Opportunity',
  'Volunteering',
  'Media and Press',
  'Other',
];

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [reason, setReason] = useState('General Inquiry');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (
      !fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      !subject.trim() ||
      !reason ||
      !message.trim()
    ) {
      setStatus('error');
      setFeedback('Please fill in all required fields with a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          reason,
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setFeedback(
          data.error || 'Unable to send your message right now. Please try again later.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.reference || '');
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F7F6F0] pt-28 text-[#183D2B]">
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <ScrollLabel className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087344]">
          Contact Us
        </ScrollLabel>
        <ScrollHeading
          as="h1"
          lines={["We'd love to hear from you."]}
          className="mt-4 max-w-3xl font-editorial text-5xl leading-[1.06] font-semibold text-[#183D2B] sm:text-6xl"
        />
        <ScrollParagraph className="mt-6 max-w-2xl text-lg leading-relaxed text-[#62665F]">
          Have a question, an idea, or an opportunity to collaborate? Reach out to the Climate
          For Her team.
        </ScrollParagraph>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Official Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border-t border-[#E2E1D8] pt-6">
              <div className="flex items-start gap-3">
                <Mail className="mt-1 h-5 w-5 text-[#087344]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#62665F]">
                    Official Email
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#183D2B]">
                    {SITE_META.contact.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E1D8] pt-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-5 w-5 text-[#087344]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#62665F]">
                    Telephone
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#183D2B]">
                    {SITE_META.contact.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E1D8] pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-[#087344]" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#62665F]">
                    Office Location
                  </h2>
                  <p className="mt-1 text-sm font-medium text-[#183D2B]">
                    {SITE_META.contact.address}
                  </p>
                  <p className="mt-1 text-xs text-[#62665F]">{SITE_META.contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E1D8] pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#62665F]">
                Social Channels
              </h2>
              <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                {SITE_META.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#087344]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="border border-[#E2E1D8] bg-[#EFEEE5] p-8 lg:col-span-7 lg:p-10">
            {status === 'success' ? (
              <div role="status" className="py-8">
                <CheckCircle2 className="h-8 w-8 text-[#087344]" aria-hidden="true" />
                <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#183D2B]">
                  Your message has been received.
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#62665F]">
                  Thank you for reaching out to Climate For Her. We appreciate your interest and
                  will review your message.
                </p>
                {referenceId && (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                    Reference: {referenceId}
                  </p>
                )}
                <Link
                  to="/"
                  className="mt-8 inline-flex items-center gap-2 bg-[#183D2B] px-6 py-3 text-sm font-medium text-[#F7F6F0] hover:bg-[#087344]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Return to Homepage
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-reason" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                      Reason for Contacting Us *
                    </label>
                    <select
                      id="c-reason"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    >
                      {CONTACT_REASONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#183D2B]">
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-2 w-full border border-[#E2E1D8] bg-[#F7F6F0] px-4 py-3 text-sm text-[#183D2B]"
                  />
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
                  className="inline-flex items-center gap-2 bg-[#183D2B] px-8 py-3.5 text-sm font-medium text-[#F7F6F0] transition-colors hover:bg-[#087344] disabled:opacity-60"
                >
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
