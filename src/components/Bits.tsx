import Link from 'next/link';
import Image from 'next/image';
import type { Faq, Service } from '@/content/services';
import { JsonLd } from './JsonLd';
import { breadcrumbLd } from '@/lib/seo';

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((it, i) => (
            <li key={it.path}>
              {i < items.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}

export function ServiceCard({ s }: { s: Service }) {
  return (
    <Link href={`/services/${s.slug}`} className="svc-card">
      <h3>{s.name}</h3>
      <p>{s.short}</p>
    </Link>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}<span className="faq-plus" aria-hidden="true" /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({ title = 'Talk to us about your project', text = 'Free 30-minute consultation. We reply within one business day.' }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="container cta-band__inner">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-band__actions">
          <Link href="/book" className="btn btn-light btn-lg">Book a consultation</Link>
          <Link href="/pricing" className="btn btn-outline-light btn-lg">Plans</Link>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, image, crumbs, children }: { eyebrow: string; title: string; text: string; image?: string; crumbs?: { name: string; path: string }[]; children?: React.ReactNode }) {
  return (
    <section className={`page-hero${image ? ' page-hero--img' : ''}`}>
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          {crumbs && <Breadcrumbs items={crumbs} />}
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{text}</p>
          {children}
        </div>
        {image && (
          <div className="page-hero__media">
            <Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 520px" priority />
          </div>
        )}
      </div>
    </section>
  );
}

export function Check({ children }: { children: React.ReactNode }) {
  return <li className="check">{children}</li>;
}

/** How a piece of work runs, from first call to ongoing care (homepage and every service page). */
export const PROCESS = [
  { title: 'Free consultation', text: 'A 30-minute call about your goals, your systems and what is getting in the way.' },
  { title: 'Proposal', text: 'A short written plan with scope, timeline and price within two business days.' },
  { title: 'Onboarding', text: 'Secure access, documentation and one named contact in your first week.' },
  { title: 'Build or set up', text: 'Work in small, reviewed steps, so you see progress early and can change course.' },
  { title: 'Test and launch', text: 'Everything is tested before it goes live, with a planned launch and a way back.' },
  { title: 'Support', text: 'Ongoing care on a monthly plan or by the hour, tracked and reported monthly.' },
];

export function ProcessSteps() {
  return (
    <ol className="steps steps--6">
      {PROCESS.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
    </ol>
  );
}

export type Review = { quote: string; name: string; role: string; company: string; show: boolean };

/** Client reviews from Admin > Homepage > Client reviews. Nothing is shown until a review is switched on. */
export function Reviews({ reviews, soft = false }: { reviews: Review[]; soft?: boolean }) {
  const shown = reviews.filter((r) => r.show && r.quote.trim() && r.name.trim());
  if (!shown.length) return null;
  return (
    <section className={`section${soft ? ' section--soft' : ''}`} aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head"><span className="eyebrow">Reviews</span><h2 id="reviews-title">What our clients say</h2></div>
        <div className="reviews">
          {shown.map((r) => (
            <figure key={`${r.name}-${r.quote.slice(0, 20)}`} className="review">
              <blockquote>“{r.quote.trim()}”</blockquote>
              <figcaption><strong>{r.name}</strong>{(r.role || r.company) && <span>{[r.role, r.company].filter(Boolean).join(', ')}</span>}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A quiet mid-page prompt to book the free consultation. */
export function Callout({ title, text, cta = 'Book a free consultation', href = '/book' }: { title: string; text: string; cta?: string; href?: string }) {
  return (
    <div className="callout">
      <div><h2>{title}</h2><p>{text}</p></div>
      <Link href={href} className="btn btn-primary btn-lg">{cta}</Link>
    </div>
  );
}
