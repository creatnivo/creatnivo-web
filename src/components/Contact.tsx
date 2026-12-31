import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { contact, site } from '../content';
import SectionLabel from './SectionLabel';

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT ?? '/api/contact.php';
// Optional Cloudflare Turnstile CAPTCHA; also set TURNSTILE_SECRET in public/api/contact.php.
const TURNSTILE_SITE_KEY: string = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';
const MAX_MESSAGE = 5000;

type Status = 'idle' | 'sending' | 'sent' | 'error';
type Field = 'name' | 'company' | 'email' | 'message';
type Form = Record<Field | 'website', string>;

const emptyForm: Form = { name: '', company: '', email: '', message: '', website: '' };
const fieldOrder: Field[] = ['name', 'company', 'email', 'message'];

// These rules mirror public/api/contact.php — keep them in step.
const EMAIL_PATTERN =
  /^(?=[^@]{1,64}@)(?=.{1,160}$)[A-Za-z0-9_%+-]+(?:\.[A-Za-z0-9_%+-]+)*@([A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,24}$/;

const EMAIL_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com',
  'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gnail.com': 'gmail.com',
  'yaho.com': 'yahoo.com', 'yahooo.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'yahoo.co': 'yahoo.com',
  'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmail.con': 'hotmail.com',
  'outlok.com': 'outlook.com', 'outlook.con': 'outlook.com', 'iclod.com': 'icloud.com',
  'icloud.con': 'icloud.com', 'rediffmal.com': 'rediffmail.com',
};

function suggestEmail(value: string): string | null {
  const [local, domain] = value.trim().split('@');
  const fix = domain && EMAIL_TYPOS[domain.toLowerCase()];
  return local && fix ? `${local}@${fix}` : null;
}

function validate(form: Form): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  const email = form.email.trim();
  if (form.name.trim().length < 2 || /[<>"@]/.test(form.name)) errors.name = 'Please tell us your name.';
  if (/[<>]/.test(form.company)) errors.company = 'Please remove < and > from the company name.';
  if (!email) errors.email = 'Please add your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'That email address doesn’t look right — for example, name@company.com.';
  if (form.message.trim().length < 10) errors.message = 'Tell us a little more — at least 10 characters.';
  return errors;
}

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

/** Renders the Turnstile widget when a site key is configured; returns the current response token. */
function useTurnstile(container: RefObject<HTMLDivElement | null>, active: boolean) {
  const [token, setToken] = useState('');
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !active || !container.current) return;
    const el = container.current;
    const render = () => {
      if (!window.turnstile || widgetId.current) return;
      widgetId.current = window.turnstile.render(el, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: 'light',
        callback: (t: string) => setToken(t),
        'expired-callback': () => setToken(''),
        'error-callback': () => setToken(''),
      });
    };
    let script = document.querySelector<HTMLScriptElement>('script[data-turnstile]');
    if (window.turnstile) {
      render();
    } else {
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.dataset.turnstile = '';
        document.head.appendChild(script);
      }
      script.addEventListener('load', render);
    }
    return () => {
      script?.removeEventListener('load', render);
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
      setToken('');
    };
  }, [container, active]);

  const reset = () => {
    setToken('');
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  };

  return { enabled: !!TURNSTILE_SITE_KEY, token, reset };
}

interface ContactProps {
  onOpenPrivacy: () => void;
}

