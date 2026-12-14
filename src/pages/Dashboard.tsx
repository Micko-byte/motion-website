import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { initials, relativeTime, sanitizePhone, useStore, type MarketerProfile, type Post, type Socials } from '../state/store';
import { CATEGORIES } from '../data/categories';
import { useDialog } from '../components/useDialog';

type View = 'feed' | 'profile' | 'network';

const SOCIAL_META: { key: keyof Socials; label: string; base: string }[] = [
  { key: 'instagram', label: 'INSTAGRAM', base: 'https://instagram.com/' },
  { key: 'twitter', label: 'X / TWITTER', base: 'https://x.com/' },
  { key: 'tiktok', label: 'TIKTOK', base: 'https://www.tiktok.com/@' },
  { key: 'linkedin', label: 'LINKEDIN', base: 'https://www.linkedin.com/in/' },
];

export function socialHref(value: string, base: string) {
  const v = value.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[\w.-]+\.[a-z]{2,}\//i.test(v)) return `https://${v}`;
  return base + v.replace(/^@/, '');
}

const NETWORK = [
  { name: 'Adaeze Nwosu', username: 'adaeze.creates', focus: 'Beauty & care', country: 'Nigeria' },
  { name: 'Kwame Mensah', username: 'kwame.frames', focus: 'Food & living', country: 'Ghana' },
  { name: 'Naledi Dlamini', username: 'naledi.styles', focus: 'Fashion', country: 'South Africa' },
  { name: 'Brian Otieno', username: 'brian.builds', focus: 'Tech & culture', country: 'Kenya' },
  { name: 'Salma Benali', username: 'salma.studio', focus: 'Fashion', country: 'Morocco' },
];

export function Dashboard() {
  const { profile, posts, signOut } = useStore();
  const [view, setView] = useState<View>('feed');
  const navigate = useNavigate();
  const mainRef = useRef<HTMLDivElement>(null);
  const [confirmOut, setConfirmOut] = useState(false);

  useEffect(() => {
    document.title = 'Marketer dashboard | Motion';
  }, []);

  if (!profile) return <Navigate to="/join/marketer" replace />;

  const go = (v: View) => {
    setView(v);
    mainRef.current?.focus({ preventScroll: true });
    if (window.innerWidth < 900) mainRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // An on-page confirmation rather than window.confirm(), which embedded browsers and previews often block.
  const doSignOut = () => {
    setConfirmOut(false);
    signOut();
    navigate('/join/marketer');
  };

  const myImages = posts.filter((p) => p.mine && p.image).slice(0, 4);

  return (
    <div className="dash">
      <div className="dash__ambient" aria-hidden="true" />
      <aside className="dash__nav" aria-label="Dashboard">
        <p className="eyebrow dash__nav-title">MARKETER / DASHBOARD</p>
        <nav>
          <ul>
            {(['feed', 'profile', 'network'] as View[]).map((v) => (
              <li key={v}>
                <button type="button" className={`dash__tab${view === v ? ' is-active' : ''}`} aria-current={view === v ? 'page' : undefined} onClick={() => go(v)}>
                  {v.toUpperCase()}
                </button>
              </li>
            ))}
            <li>
              <button type="button" className="dash__tab dash__tab--out" onClick={() => setConfirmOut(true)}>
                SIGN OUT
              </button>
            </li>
          </ul>
        </nav>
        <p className="small muted dash__nav-note">SIGN OUT also resets your saved profile and posts so you can restart onboarding.</p>
      </aside>

      {confirmOut && <ConfirmSignOut onConfirm={doSignOut} onCancel={() => setConfirmOut(false)} />}

      <div className="dash__main" ref={mainRef} tabIndex={-1} aria-label={`${view} view`}>
        <MediaSlots images={myImages} />
        {view === 'feed' && <Feed posts={posts} profile={profile} />}
        {view === 'profile' && <ProfilePanel profile={profile} detailed />}
        {view === 'network' && <NetworkPanel detailed />}
      </div>

      <aside className="dash__side" aria-label="Profile and network summary">
        <ProfilePanel profile={profile} />
        <NetworkPanel />
      </aside>
    </div>
  );
}

function MediaSlots({ images }: { images: Post[] }) {
  return (
    <section aria-label="Media slots" className="slots">
      {[0, 1, 2, 3].map((i) => {
        const p = images[i];
        return (
          <div key={i} className={`slot${p ? ' is-filled' : ''}`}>
            {p ? (
              <img src={p.image} alt={`Image from your post: ${p.text ? p.text.slice(0, 80) : 'untitled post'}`} />
            ) : (
              <span className="slot__label">MEDIA SLOT {String(i + 1).padStart(2, '0')}</span>
            )}
          </div>
        );
      })}
    </section>
  );
}

async function downscale(file: File, max = 1280): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = () => rej(new Error('Could not read that image.'));
      i.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', 0.82);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Composer({ profile }: { profile: MarketerProfile }) {
  const { addPost, storageWarning } = useStore();
  const [text, setText] = useState('');
  const [image, setImage] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const MAX = 500;

  async function onFile(f?: File) {
    setError('');
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('Attach an image file (JPG, PNG, WebP or GIF).');
      return;
    }
    if (f.size > 15 * 1024 * 1024) {
      setError('That image is larger than 15 MB. Choose a smaller one.');
      return;
    }
    setBusy(true);
    try {
      setImage(await downscale(f));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!text.trim() && !image) {
      setError('Write something or attach an image before publishing.');
      return;
    }
    addPost(text.trim(), image);
    setText('');
    setImage(undefined);
    setError('');
  }

  return (
    <form className="composer glass-card" onSubmit={submit} aria-labelledby="composer-title">
      <div className="composer__head">
        <span className="monogram monogram--sm" aria-hidden="true">
          {initials(profile.fullName)}
        </span>
        <h2 id="composer-title" className="h4">
          Create post
        </h2>
      </div>
      <label htmlFor="composer-text" className="sr-only">
        Post text
      </label>
      <textarea
        id="composer-text"
        className="input composer__text"
        rows={3}
        maxLength={MAX}
        placeholder="Share a campaign win, an open brief or a collaboration call..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-describedby="composer-count"
      />
      {image && (
        <div className="composer__preview">
          <img src={image} alt="Preview of the image attached to your post" />
          <button type="button" className="text-btn" onClick={() => setImage(undefined)}>
            REMOVE IMAGE
          </button>
        </div>
      )}
      {(error || storageWarning) && (
        <p className="field__error" role="alert">
          {error || storageWarning}
        </p>
      )}
      <div className="composer__bar">
        <input ref={fileRef} id="composer-file" type="file" accept="image/*" className="sr-only" tabIndex={-1} onChange={(e) => onFile(e.target.files?.[0])} />
        <button type="button" className="btn btn--ghost btn--sm" onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? 'PROCESSING...' : '+ ATTACH IMAGE'}
        </button>
        <span id="composer-count" className="small muted">
          {text.length} / {MAX}
        </span>
        <button type="submit" className="btn btn--ink btn--sm">
          PUBLISH POST
        </button>
      </div>
    </form>
  );
}

