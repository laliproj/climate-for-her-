import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    // Ready to connect to an email marketing provider (e.g., Mailchimp, ConvertKit, or Supabase)
    setStatus('success');
    setMessage('Thank you for subscribing. You will receive updates once our mailing list is live.');
    setEmail('');
  };

  return (
    <section className="border-t border-[#D4CBB8] bg-[#F2EFE9] py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:items-center lg:px-10">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6E8577]">
            Dispatches &amp; Updates
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-semibold text-[#14221B] sm:text-4xl">
            Stay close to the work.
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#14221B]/75">
            Receive field notes, program announcements, and stories from women leading climate
            resilience in their communities.
          </p>
        </div>

        <div className="lg:col-span-6">
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              placeholder="you@example.org"
              required
              className="w-full border border-[#D4CBB8] bg-[#F9F7F2] px-4 py-3.5 text-sm text-[#14221B] placeholder:text-[#6E8577] focus:border-[#1B3B2B] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#1B3B2B] px-7 py-3.5 text-sm font-medium text-[#F9F7F2] transition-colors hover:bg-[#244A37]"
            >
              Subscribe
            </button>
          </form>

          <p className="mt-2.5 text-xs text-[#6E8577]">
            We respect your privacy. Unsubscribe at any time. Ready for email provider integration.
          </p>

          {status === 'success' && (
            <div
              role="status"
              className="mt-3 flex items-center gap-2 text-sm text-[#1B3B2B]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="mt-3 flex items-center gap-2 text-sm text-[#9E4B33]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{message}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