export default function Contact({ onOpenPrivacy }: ContactProps) {
  const [form, setForm] = useState<Form>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const token = useRef('');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const captchaRef = useRef<HTMLDivElement>(null);
  const captcha = useTurnstile(captchaRef, status !== 'sent');

  // A signed, time-stamped token from the server proves the form was loaded
  // before it was sent; the server rejects posts without one.
  const loadToken = () => {
    fetch(`${ENDPOINT}?token=1`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.token === 'string') token.current = data.token;
      })
      .catch(() => undefined);
  };

  useEffect(loadToken, []);

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus();
  }, [status]);

  const clientErrors = validate(form);
  const suggestion = suggestEmail(form.email);
  const errorFor = (field: Field) => (submitted ? clientErrors[field] : undefined) ?? serverErrors[field];

  const update = (field: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field in serverErrors) setServerErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const firstInvalid = fieldOrder.find((f) => clientErrors[f]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#f-${firstInvalid}`)?.focus();
      return;
    }
    if (captcha.enabled && !captcha.token) {
      setErrorMessage('Please complete the verification check.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMessage('');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, email: form.email.trim(), token: token.current, captcha: captcha.token }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.ok) {
        setStatus('sent');
        return;
      }
      if (data?.fields) setServerErrors(data.fields);
      if (res.status === 400) loadToken();
      // Turnstile tokens are single-use; field errors (422) are rejected before it is checked.
      if (res.status !== 422) captcha.reset();
      setErrorMessage(data?.error ?? 'Your enquiry could not be sent just now.');
      setStatus('error');
    } catch {
      setErrorMessage('Your enquiry could not be sent — please check your connection and try again.');
      setStatus('error');
    }
  };

  const reset = () => {
    setForm(emptyForm);
    setSubmitted(false);
    setServerErrors({});
    setStatus('idle');
    loadToken();
  };

  const describedBy = (field: Field, extra?: string) =>
    [errorFor(field) ? `f-${field}-error` : '', extra ?? ''].filter(Boolean).join(' ') || undefined;

  const errorText = (field: Field) =>
    errorFor(field) ? (
      <p id={`f-${field}-error`} className="mt-2 text-sm text-error">
        {errorFor(field)}
      </p>
    ) : null;

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 sm:py-32">
      <div className="page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionLabel num="05">Contact</SectionLabel>
          <h2
            id="contact-title"
            className="mt-8 text-balance font-display text-[clamp(2.5rem,5.4vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.04em]"
          >
            {contact.headline}
          </h2>
          <p className="mt-8 max-w-md text-pretty text-lg leading-[1.7] text-ink-soft">{contact.body}</p>

          {site.email && (
            <dl className="mt-12 border-t border-line pt-6 text-[0.9375rem]">
              <div className="flex gap-6">
                <dt className="w-20 shrink-0 text-ink-muted">Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="link-underline">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="bg-paper-light p-6 shadow-[0_1px_0_rgba(18,31,36,0.08)] ring-1 ring-line sm:p-10">
            {status === 'sent' ? (
              <div ref={successRef} tabIndex={-1} role="status" className="py-8 focus:outline-none">
                <span aria-hidden="true" className="block h-3 w-3 bg-brand" />
                <h3 className="mt-6 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em]">
                  {contact.successTitle}
                </h3>
                <p className="mt-4 max-w-md text-lg leading-[1.6] text-ink-soft">
                  {contact.successBody.replace('{email}', form.email.trim())}
                </p>
                <button type="button" onClick={reset} className="btn-line mt-10">
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{contact.formTitle}</h3>

                <div className="mt-8 space-y-7">
                  <div>
                    <label htmlFor="f-name" className="text-sm font-medium">
                      Name
                    </label>
                    <input
                      id="f-name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      aria-invalid={!!errorFor('name')}
                      aria-describedby={describedBy('name')}
                      className="field"
                      maxLength={100}
                    />
                    {errorText('name')}
                  </div>

                  <div>
                    <label htmlFor="f-company" className="text-sm font-medium">
                      Business / Company name <span className="font-normal text-ink-muted">(optional)</span>
                    </label>
                    <input
                      id="f-company"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                      aria-invalid={!!errorFor('company')}
                      aria-describedby={describedBy('company')}
                      className="field"
                      maxLength={120}
                    />
                    {errorText('company')}
                  </div>

                  <div>
                    <label htmlFor="f-email" className="text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      autoCapitalize="off"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                      aria-invalid={!!errorFor('email')}
                      aria-describedby={describedBy('email', suggestion ? 'f-email-hint' : undefined)}
                      className="field"
                      maxLength={160}
                    />
                    {suggestion && (
                      <p id="f-email-hint" className="mt-2 text-sm text-ink-soft">
                        Did you mean{' '}
                        <button
                          type="button"
                          onClick={() => update('email', suggestion)}
                          className="font-medium text-brand-deep underline underline-offset-2"
                        >
                          {suggestion}
                        </button>
                        ?
                      </p>
                    )}
                    {errorText('email')}
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="f-message" className="text-sm font-medium">
                        Tell us about your project
                      </label>
                      {form.message.length > MAX_MESSAGE * 0.8 && (
                        <span className="text-xs tabular-nums text-ink-muted">
                          {form.message.length} / {MAX_MESSAGE}
                        </span>
                      )}
                    </div>
                    <textarea
                      id="f-message"
                      rows={5}
                      maxLength={MAX_MESSAGE}
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      aria-invalid={!!errorFor('message')}
                      aria-describedby={describedBy('message')}
                      className="field min-h-[8rem] resize-y"
                    />
                    {errorText('message')}
                  </div>
                </div>

                {/* Honeypot: hidden from people, tempting to bots */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="f-website">Website</label>
                  <input
                    id="f-website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => update('website', e.target.value)}
                  />
                </div>

                {captcha.enabled && <div ref={captchaRef} className="mt-7 min-h-[65px]" />}

                {status === 'error' && (
                  <div role="alert" className="mt-7 border-l-2 border-error bg-error/5 px-4 py-3 text-sm text-ink-soft">
                    <p className="font-medium text-error">{errorMessage}</p>
                    {site.email && (
                      <p className="mt-1">
                        You can also write to us at{' '}
                        <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                          {site.email}
                        </a>
                        .
                      </p>
                    )}
                  </div>
                )}

                <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-solid group self-start disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      <>
                        {contact.submit}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                  <p className="text-sm leading-[1.55] text-ink-muted">
                    We use these details only to reply to you.{' '}
                    <button type="button" onClick={onOpenPrivacy} className="text-ink underline underline-offset-2">
                      Privacy notice
                    </button>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