function Feed({ posts, profile }: { posts: Post[]; profile: MarketerProfile }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const t = window.setInterval(() => tick((n) => n + 1), 30_000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <>
      <Composer profile={profile} />
      <h2 className="eyebrow feed__title">LATEST IN YOUR FEED</h2>
      <ol className="feed" aria-label="Posts">
        {posts.map((p) => (
          <li key={p.id}>
            <PostCard post={p} />
          </li>
        ))}
      </ol>
    </>
  );
}

function PostCard({ post }: { post: Post }) {
  const { toggleLike, toggleRepost, share } = useStore();
  const [shareNote, setShareNote] = useState('');

  async function onShare() {
    const text = `${post.authorName} (@${post.username}) on Motion: ${post.text}\n${window.location.origin}`;
    const done = (note: string) => {
      share(post.id);
      setShareNote(note);
      window.setTimeout(() => setShareNote(''), 2400);
    };
    // 1. The device's own share sheet (phones, some desktops). If the visitor cancels, stop there.
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Motion post', text });
        return done('Shared');
      } catch (e) {
        if ((e as Error).name === 'AbortError') return;
        // Share sheet unavailable or refused here: fall through to copying.
      }
    }
    // 2. The clipboard API.
    try {
      await navigator.clipboard.writeText(text);
      return done('Copied to clipboard');
    } catch {
      // Blocked (no focus, permissions): try the older copy route.
    }
    // 3. Copy from a hidden text box, which works in browsers that block the clipboard API.
    const box = document.createElement('textarea');
    box.value = text;
    box.setAttribute('readonly', '');
    box.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(box);
    box.select();
    const ok = document.execCommand('copy');
    box.remove();
    if (ok) return done('Copied to clipboard');
    setShareNote('Copy failed. Select the post text to copy it.');
    window.setTimeout(() => setShareNote(''), 3200);
  }

  return (
    <article className="post glass-card" aria-labelledby={`${post.id}-author`}>
      <header className="post__head">
        <span className="monogram monogram--sm" aria-hidden="true">
          {initials(post.authorName)}
        </span>
        <div className="post__who">
          <span id={`${post.id}-author`} className="post__name">
            {post.authorName}
          </span>
          <span className="small muted">
            @{post.username} <span aria-hidden="true">/</span> <time dateTime={new Date(post.createdAt).toISOString()}>{relativeTime(post.createdAt)}</time>
          </span>
        </div>
      </header>
      {post.text && <p className="post__text">{post.text}</p>}
      {post.image && <img className="post__img" src={post.image} alt={`Image attached by ${post.authorName}`} loading="lazy" />}
      <div className="post__actions">
        <button type="button" className={`post__act${post.liked ? ' is-on' : ''}`} aria-pressed={!!post.liked} onClick={() => toggleLike(post.id)}>
          LIKE <span className="post__count">{post.likes}</span>
        </button>
        <button type="button" className={`post__act${post.reposted ? ' is-on' : ''}`} aria-pressed={!!post.reposted} onClick={() => toggleRepost(post.id)}>
          REPOST <span className="post__count">{post.reposts}</span>
        </button>
        <button type="button" className="post__act" onClick={onShare}>
          SHARE <span className="post__count">{post.shares}</span>
        </button>
        <span className="small muted post__note" role="status">
          {shareNote}
        </span>
      </div>
    </article>
  );
}

