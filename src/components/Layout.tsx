import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDialog } from './useDialog';
import { WaitlistModal, type WaitlistRole } from './WaitlistModal';
import { CATEGORIES } from '../data/categories';
import { useStore } from '../state/store';
import { FillWord, reduced, useScrollLean } from './Kinetic';
import { PHOTOS, creditUrl } from '../data/photos';

const REVEAL =
  '.section__head, .faces__text, .faces__img, .campaign__media, .campaign__body, .cat-card__media, .split__media, .split__text, .product__media, .product__body, .category__overview, .brand-list, .next-cat, .cta__inner';

type UI = { openMenu: (focusJoin?: boolean) => void; openWaitlist: (role: WaitlistRole) => void };
const UICtx = createContext<UI | null>(null);
export const useUI = () => useContext(UICtx)!;

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusJoin, setFocusJoin] = useState(false);
  const [waitlist, setWaitlist] = useState<WaitlistRole | null>(null);
  const location = useLocation();

  const openMenu = useCallback((join = false) => {
    setFocusJoin(join);
    setMenuOpen(true);
  }, []);
  const openWaitlist = useCallback((role: WaitlistRole) => {
    setMenuOpen(false);
    // wait for the drawer to release focus before opening the modal
    window.setTimeout(() => setWaitlist(role), 60);
  }, []);

  // close the drawer on route change, and honour #hash scrolling
  useEffect(() => {
    setMenuOpen(false);
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [location.pathname, location.hash]);

  const dark = location.pathname === '/' || location.pathname.startsWith('/category/');
  useScrollLean();

  // Editorial scroll reveals: images wipe open, text rises, once per element.
  useEffect(() => {
    if (reduced() || !('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }),
      // threshold 0: Chrome folds a target's own clip-path into its ratio, so a fully
      // clipped (unrevealed) image always reports 0 and a higher threshold never fires.
      { rootMargin: '0px 0px -10% 0px', threshold: 0 },
    );
    const t = window.setTimeout(() => {
      document.querySelectorAll(REVEAL).forEach((el) => {
        if (!el.classList.contains('is-in')) io.observe(el);
      });
    }, 30);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, [location.pathname]);

  return (
    <UICtx.Provider value={{ openMenu, openWaitlist }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header onMenu={() => openMenu(false)} onJoin={() => openMenu(true)} overHero={dark} />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <NavDrawer open={menuOpen} focusJoin={focusJoin} onClose={() => setMenuOpen(false)} onWaitlist={openWaitlist} />
      <WaitlistModal role={waitlist} onClose={() => setWaitlist(null)} />
    </UICtx.Provider>
  );
}

function Header({ onMenu, onJoin, overHero }: { onMenu: () => void; onJoin: () => void; overHero: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const { profile } = useStore();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`site-header${overHero && !scrolled ? ' is-over-hero' : ''}${scrolled ? ' is-scrolled' : ''}`}>
      <Link to="/" className="wordmark" aria-label="Motion, home">
        MOTION
      </Link>
      <nav className="site-header__links" aria-label="Primary">
        <Link to="/#campaigns">CAMPAIGNS</Link>
        <Link to="/#categories">CATEGORIES</Link>
        {profile ? <Link to="/dashboard">DASHBOARD</Link> : <button type="button" onClick={onJoin}>JOIN US</button>}
      </nav>
      <button type="button" className="menu-trigger" onClick={onMenu} aria-haspopup="dialog">
        MENU
      </button>
    </header>
  );
}

function NavDrawer({
  open,
  focusJoin,
  onClose,
  onWaitlist,
}: {
  open: boolean;
  focusJoin: boolean;
  onClose: () => void;
  onWaitlist: (r: WaitlistRole) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const joinRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { profile } = useStore();
  useDialog(open, onClose, ref);
  useEffect(() => {
    if (open && focusJoin) window.setTimeout(() => joinRef.current?.focus(), 60);
  }, [open, focusJoin]);

  return (
    <div className={`drawer-root${open ? ' is-open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="backdrop" onClick={onClose} />
      <aside className="drawer glass" role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={ref}>
        <div className="drawer__top">
          <span className="eyebrow">MOTION / INDEX</span>
          <button type="button" className="text-btn" onClick={onClose} data-autofocus={!focusJoin || undefined}>
            CLOSE
          </button>
        </div>
        <h2 id="drawer-title" className="drawer__title">
          Explore.
        </h2>
        <nav className="drawer__nav" aria-label="Site">
          <NavLink to="/" end>
            <span className="idx">00</span> Home
          </NavLink>
          {CATEGORIES.map((c, i) => (
            <NavLink key={c.slug} to={`/category/${c.slug}`}>
              <span className="idx">{String(i + 1).padStart(2, '0')}</span> {c.title}
              <span className="drawer__sector">{c.sector}</span>
            </NavLink>
          ))}
          {profile && (
            <NavLink to="/dashboard">
              <span className="idx">05</span> Marketer dashboard
            </NavLink>
          )}
        </nav>

        <div className="drawer__join" id="join-us">
          <h3 className="drawer__subtitle">Join us.</h3>
          <p className="muted small">Pick the role that fits. Partners and distributors join the launch waitlist; marketers can start today.</p>
          <ul className="role-list">
            <li>
              <button type="button" className="role-row" ref={joinRef} onClick={() => onWaitlist('partner')}>
                <span>
                  <strong>Partner</strong>
                  <span className="muted small">Brands funding campaigns with creators</span>
                </span>
                <span className="role-row__cta">WAITLIST</span>
              </button>
            </li>
            <li>
              <button type="button" className="role-row" onClick={() => onWaitlist('distributor')}>
                <span>
                  <strong>Distributor</strong>
                  <span className="muted small">Moving product across markets</span>
                </span>
                <span className="role-row__cta">WAITLIST</span>
              </button>
            </li>
            <li>
              <button
                type="button"
                className="role-row"
                onClick={() => {
                  onClose();
                  navigate(profile ? '/dashboard' : '/join/marketer');
                }}
              >
                <span>
                  <strong>Marketer</strong>
                  <span className="muted small">Creators and storytellers building audiences</span>
                </span>
                <span className="role-row__cta">{profile ? 'DASHBOARD' : 'SIGN UP'}</span>
              </button>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}

function Footer() {
  const { openMenu } = useUI();
  const credits = Object.values(PHOTOS);
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div>
          <p className="wordmark wordmark--lg">MOTION</p>
          <p className="muted small">A creator network for African creators and the brands ready to move with them.</p>
        </div>
        <nav aria-label="Categories">
          <p className="eyebrow">CATEGORIES</p>
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`}>
              {c.title}
            </Link>
          ))}
        </nav>
        <nav aria-label="Network">
          <p className="eyebrow">NETWORK</p>
          <button type="button" className="link-btn" onClick={() => openMenu(true)}>
            Join us
          </button>
          <Link to="/join/marketer">Marketer sign-up</Link>
          <Link to="/#campaigns">Campaigns</Link>
        </nav>
      </div>
      <details className="credits">
        <summary>PHOTOGRAPHY CREDITS</summary>
        <p className="small muted">
          Photographs of people are real, unedited stock from Unsplash, used under the Unsplash License. Product images belong to the
          named brands and link to their official stores.
        </p>
        <ul>
          {credits.map((p) => (
            <li key={p.id}>
              <a href={creditUrl(p)} target="_blank" rel="noopener noreferrer">
                @{p.handle} on Unsplash<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </details>
      <FillWord text="MOTION" />
      <p className="site-footer__base small muted">© {new Date().getFullYear()} Motion. Built for what moves next.</p>
    </footer>
  );
}

export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
