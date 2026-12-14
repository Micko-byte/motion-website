import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES, getCategory } from '../data/categories';
import { creditUrl, photoUrl } from '../data/photos';
import { ExternalLink } from '../components/Layout';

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
    <article className="category">
      <header className="category__hero">
        <div className="category__intro">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link to="/">MOTION</Link>
            <span aria-hidden="true">/</span>
            <Link to="/#categories">CATEGORIES</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{cat.sector.toUpperCase()}</span>
          </nav>
          <p className="eyebrow">{cat.kicker}</p>
          <h1 className="display display--xl">{cat.title}</h1>
          <p className="category__headline">{cat.headline}</p>
        </div>
        <figure className="category__media">
          <img src={photoUrl(cat.photo, 1200, 900)} alt={cat.photo.alt} width={600} height={450} />
          <figcaption>
            <a className="credit" href={creditUrl(cat.photo)} target="_blank" rel="noopener noreferrer">
              PHOTO @{cat.photo.handle} / UNSPLASH<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </figcaption>
        </figure>
      </header>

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
            Products to know.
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
        <Link to={`/category/${next.slug}`} className="next-cat__link">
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