function ProfilePanel({ profile, detailed }: { profile: MarketerProfile; detailed?: boolean }) {
  const { posts } = useStore();
  const mine = posts.filter((p) => p.mine);
  const wa = profile.whatsapp ? sanitizePhone(profile.dialCode, profile.whatsapp) : '';
  const links = SOCIAL_META.map((s) => ({ ...s, value: profile.socials[s.key], href: socialHref(profile.socials[s.key], s.base) })).filter((s) => s.href);

  return (
    <section className={`profile glass-card${detailed ? ' profile--detailed' : ''}`} aria-labelledby={detailed ? 'pf-title-d' : 'pf-title'}>
      <div className="profile__top">
        <span className="monogram" aria-hidden="true">
          {initials(profile.fullName)}
        </span>
        <div>
          <h2 id={detailed ? 'pf-title-d' : 'pf-title'} className="profile__name">
            {profile.fullName}
          </h2>
          <p className="profile__user">@{profile.username}</p>
          <p className="small muted profile__email">{profile.email}</p>
        </div>
      </div>
      <p className="region-pill">
        <span className="sr-only">Region: </span>
        {profile.country.toUpperCase()}
      </p>
      <div className="profile__socials">
        <p className="eyebrow">CONNECTED ACCOUNTS</p>
        {links.length ? (
          <ul>
            {links.map((l) => (
              <li key={l.key}>
                <a href={l.href!} target="_blank" rel="noopener noreferrer">
                  <span className="eyebrow">{l.label}</span>
                  <span className="profile__handle">{l.value}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="small muted">No social accounts connected yet.</p>
        )}
      </div>
      {wa ? (
        <a className="btn btn--ghost btn--sm btn--block" href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
          Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <p className="small muted">Add a WhatsApp number at sign-up to enable Chat on WhatsApp.</p>
      )}
      {detailed && (
        <dl className="stats">
          <div>
            <dt>POSTS</dt>
            <dd>{mine.length}</dd>
          </div>
          <div>
            <dt>IMAGES</dt>
            <dd>{mine.filter((p) => p.image).length}</dd>
          </div>
          <div>
            <dt>LIKES RECEIVED</dt>
            <dd>{mine.reduce((n, p) => n + p.likes, 0)}</dd>
          </div>
          <div>
            <dt>MEMBER SINCE</dt>
            <dd>{new Date(profile.createdAt).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</dd>
          </div>
        </dl>
      )}
      {detailed && (
        <p className="small muted">
          Want to change these details? Use SIGN OUT to reset, then <Link to="/join/marketer">sign up again</Link>.
        </p>
      )}
    </section>
  );
}

function NetworkPanel({ detailed }: { detailed?: boolean }) {
  const list = detailed ? NETWORK : NETWORK.slice(0, 3);
  return (
    <section className="network glass-card" aria-labelledby={detailed ? 'nw-title-d' : 'nw-title'}>
      <div className="network__head">
        <h2 id={detailed ? 'nw-title-d' : 'nw-title'} className="h4">
          Network
        </h2>
        <span className="eyebrow">{NETWORK.length} CREATORS</span>
      </div>
      <p className="small muted">Example creators to show how the network will look at launch.</p>
      <ul className="network__list">
        {list.map((n) => (
          <li key={n.username}>
            <span className="monogram monogram--sm" aria-hidden="true">
              {initials(n.name)}
            </span>
            <span className="network__who">
              <span className="post__name">{n.name}</span>
              <span className="small muted">
                @{n.username} / {n.focus}
              </span>
            </span>
            <span className="region-pill region-pill--sm">{n.country.toUpperCase()}</span>
          </li>
        ))}
      </ul>
      {detailed && (
        <>
          <p className="eyebrow">BROWSE BY CATEGORY</p>
          <ul className="next-cat__all">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function ConfirmSignOut({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(true, onCancel, ref);
  return (
    <div className="modal-root">
      <div className="backdrop" onClick={onCancel} />
      <div className="modal glass modal--confirm" role="alertdialog" aria-modal="true" aria-labelledby="so-title" aria-describedby="so-body" ref={ref}>
        <p className="eyebrow">MOTION / SIGN OUT</p>
        <h2 id="so-title" className="modal__title">
          Sign out and <em>reset?</em>
        </h2>
        <p id="so-body" className="modal__body">
          This clears your marketer profile and posts from this browser and restarts onboarding. It cannot be undone.
        </p>
        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onCancel} data-autofocus>
            CANCEL
          </button>
          <button type="button" className="btn btn--ink" onClick={onConfirm}>
            YES, SIGN OUT
          </button>
        </div>
      </div>
    </div>
  );
}
