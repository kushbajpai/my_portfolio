import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';

const DRAFT_KEY = 'contact-draft';
const empty = { name: '', message: '' };

function loadDraft(): typeof empty {
  try {
    return { ...empty, ...JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? '{}') };
  } catch {
    return empty;
  }
}

const fieldClass =
  'mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-3 text-base font-normal focus-visible:outline-2 focus-visible:outline-ring';

/** There is no backend: this prepares an email for the visitor to send from their own app. */
export function ContactForm() {
  const [draft, setDraft] = useState(loadDraft);
  const [mailto, setMailto] = useState('');

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Storage can be blocked; the form works without it.
    }
  }, [draft]);

  const update = (patch: Partial<typeof empty>) => {
    setDraft((d) => ({ ...d, ...patch }));
    setMailto('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${draft.name}`);
    setMailto(`mailto:${profile.email}?subject=${subject}&body=${encodeURIComponent(draft.message)}`);
  };

  return (
    <form onSubmit={onSubmit} className="grid content-start gap-4">
      <label className="text-[15px] font-medium" htmlFor="contact-name">
        Your name
        <input
          id="contact-name"
          autoComplete="name"
          required
          value={draft.name}
          onChange={(e) => update({ name: e.target.value })}
          className={fieldClass}
        />
      </label>
      <label className="text-[15px] font-medium" htmlFor="contact-message">
        What are you working on?
        <textarea
          id="contact-message"
          rows={5}
          required
          value={draft.message}
          onChange={(e) => update({ message: e.target.value })}
          className={fieldClass}
        />
      </label>
      <Button type="submit" size="lg" className="rounded-full">
        Write the email
      </Button>
      <p role="status" className="text-muted-foreground">
        {mailto && (
          <>
            Your email is ready.{' '}
            <a href={mailto} className="font-medium text-primary underline underline-offset-4">
              Open it in your email app
            </a>
          </>
        )}
      </p>
    </form>
  );
}
