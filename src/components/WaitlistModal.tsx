import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useDialog } from './useDialog';
import { useStore } from '../state/store';

export type WaitlistRole = 'partner' | 'distributor';

const COPY: Record<WaitlistRole, { title: string; body: string }> = {
  partner: {
    title: 'Partner, in motion.',
    body: 'Thank you for your interest in becoming a Motion Partner. Please provide your contact information below, and we will notify you as soon as registration opens.',
  },
  distributor: {
    title: 'Distributor, in motion.',
    body: 'Thank you for your interest in becoming a Motion Distributor. Please provide your contact information below, and we will notify you as soon as registration opens.',
  },
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{7,20}$/;

type Errors = Partial<Record<'fullName' | 'email' | 'phone', string>>;

export function WaitlistModal({ role, onClose }: { role: WaitlistRole | null; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { joinWaitlist } = useStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const open = role !== null;
  useDialog(open, onClose, ref);

  useEffect(() => {
    if (open) {
      setFullName('');
      setEmail('');
      setPhone('');
      setErrors({});
      setDone(false);
    }
  }, [open, role]);

  if (!role) return null;
  const copy = COPY[role];
  const roleName = role === 'partner' ? 'Partner' : 'Distributor';

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (fullName.trim().length < 2) next.fullName = 'Enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address, like name@company.com.';
    if (!PHONE_RE.test(phone.trim()) || phone.replace(/\D/g, '').length < 7) next.phone = 'Enter a phone or WhatsApp number with at least 7 digits.';
    setErrors(next);
    if (Object.keys(next).length) {
      const firstKey = Object.keys(next)[0];
      ref.current?.querySelector<HTMLInputElement>(`#wl-${firstKey}`)?.focus();
      return;
    }
    joinWaitlist({ role: roleName, fullName: fullName.trim(), email: email.trim(), phone: phone.trim() });
    setDone(true);
  }

  return (
    <div className="modal-root">
      <div className="backdrop" onClick={onClose} />
      <div className="modal glass" role="dialog" aria-modal="true" aria-labelledby="wl-title" aria-describedby="wl-body" ref={ref}>
        <div className="modal__top">
          <span className="eyebrow">MOTION / {roleName.toUpperCase()} WAITLIST</span>
          <button type="button" className="text-btn" onClick={onClose}>
            CLOSE
          </button>
        </div>
        <h2 id="wl-title" className="modal__title">
          {copy.title}
        </h2>
        {done ? (
          <div className="confirm" role="status" aria-live="polite">
            <p className="confirm__badge">YOU ARE ON THE LIST</p>
            <p>
              Thank you, {fullName.trim().split(/\s+/)[0]}. We have saved your details for the Motion {roleName} waitlist and will notify{' '}
              <strong>{email.trim()}</strong> as soon as registration opens.
            </p>
            <button type="button" className="btn btn--ink" onClick={onClose} data-autofocus>
              DONE
            </button>
          </div>
        ) : (
          <>
            <p id="wl-body" className="modal__body">
              {copy.body}
            </p>
            <form onSubmit={submit} noValidate className="stack">
              <Field id="wl-fullName" label="Full Name" value={fullName} onChange={setFullName} error={errors.fullName} autoComplete="name" />
              <Field
                id="wl-email"
                label="Official Email Address"
                type="email"
                value={email}
                onChange={setEmail}
                error={errors.email}
                autoComplete="email"
              />
              <Field
                id="wl-phone"
                label="Phone / WhatsApp Number"
                type="tel"
                value={phone}
                onChange={setPhone}
                error={errors.phone}
                autoComplete="tel"
                placeholder="+254 712 345 678"
              />
              <button type="submit" className="btn btn--ink btn--block">
                NOTIFY ME
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  placeholder,
  required = true,
  hint,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  hint?: string;
}) {
  const describedBy = [error ? `${id}-err` : '', hint ? `${id}-hint` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`field${error ? ' has-error' : ''}`}>
      <label htmlFor={id} className="field__label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        className="input"
        type={type}
        value={value}
        required={required}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
      {hint && !error && (
        <p className="field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {error && (
        <p className="field__error" id={`${id}-err`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
