'use client';

import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowSquareOut,
  Check,
  CheckCircle,
  Copy,
  EnvelopeSimple,
  PaperPlaneTilt,
  WarningCircle,
} from '@phosphor-icons/react';
import { SITE } from '../data/site';

type FormatOption = 'Nuotoliu' | 'Gyvai (Kaune)';
type AudienceOption = 'Sau' | 'Artimajam' | 'Kitas klausimas';

interface FormDraft {
  name: string;
  contact: string;
  audience: AudienceOption;
  format: FormatOption;
  preferredTime: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'md-registration-draft';

function buildEmailContent(draft: Omit<FormDraft, 'submittedAt'>) {
  const subject = `Registracija į priklausomybių konsultaciją - ${draft.format}`;
  const timeDetail = draft.preferredTime.trim() || 'Nenurodyta (galime derinti)';

  const lines = [
    'Sveiki, Guste,',
    '',
    'Norėčiau užsiregistruoti į individualią priklausomybių konsultaciją.',
    '',
    `Vardas: ${draft.name.trim() || 'Nenurodyta (konfidencialu)'}`,
    `Kontaktas susisiekimui: ${draft.contact.trim()}`,
    `Kreipiuosi: ${draft.audience}`,
    `Konsultacijos formatas: ${draft.format}`,
    `Pageidaujamas laikas: ${timeDetail}`,
  ];

  if (draft.message.trim()) {
    lines.push('', 'Papildoma žinutė / klausimai:', draft.message.trim());
  }

  lines.push('', 'Išsiųsta per minciudialogai.lt registracijos formą.');

  const body = lines.join('\n');
  const mailtoHref = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SITE.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return { subject, body, mailtoHref, gmailHref };
}

interface RegistrationWorkbenchProps {
  mode?: 'register' | 'submit';
  sidebarImageSrc?: string;
  sidebarImageWidth?: number;
  sidebarImageHeight?: number;
}

export function RegistrationWorkbench({
  mode = 'register',
  sidebarImageSrc,
  sidebarImageWidth,
  sidebarImageHeight,
}: RegistrationWorkbenchProps) {
  const reduce = useReducedMotion();
  const idPrefix = useId();

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [audience, setAudience] = useState<AudienceOption>('Sau');
  const [format, setFormat] = useState<FormatOption>('Nuotoliu');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');

  const [contactError, setContactError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedDraft, setSubmittedDraft] = useState<FormDraft | null>(null);
  const [copiedState, setCopiedState] = useState<'idle' | 'body' | 'email'>('idle');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (mode === 'submit' || params.get('sent') === '1') {
      try {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as FormDraft;
          if (parsed && parsed.contact) {
            setSubmittedDraft(parsed);
          }
        }
      } catch {
      }
    }
  }, [mode]);

  const submittedEmail = useMemo(
    () => (submittedDraft ? buildEmailContent(submittedDraft) : null),
    [submittedDraft]
  );

  const handleCopy = async (text: string, type: 'body' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(type);
      window.setTimeout(() => setCopiedState('idle'), 2400);
    } catch {
      setCopiedState('idle');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedContact = contact.trim();
    if (!trimmedContact || trimmedContact.length < 5) {
      setContactError('Įveskite el. pašto adresą arba telefono numerį, kad būtų galima susisiekti.');
      return;
    }

    setContactError(null);
    setIsSubmitting(true);

    const draft: FormDraft = {
      name: name.trim(),
      contact: trimmedContact,
      audience,
      format,
      preferredTime: preferredTime.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
    }

    const prepared = buildEmailContent(draft);

    const link = document.createElement('a');
    link.href = prepared.mailtoHref;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedDraft(draft);
      if (window.location.pathname !== '/submit') {
        window.history.pushState({}, '', '/submit?sent=1');
      }
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }, 320);
  };

  const handleResetToForm = () => {
    setSubmittedDraft(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
    }
    if (window.location.pathname === '/submit') {
      window.history.replaceState({}, '', '/registracija');
    }
  };

  if (submittedDraft && submittedEmail) {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        <div className="rounded-2xl border border-forest-900/25 dark:border-forest-400/30 bg-surface-light dark:bg-surface-dark p-7 sm:p-10 shadow-soft space-y-6">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-100 dark:bg-forest-900/70 text-forest-900 dark:text-forest-400">
              <CheckCircle size={26} weight="fill" aria-hidden="true" />
            </span>
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
                El. laiškas paruoštas išsiuntimui
              </h2>
              <p className="text-sm sm:text-base text-muted-light dark:text-muted-dark leading-relaxed max-w-[60ch]">
                Jūsų el. pašto programa turėjo atsidaryti automatiškai su užpildytu laišku.
                Jei programa neatsidarė arba naudojate Gmail naršyklėje, pasirinkite patogiausią
                išsiuntimo būdą žemiau.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={submittedEmail.mailtoHref}
              className="btn-tactile inline-flex items-center gap-2 rounded-full bg-forest-900 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-400 text-canvas-light dark:text-forest-950 px-6 py-3 text-sm font-medium whitespace-nowrap"
            >
              <EnvelopeSimple size={18} weight="bold" aria-hidden="true" />
              <span>Atidaryti el. pašto programoje</span>
            </a>

            <a
              href={submittedEmail.gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-tactile inline-flex items-center gap-2 rounded-full border border-forest-900/30 dark:border-forest-400/40 bg-tinted-light dark:bg-tinted-dark hover:border-forest-900 dark:hover:border-forest-400 text-ink-light dark:text-ink-dark px-6 py-3 text-sm font-medium whitespace-nowrap"
            >
              <ArrowSquareOut size={18} weight="regular" aria-hidden="true" />
              <span>Atidaryti Gmail naršyklėje</span>
            </a>

            <button
              type="button"
              onClick={() =>
                handleCopy(
                  `Gavėjas: ${SITE.email}\nTema: ${submittedEmail.subject}\n\n${submittedEmail.body}`,
                  'body'
                )
              }
              className="btn-tactile inline-flex items-center gap-2 rounded-full border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark hover:border-forest-900/40 dark:hover:border-forest-400/50 text-ink-light dark:text-ink-dark px-5 py-3 text-sm font-medium whitespace-nowrap cursor-pointer"
            >
              {copiedState === 'body' ? (
                <>
                  <Check size={17} weight="bold" aria-hidden="true" className="text-forest-900 dark:text-forest-400" />
                  <span>Nukopijuota</span>
                </>
              ) : (
                <>
                  <Copy size={17} weight="regular" aria-hidden="true" />
                  <span>Kopijuoti laiško tekstą</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-light dark:border-border-dark text-xs sm:text-sm">
              <div>
                <span className="text-muted-light dark:text-muted-dark">Gavėjas: </span>
                <span className="font-mono font-medium text-ink-light dark:text-ink-dark">
                  {SITE.email}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(SITE.email, 'email')}
                className="text-xs font-medium text-forest-900 dark:text-forest-400 hover:underline cursor-pointer"
              >
                {copiedState === 'email' ? 'El. paštas nukopijuotas' : 'Kopijuoti el. paštą'}
              </button>
            </div>

            <div className="text-xs sm:text-sm">
              <span className="text-muted-light dark:text-muted-dark">Tema: </span>
              <span className="font-medium text-ink-light dark:text-ink-dark">
                {submittedEmail.subject}
              </span>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-sm text-ink-light/90 dark:text-ink-dark/90 leading-relaxed bg-surface-light dark:bg-surface-dark rounded-xl border border-border-light dark:border-border-dark p-4">
              {submittedEmail.body}
            </pre>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={handleResetToForm}
              className="btn-tactile inline-flex items-center gap-2 text-sm font-medium text-muted-light dark:text-muted-dark hover:text-ink-light dark:hover:text-ink-dark cursor-pointer"
            >
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
              <span>Redaguoti užklausą</span>
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form
        onSubmit={handleSubmit}
        method="post"
        action="/submit"
        noValidate
        className="lg:col-span-7 rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 sm:p-8 space-y-6 shadow-soft"
      >
        <div className="space-y-1.5">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-light dark:text-ink-dark">
            Susisiekti el. laišku
          </h2>
          <p className="text-sm text-muted-light dark:text-muted-dark leading-relaxed">
            Užpildykite laukus ir paspauskite pateikti - forma paruoš struktūruotą el. laišką
            adresu {SITE.email}.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-sm font-medium text-ink-light dark:text-ink-dark"
          >
            Tavo vardas (neprivaloma)
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Pvz., Tomas arba palikite tuščią"
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark px-4 py-3 text-sm sm:text-base text-ink-light dark:text-ink-dark placeholder:text-muted-light/80 dark:placeholder:text-muted-dark/75"
          />
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Dėl konfidencialumo užtikrinimo šį lauką galima palikti tuščią.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor={`${idPrefix}-contact`}
            className="block text-sm font-medium text-ink-light dark:text-ink-dark"
          >
            Tavo el. paštas arba telefono numeris <span className="text-forest-900 dark:text-forest-400">*</span>
          </label>
          <input
            id={`${idPrefix}-contact`}
            name="contact"
            type="text"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(contactError)}
            aria-describedby={contactError ? `${idPrefix}-contact-error` : `${idPrefix}-contact-help`}
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (contactError) setContactError(null);
            }}
            placeholder="vardas@paštas.lt arba +370 6..."
            className={`w-full rounded-xl border px-4 py-3 text-sm sm:text-base bg-canvas-light dark:bg-canvas-dark text-ink-light dark:text-ink-dark placeholder:text-muted-light/80 dark:placeholder:text-muted-dark/75 ${
              contactError
                ? 'border-red-700 dark:border-red-400'
                : 'border-border-light dark:border-border-dark'
            }`}
          />
          {contactError ? (
            <p
              id={`${idPrefix}-contact-error`}
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400"
            >
              <WarningCircle size={15} weight="fill" aria-hidden="true" />
              <span>{contactError}</span>
            </p>
          ) : (
            <p id={`${idPrefix}-contact-help`} className="text-xs text-muted-light dark:text-muted-dark">
              Kontaktas, kuriuo Gustė galės su jumis susisiekti per 1 darbo dieną.
            </p>
          )}
        </div>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-ink-light dark:text-ink-dark">
            Kam ieškote konsultacijos?
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {(['Sau', 'Artimajam', 'Kitas klausimas'] as const).map((option) => {
              const active = audience === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setAudience(option)}
                  aria-pressed={active}
                  className={`btn-tactile rounded-full px-4 py-2 text-sm font-medium border cursor-pointer ${
                    active
                      ? 'bg-forest-900 text-canvas-light border-forest-900 dark:bg-forest-500 dark:text-forest-950 dark:border-forest-500'
                      : 'bg-canvas-light dark:bg-canvas-dark text-ink-light dark:text-ink-dark border-border-light dark:border-border-dark hover:border-forest-900/40 dark:hover:border-forest-400/50'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-2.5">
          <legend className="text-sm font-medium text-ink-light dark:text-ink-dark">
            Konsultacijos norėčiau:
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['Nuotoliu', 'Gyvai (Kaune)'] as const).map((option) => {
              const active = format === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFormat(option)}
                  aria-pressed={active}
                  className={`btn-tactile rounded-xl p-4 text-left border cursor-pointer transition-colors ${
                    active
                      ? 'border-forest-900 dark:border-forest-400 bg-forest-50 dark:bg-tinted-dark'
                      : 'border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark hover:border-forest-900/40 dark:hover:border-forest-400/50'
                  }`}
                >
                  <span className="block text-sm font-semibold text-ink-light dark:text-ink-dark">
                    {option}
                  </span>
                  <span className="block text-xs text-muted-light dark:text-muted-dark mt-1">
                    {option === 'Nuotoliu'
                      ? 'Lanksčiu sutartu laiku vaizdo skambučiu'
                      : 'Gyvas susitikimas Kaune'}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2">
          <label
            htmlFor={`${idPrefix}-preferred-time`}
            className="block text-sm font-medium text-ink-light dark:text-ink-dark"
          >
            Tinkama savaitės diena ir laikas (neprivaloma)
          </label>
          <input
            id={`${idPrefix}-preferred-time`}
            name="preferredTime"
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="Pvz., darbo dienomis po 17:30 val."
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark px-4 py-3 text-sm sm:text-base text-ink-light dark:text-ink-dark placeholder:text-muted-light/80 dark:placeholder:text-muted-dark/75"
          />
          <p className="text-xs text-muted-light dark:text-muted-dark">
            Jei kol kas nežinote, palikite tuščią - suderinsime atsakymo laiške.
          </p>
        </div>

        <div className="space-y-2">
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-sm font-medium text-ink-light dark:text-ink-dark"
          >
            Kiti klausimai ar trumpas komentaras (neprivaloma)
          </label>
          <textarea
            id={`${idPrefix}-message`}
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Galite trumpai parašyti, kas šiuo metu kelia nerimą, arba klausti dėl kainos derinimo."
            className="w-full rounded-xl border border-border-light dark:border-border-dark bg-canvas-light dark:bg-canvas-dark px-4 py-3 text-sm sm:text-base text-ink-light dark:text-ink-dark placeholder:text-muted-light/80 dark:placeholder:text-muted-dark/75 resize-y"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-tactile inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-900 hover:bg-forest-800 dark:bg-forest-500 dark:hover:bg-forest-400 text-canvas-light dark:text-forest-950 px-7 py-3.5 text-sm sm:text-base font-medium whitespace-nowrap disabled:opacity-60 cursor-pointer"
          >
            <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
            <span>{isSubmitting ? 'Ruošiamas el. laiškas...' : 'Paruošti el. laišką'}</span>
          </button>

          <p className="text-xs text-muted-light dark:text-muted-dark">
            Atidarys paruoštą laišką jūsų el. pašte ir parodys išsiuntimo patvirtinimą.
          </p>
        </div>
      </form>

      <aside className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
        {sidebarImageSrc && (
          <div className="rounded-2xl overflow-hidden border border-border-light dark:border-border-dark shadow-soft bg-tinted-light dark:bg-surface-dark">
            <img
              src={sidebarImageSrc}
              alt="Renkuosi sveikti ne dėl kitų, o dėl savęs - @minciu.dialogai"
              width={sidebarImageWidth}
              height={sidebarImageHeight}
              loading="eager"
              decoding="async"
              className="w-full h-auto block object-cover"
            />
          </div>
        )}

        <div className="rounded-2xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-6 space-y-3 text-sm">
          <h3 className="font-semibold text-ink-light dark:text-ink-dark">
            Greita informacija
          </h3>
          <dl className="space-y-2 text-muted-light dark:text-muted-dark">
            <div className="flex justify-between gap-4">
              <dt>Trukmė</dt>
              <dd className="font-mono font-medium text-ink-light dark:text-ink-dark">{SITE.duration}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Kaina</dt>
              <dd className="font-mono font-medium text-ink-light dark:text-ink-dark">{SITE.price} (derinama)</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Atsakymo laikas</dt>
              <dd className="font-mono font-medium text-ink-light dark:text-ink-dark">{SITE.responseSla}</dd>
            </div>
            <div className="flex justify-between gap-4 pt-2 border-t border-border-light dark:border-border-dark">
              <dt>Tiesioginis el. paštas</dt>
              <dd>
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-mono text-xs font-medium text-forest-900 dark:text-forest-400 hover:underline"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
