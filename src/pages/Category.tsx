import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, getCategory } from '../data/categories';
import { creditUrl, photoUrl } from '../data/photos';
import { ExternalLink } from '../components/Layout';
import { Words, Ticker, TONES } from '../components/Kinetic';

export function CategoryPage() {
  const { slug } = useParams();
  const cat = getCategory(slug);

  useEffect(() => {
    document.title = cat ? `${cat.title} / ${cat.sector} | Motion` : 'Not found | Motion';
    return () => {
      document.title = 'Motion | The African creator network';
    };
  }, [cat]);

  if (!cat) return <NotFound />;
  const idx = CATEGORIES.indexOf(cat);
  const next = CATEGORIES[(idx + 1) % CATEGORIES.length]!;

  return (
    <article className="category" data-tone={TONES[cat.slug]}>
      <header className="category__hero">
        <div className="category__media">
          <img
            src={photoUrl(cat.photo, 1920, 1100)}
            srcSet={[900, 1400, 1920].map((w) => `${photoUrl(cat.photo, w, Math.round(w * 0.6))} ${w}w`).join(', ')}
            sizes="100vw"
            alt={cat.photo.alt}
            fetchPriority="high"
          />
        </div>
        <div className="hero__veil" aria-hidden="true" />
        <div className="category__intro">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/">MOTION</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#categories">CATEGORIES</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{cat.sector.toUpperCase()}</span>
          </nav>
          <p className="eyebrow eyebrow--light">{cat.kicker}</p>
          <h1 className="hero__title category__title" aria-label={cat.title}>
            <span className="line" aria-hidden="true">
              <span>{cat.title}</span>
            </span>
          </h1>
          <p className="category__headline">
            <em>{cat.headline}</em>
          </p>
        </div>
        <a className="credit credit--light category__credit" href={creditUrl(cat.photo)} target="_blank" rel="noopener noreferrer">
          PHOTO @{cat.photo.handle} / UNSPLASH<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>

      <Ticker tone={TONES[cat.slug]!} items={[...new Set(cat.products.map((p) => p.brand))]} speed={32} />

      <section className="category__overview" aria-labelledby="overview-title">
        <h2 id="overview-title" className="eyebrow">
          SECTOR OVERVIEW / {cat.sector.toUpperCase()}
        </h2>
        <div className="category__overview-body">
          {cat.overview.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="picks-title">
        <div className="section__head">
          <p className="eyebrow">SIX PRODUCTS / {cat.title.toUpperCase()}</p>
          <h2 id="picks-title" className="display">
            <Words text="Products to" accent="know." />
          </h2>
          <p className="muted section__aside">Product photos and links come from each brand’s official store. Links open in a new tab.</p>
        </div>
        <ul className="product-grid">
          {cat.products.map((p, i) => (
            <li key={p.url} className="product">
              <div className={`product__media${p.fit === 'cover' ? ' is-cover' : ''}`}>
                <img src={p.image} alt={p.alt} loading={i < 3 ? 'eager' : 'lazy'} width={400} height={400} />
                <span className="product__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="product__brand eyebrow">{p.brand.toUpperCase()}</p>
              <h3 className="product__name">{p.name}</h3>
              <p className="product__desc">{p.description}</p>
              <ExternalLink href={p.url} className="text-link">
                VISIT {p.brand.toUpperCase()}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>

      <nav className="next-cat" aria-label="Other categories">
        <p className="eyebrow">NEXT CATEGORY</p>
        <Link to={`/category/${next.slug}`} className="next-cat__link" data-tone={TONES[next.slug]}>
          {next.title} <span className="muted">/ {next.sector}</span>
        </Link>
        <ul className="next-cat__all">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link to={`/category/${c.slug}`} aria-current={c.slug === cat.slug ? 'page' : undefined}>
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}

export function NotFound() {
  return (
    <section className="section notfound">
      <p className="eyebrow">ERROR / 404</p>
      <h1 className="display display--xl">Out of frame.</h1>
      <p className="muted">That page does not exist. Try one of the categories instead.</p>
      <ul className="next-cat__all">
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link to={`/category/${c.slug}`}>{c.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="/" className="btn btn--ink">
        BACK HOME
      </Link>
    </section>
  );
}
