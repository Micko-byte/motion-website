import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AFRICAN_COUNTRIES } from '../data/africa';
import { Combobox, type Option } from '../components/Combobox';
import { Field, EMAIL_RE } from '../components/WaitlistModal';
import { toUsername, useStore, type Socials } from '../state/store';

type Errors = Partial<Record<'fullName' | 'email' | 'country' | 'dial' | 'whatsapp', string>>;

const SOCIAL_FIELDS: { key: keyof Socials; label: string; placeholder: string }[] = [
  { key: 'instagram', label: 'INSTAGRAM', placeholder: '@handle or instagram.com/handle' },
  { key: 'twitter', label: 'X / TWITTER', placeholder: '@handle or x.com/handle' },
  { key: 'tiktok', label: 'TIKTOK', placeholder: '@handle or tiktok.com/@handle' },
  { key: 'linkedin', label: 'LINKEDIN', placeholder: 'linkedin.com/in/name' },
];

export function MarketerSignup() {
  const navigate = useNavigate();
  const { profile, saveProfile } = useStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [dialCountry, setDialCountry] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [socials, setSocials] = useState<Socials>({ instagram: '', twitter: '', tiktok: '', linkedin: '' });
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    document.title = 'Marketer sign-up | Motion';
  }, []);

  // keep the dial code in step with the region until the user picks one explicitly
  const [dialTouched, setDialTouched] = useState(false);
  useEffect(() => {
    if (!dialTouched && countryCode) setDialCountry(countryCode);
  }, [countryCode, dialTouched]);

  const username = toUsername(fullName);
  const regionOptions: Option[] = useMemo(() => AFRICAN_COUNTRIES.map((c) => ({ value: c.code, label: c.name })), []);
  const dialOptions: Option[] = useMemo(
    () => AFRICAN_COUNTRIES.map((c) => ({ value: c.code, label: `${c.dial} ${c.name}`, hint: c.code })),
    [],
  );
  const dial = AFRICAN_COUNTRIES.find((c) => c.code === dialCountry);

  function submit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (fullName.trim().length < 2 || !username) next.fullName = 'Enter your full name.';
    if (!email.trim()) next.email = 'Enter your official email address.';
    else if (!EMAIL_RE.test(email.trim())) next.email = 'That email format is not valid. Use something like name@company.com.';
    if (!countryCode) next.country = 'Select your country or region.';
    const digits = whatsapp.replace(/\D/g, '');
    if (whatsapp.trim()) {
      if (!dial) next.dial = 'Select a dial code for your WhatsApp number.';
      if (digits.length < 6 || digits.length > 14) next.whatsapp = 'Enter a WhatsApp number of 6 to 14 digits, without the country code.';
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      const id = { fullName: 'mk-name', email: 'mk-email', country: 'mk-region', dial: 'mk-dial', whatsapp: 'mk-whatsapp' }[first];
      formRef.current?.querySelector<HTMLInputElement>(`#${id}`)?.focus();
      return;
    }
    const country = AFRICAN_COUNTRIES.find((c) => c.code === countryCode)!;
    saveProfile({
      fullName: fullName.trim().replace(/\s+/g, ' '),
      email: email.trim().toLowerCase(),
      username,
      country: country.name,
      countryCode: country.code,
      dialCode: dial?.dial ?? country.dial,
      whatsapp: digits,
      socials: Object.fromEntries(Object.entries(socials).map(([k, v]) => [k, v.trim()])) as Socials,
      createdAt: Date.now(),
    });
    navigate('/dashboard');
  }

  return (
    <section className="signup">
      <div className="signup__ambient" aria-hidden="true" />
      <div className="signup__intro">
        <p className="eyebrow">JOIN US / MARKETER / 01</p>
        <h1 className="display display--xl">
          Make your
          <br />
          mark.
        </h1>
        <p className="muted">
          Join the network connecting ambitious creators and storytellers with the brands shaping culture across Africa. It takes about two
          minutes.
        </p>
        <dl className="signup__steps">
          <div>
            <dt>01</dt>
            <dd>Profile and region</dd>
          </div>
          <div>
            <dt>02</dt>
            <dd>Social channels</dd>
          </div>
          <div>
            <dt>03</dt>
            <dd>Your dashboard</dd>
          </div>
        </dl>
        {profile && (
          <p className="notice small">
            You are already signed in as @{profile.username}. Submitting this form replaces that profile.{' '}
            <Link to="/dashboard">Go to dashboard</Link>
          </p>
        )}
      </div>

      <form className="signup__card glass-card" onSubmit={submit} noValidate ref={formRef} aria-labelledby="signup-title">
        <div className="signup__card-head">
          <h2 id="signup-title" className="h3">
            Marketer sign-up
          </h2>
          <span className="eyebrow">STEP 01 / 03</span>
        </div>
        <p className="small muted">
          Fields marked <span aria-hidden="true">*</span>
          <span className="sr-only">with an asterisk</span> are required.
        </p>

        <Field id="mk-name" label="Full Name" value={fullName} onChange={setFullName} error={errors.fullName} autoComplete="name" placeholder="e.g. Wanjiru Kamau" />
        <p className="username-preview" aria-live="polite">
          <span className="eyebrow">YOUR USERNAME</span>
          <span className={`username-preview__value${username ? '' : ' is-empty'}`}>@{username || 'your.name'}</span>
        </p>

        <Field
          id="mk-email"
          label="Official Email Address"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          autoComplete="email"
          placeholder="name@company.com"
        />

        <Combobox
          id="mk-region"
          label="Region"
          options={regionOptions}
          value={countryCode}
          onChange={setCountryCode}
          placeholder="Type to search 54 African countries"
          required
          error={errors.country}
        />

        <fieldset className="fieldset">
          <legend className="field__label">SOCIAL CHANNELS</legend>
          <div className="grid-2">
            {SOCIAL_FIELDS.map((s) => (
              <Field
                key={s.key}
                id={`mk-${s.key}`}
                label={s.label}
                value={socials[s.key]}
                onChange={(v) => setSocials((prev) => ({ ...prev, [s.key]: v }))}
                placeholder={s.placeholder}
                required={false}
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend className="field__label">WHATSAPP</legend>
          <div className="phone-row">
            <Combobox
              id="mk-dial"
              label="Country dial code"
              hideLabel
              compact
              options={dialOptions}
              value={dialCountry}
              onChange={(v) => {
                setDialTouched(true);
                setDialCountry(v);
              }}
              placeholder="+ code"
              display={(o) => o.label.split(' ')[0]!}
              error={errors.dial}
            />
            <Field
              id="mk-whatsapp"
              label="WhatsApp number"
              type="tel"
              value={whatsapp}
              onChange={setWhatsapp}
              error={errors.whatsapp}
              autoComplete="tel-national"
              placeholder="712 345 678"
              required={false}
              hint="Optional. Used for the Chat on WhatsApp button on your profile."
            />
          </div>
        </fieldset>

        <button type="submit" className="btn btn--ink btn--block">
          CREATE PROFILE
        </button>
        <p className="small muted center">Your profile is saved in this browser. You can reset it any time from the dashboard.</p>
      </form>
    </section>
  );
}
