import { Link } from 'react-router-dom';
import { PHOTOS, photoUrl, creditUrl, type Photo } from '../data/photos';
import { CATEGORIES } from '../data/categories';
import { useUI, ExternalLink } from '../components/Layout';
import { useStore } from '../state/store';

function Credit({ p, light }: { p: Photo; light?: boolean }) {
  return (
    <a className={`credit${light ? ' credit--light' : ''}`} href={creditUrl(p)} target="_blank" rel="noopener noreferrer">
      PHOTO @{p.handle} / UNSPLASH<span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

const HERO: { p: Photo; label: string; n: string }[] = [
  { p: PHOTOS.heroAfro, label: 'PORTRAIT', n: '01' },
  { p: PHOTOS.heroCollar, label: 'STYLE STUDY', n: '02' },
  { p: PHOTOS.heroLaptop, label: 'CREATOR AT WORK', n: '03' },
];

const CAMPAIGNS = [
  {
    p: PHOTOS.careCream,
    tag: 'PERSONAL CARE',
    title: 'Soft light, strong stories.',
    body: 'Routine-led skincare content: real texture, natural light and a creator explaining what actually works for her skin.',
    to: '/category/beauty-and-care',
  },
  {
    p: PHOTOS.cameraMan,
    tag: 'DIGITAL',
    title: 'Room for the idea.',
    body: 'Behind the lens with the people who shoot, edit and publish. Campaigns that give creators the brief and the freedom.',
    to: '/category/tech-and-culture',
  },
  {
    p: PHOTOS.bakerChef,
    tag: 'LIVING',
    title: 'Made to be shared.',
    body: 'Recipe-led storytelling from home kitchens, where a product earns its place by being used, not just shown.',
    to: '/category/food-and-living',
  },
];

const BRANDS = [
  'Pattern Beauty', 'Mielle', 'UOMA Beauty', 'Bread Beauty Supply', 'Alaffia', 'The Lip Bar',
  'Thebe Magugu', 'MaXhosa Africa', 'Andrea Iyamah', 'lemlem', 'Christie Brown', 'Orange Culture',
  'Yolélé', 'Kahawa 1893', 'Brundo', 'Bolé Road Textiles', 'oraimo', 'itel',
];

export function Home() {
  const { openMenu } = useUI();
  const { profile } = useStore();
  const featured = CATEGORIES.map((c) => ({ cat: c, product: c.products[c.slug === 'fashion' ? 0 : 1]! }));

  return (
    <>
      {/* HERO */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__ambient" aria-hidden="true" />
        <p className="hero__vertical" aria-hidden="true">
          CREATORS / BRANDS / CULTURE
        </p>
        <div className="hero__inner">
          <p className="eyebrow eyebrow--light">THE AFRICAN CREATOR NETWORK</p>
          <p className="launch-badge">
            <span className="launch-badge__dot" aria-hidden="true" />
            LAUNCHING SOON
          </p>
          <h1 id="hero-title" className="hero__title">
            Welcome to
            <br />
            Motion
          </h1>
          <p className="hero__lede">
            Where the people shaping culture meet the brands ready to move with them. A creator network for African creators, built for
            what comes next.
          </p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--light" onClick={() => openMenu(true)}>
              JOIN THE NETWORK
            </button>
            <Link to="/#categories" className="btn btn--ghost-light">
              EXPLORE CATEGORIES
            </Link>
          </div>
        </div>
        <ul className="hero__cards" aria-label="Featured photographs">
          {HERO.map(({ p, label, n }, i) => (
            <li key={p.id} className={`hero-card hero-card--${i}`}>
              <figure>
                <img src={photoUrl(p, 640, 760)} alt={p.alt} width={320} height={380} loading="eager" fetchPriority={i < 2 ? 'high' : 'auto'} />
                <figcaption>
                  <span>{label}</span>
                  <span>{n} / 03</span>
                </figcaption>
              </figure>
              <Credit p={p} light />
            </li>
          ))}
        </ul>
      </section>

      {/* CAMPAIGNS */}
      <section className="section" id="campaigns" aria-labelledby="campaigns-title">
        <div className="section__head">
          <p className="eyebrow">THE MOTION EDIT / 01</p>
          <h2 id="campaigns-title" className="display">
            Campaigns in motion.
          </h2>
          <p className="muted section__aside">Editorial showcases of the work the network is built for: honest, creator-led and made for the feed.</p>
        </div>
        <div className="campaigns">
          {CAMPAIGNS.map((c, i) => (
            <article key={c.title} className="campaign">
              <Link to={c.to} className="campaign__media" aria-label={`${c.title} Open the ${c.tag.toLowerCase()} category`}>
                <img src={photoUrl(c.p, 900, 1000)} alt={c.p.alt} loading="lazy" width={450} height={500} />
              </Link>
              <div className="campaign__meta">
                <span className="eyebrow">{c.tag}</span>
                <span className="eyebrow">0{i + 1} / 03</span>
              </div>
              <h3 className="campaign__title">{c.title}</h3>
              <p className="muted small">{c.body}</p>
              <Credit p={c.p} />
            </article>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section section--alabaster" id="categories" aria-labelledby="categories-title">
        <div className="section__head">
          <p className="eyebrow">FIND YOUR FREQUENCY / 02</p>
          <h2 id="categories-title" className="display">
            Every voice has a lane.
          </h2>
          <p className="muted section__aside">Four sectors, each with its own page of products worth knowing. Select one to open it.</p>
        </div>
        <ul className="cat-grid">
          {CATEGORIES.map((c, i) => (
            <li key={c.slug}>
              <Link to={`/category/${c.slug}`} className="cat-card">
                <span className="cat-card__media">
                  <img src={photoUrl(c.photo, 700, 820)} alt={c.photo.alt} loading="lazy" width={350} height={410} />
                </span>
                <span className="cat-card__row">
                  <span className="eyebrow">{String(i + 1).padStart(2, '0')} / {c.sector.toUpperCase()}</span>
                  <span className="cat-card__open">OPEN</span>
                </span>
                <span className="cat-card__title">{c.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* EDITORIAL SPLIT */}
      <section className="split" aria-labelledby="split-title">
        <div className="split__text">
          <p className="eyebrow">CREATOR FIRST / 03</p>
          <h2 id="split-title" className="display">
            Style with a<br />
            point of view.
          </h2>
          <p className="muted">
            Motion connects marketers and storytellers with the brands that fit their voice. Build a profile, publish your work, and let
            partners find you by category and region.
          </p>
          <Link to={profile ? '/dashboard' : '/join/marketer'} className="btn btn--ink">
            {profile ? 'GO TO DASHBOARD' : 'BECOME A MARKETER'}
          </Link>
        </div>
        <figure className="split__media">
          <img src={photoUrl(PHOTOS.portraitOrange, 1100, 1100)} alt={PHOTOS.portraitOrange.alt} loading="lazy" width={550} height={550} />
          <figcaption>
            <Credit p={PHOTOS.portraitOrange} />
          </figcaption>
        </figure>
      </section>

      {/* PRODUCTS TO KNOW */}
      <section className="section" aria-labelledby="products-title">
        <div className="section__head">
          <p className="eyebrow">THE MOTION EDIT / 04</p>
          <h2 id="products-title" className="display">
            Products to know.
          </h2>
          <p className="muted section__aside">One pick from each category. Every product links to the brand’s own store.</p>
        </div>
        <ul className="product-grid product-grid--4">
          {featured.map(({ cat, product }) => (
            <li key={product.url} className="product">
              <div className={`product__media${product.fit === 'cover' ? ' is-cover' : ''}`}>
                <img src={product.image} alt={product.alt} loading="lazy" width={400} height={400} />
              </div>
              <p className="eyebrow">{cat.title.toUpperCase()}</p>
              <h3 className="product__name">{product.name}</h3>
              <p className="product__brand">{product.brand}</p>
              <div className="product__links">
                <ExternalLink href={product.url} className="text-link">
                  VIEW PRODUCT
                </ExternalLink>
                <Link to={`/category/${cat.slug}`} className="text-link text-link--muted">
                  MORE IN {cat.title.toUpperCase()}
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* BRAND HIGHLIGHTS */}
      <section className="section section--alabaster brands" aria-labelledby="brands-title">
        <div className="section__head">
          <p className="eyebrow">BRAND HIGHLIGHTS / 05</p>
          <h2 id="brands-title" className="display">
            In good company.
          </h2>
          <p className="muted section__aside">Independent labels featured across our category edits. Featured for reference; not paid placements.</p>
        </div>
        <ul className="brand-list">
          {BRANDS.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="cta" aria-labelledby="cta-title">
        <img className="cta__bg" src={photoUrl(PHOTOS.fieldWoman, 1800, 900)} alt={PHOTOS.fieldWoman.alt} loading="lazy" />
        <div className="cta__veil" aria-hidden="true" />
        <div className="cta__inner glass">
          <p className="eyebrow">JOIN US / 06</p>
          <h2 id="cta-title" className="display">
            Move with us.
          </h2>
          <p>Partners and distributors can join the launch waitlist. Marketers can sign up and start publishing today.</p>
          <div className="hero__ctas">
            <button type="button" className="btn btn--ink" onClick={() => openMenu(true)}>
              CHOOSE YOUR ROLE
            </button>
            <Link to={profile ? '/dashboard' : '/join/marketer'} className="btn btn--ghost">
              {profile ? 'DASHBOARD' : 'MARKETER SIGN-UP'}
            </Link>
          </div>
          <Credit p={PHOTOS.fieldWoman} />
        </div>
      </section>
    </>
  );
}
