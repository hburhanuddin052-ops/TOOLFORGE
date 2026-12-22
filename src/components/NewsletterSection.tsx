import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/catalog';

const NEWSLETTER_ENDPOINT = (
  import.meta.env.VITE_NEWSLETTER_ENDPOINT as string | undefined
)?.trim();

interface NewsletterSectionProps {
  onContact?: () => void;
}

export function NewsletterSection({ onContact }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle',
  );
  const [message, setMessage] = useState('');

  const isEndpointConfigured = Boolean(
    NEWSLETTER_ENDPOINT && /^https:\/\//i.test(NEWSLETTER_ENDPOINT),
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }

    if (!isEndpointConfigured || !NEWSLETTER_ENDPOINT) {
      return;
    }

    setStatus('submitting');
    setMessage('');
    try {
      const response = await fetch(NEWSLETTER_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email: trimmed, source: 'toolforge-blog' }),
      });
      if (!response.ok) {
        throw new Error('Subscription request failed.');
      }
      setStatus('success');
      setMessage('You are subscribed to ToolForge Knowledge Hub updates.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage(
        'Could not complete your request right now. Please try again or reach out via our Contact page.',
      );
    }
  };

  const mailtoSubject = encodeURIComponent(
    'Subscribe to ToolForge Knowledge Hub Updates',
  );
  const mailtoBody = encodeURIComponent(
    email.trim()
      ? `Please add ${email.trim()} to future ToolForge Knowledge Hub guide updates.`
      : 'Please add me to future ToolForge Knowledge Hub guide updates.',
  );

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-brand-black text-brand-white border-t border-neutral-20"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg py-14 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-sm">
          <p className="font-label text-label-md text-dark-primary">
            Workshop Dispatch
          </p>
          <h2
            id="newsletter-heading"
            className="font-headline text-headline-lg-mobile sm:text-headline-lg text-brand-white text-balance"
          >
            Get New Tool Guides Straight From the Knowledge Hub
          </h2>
          <p className="font-body text-body-md text-neutral-80 max-w-xl">
            Receive practical buying checklists, maintenance schedules, and
            safety notes published for fabrication shops and industrial buyers.
          </p>
        </div>

        <div className="lg:col-span-6">
          {isEndpointConfigured ? (
            <form
              onSubmit={handleSubmit}
              className="bg-neutral-10 border border-neutral-20 rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
              noValidate
            >
              <label
                htmlFor="blog-newsletter-email"
                className="font-label text-label-md text-brand-white"
              >
                Work Email Address
              </label>
              <div className="flex flex-col sm:flex-row gap-gutter-sm">
                <input
                  id="blog-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  autoComplete="email"
                  required
                  className="flex-1 min-w-0 px-4 py-2.5 rounded border border-neutral-40 bg-brand-black text-brand-white placeholder:text-neutral-70 font-body text-body-md focus:outline-none focus:border-brand-orange"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover disabled:opacity-60 font-label text-label-lg whitespace-nowrap cursor-pointer transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  <span>
                    {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {status === 'success' && (
                <p className="inline-flex items-center gap-2 font-body text-body-sm text-dark-primary mt-1">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{message}</span>
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="font-body text-body-sm text-dark-error mt-1">
                  {message}
                </p>
              )}
            </form>
          ) : (
            <div className="bg-neutral-10 border border-neutral-20 rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <p className="font-body text-body-sm text-neutral-80">
                Automated newsletter signup is not connected on this deployment
                yet. You can request future guide updates directly by email or
                send a note through our Contact page.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <a
                  href={`mailto:${CONTACT_DETAILS.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Request Updates via Email</span>
                </a>
                {onContact && (
                  <a
                    href="/contact-us"
                    onClick={(e) => {
                      e.preventDefault();
                      onContact();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded border border-neutral-40 text-brand-white hover:border-brand-orange font-label text-label-md whitespace-nowrap transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
                  >
                    <span>Contact Sales Desk</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
