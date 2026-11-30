import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { brand } from '@/content/brand';
import content from '@/content/editable.json';
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { locations } from '@/content/locations';
import { plans, cad, PAYG_RATE, SHOW_PRICES } from '@/content/plans';
import { ServiceCard, CtaBand, FaqList, Check, ProcessSteps, Reviews, Callout } from '@/components/Bits';
import { posts } from '@/content/posts';
import { fmtDate } from '@/lib/format';
import { JsonLd } from '@/components/JsonLd';
import { PlatformGrid } from '@/components/Platforms';
import { faqLd, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: `${brand.name} | IT, Software & DevOps for Canadian Business`,
  absolute: true,
  description:
    'IT support, custom software, DevOps and cloud, ecommerce, fintech, Odoo ERP, Magento, WordPress, mobile apps and business email for Canadian companies. Monthly plans, fixed projects or hourly.',
  path: '/',
});

const homeFaqs = content.home.faqs;
const consultMinutes = Number(content.booking.meetingMinutes) || 30;

/** Services in three families, so 13 services read as one clear offer. */
const GROUPS: { title: string; text: string; slugs: string[] }[] = [
  { title: 'IT support & cloud', text: 'Keep your team working and your systems secure, monitored and backed up.',
    slugs: ['managed-it-support', 'devops-cloud', 'aws-cloud-services', 'business-email-smtp'] },
  { title: 'Software & apps', text: 'Build the tools your business runs on, and test them properly.',
    slugs: ['custom-software-development', 'mobile-app-development', 'fintech-development', 'qa-software-testing'] },
  { title: 'Commerce, ERP & websites', text: 'Sell online and run orders, stock and accounts in one connected system.',
    slugs: ['ecommerce-development', 'magento', 'wordpress', 'erp-implementation', 'odoo'] },
];

/** "Sound familiar?": everyday problems, each answered by one of our services. */
const PAINS: { title: string; text: string; slug: string }[] = [
  { title: 'IT problems wait days for a fix', slug: 'managed-it-support',
    text: 'A help desk with set response times, plus monitoring, patching and backups you have actually tested.' },
  { title: 'Your systems don’t talk to each other', slug: 'erp-implementation',
    text: 'We connect your store, accounting and inventory, or move you onto one ERP, so orders and stock stay in sync.' },
  { title: 'Your website or store is slow and hard to update', slug: 'ecommerce-development',
    text: 'Fast WooCommerce, Magento and WordPress sites your team can update, kept patched on a care plan.' },
  { title: 'Cloud bills and outages nobody can explain', slug: 'devops-cloud',
    text: 'Automated deployments, monitoring and right-sized infrastructure on AWS, Azure or Google Cloud.' },
  { title: 'Work runs on spreadsheets and copy-paste', slug: 'custom-software-development',
    text: 'A web app, portal or integration built around how your team actually works.' },
  { title: 'Your emails land in spam', slug: 'business-email-smtp',
    text: 'Professional email with SPF, DKIM and DMARC set up properly, so invoices and quotes get delivered.' },
];

/** Why CobaltHelm: every point is something the service pages commit to. */
const WHY: { title: string; text: string }[] = [
  { title: 'One team for IT, software and cloud', text: 'No juggling an IT provider, a development agency and a hosting company. One team knows how your systems fit together.' },
  { title: 'Pay the way that suits you', text: 'A monthly plan, a fixed-price project or hours as needed, with a written proposal and price before any work starts.' },
  { title: 'Built for Canadian businesses', text: 'Prices in CAD, GST/HST and QST handled, Canadian payment providers such as Moneris, Helcim and Interac, and data kept in Canada where the service allows it.' },
  { title: 'Security as standard', text: 'MFA, managed devices, least-privilege access and tested backups are part of the work, not an extra.' },
  { title: 'You own everything', text: 'Your code, accounts and documentation stay yours, with a proper handover at the end of every project.' },
  { title: 'Clear communication', text: 'A reply within one business day, one named contact and a monthly report of what we did and what we found.' },
];

const latestPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>{content.home.heroTitle}</h1>
            <p className="lead">{content.home.heroText}</p>
            <div className="hero-actions">
              <Link href="/book" className="btn btn-primary btn-lg">Book a free consultation</Link>
              <Link href="/pricing" className="btn btn-ghost btn-lg">{SHOW_PRICES ? 'View pricing' : 'View plans'}</Link>
            </div>
            <p className="hero-note">{content.home.heroNote}</p>
          </div>
          <div className="hero-media">
            <Image src="/images/team.webp" alt="Our team reviewing a client project" fill sizes="(max-width: 900px) 100vw, 520px" priority />
          </div>
        </div>
      </section>

      <div className="container">
        <ul className="facts" aria-label="At a glance">
          <li><strong>{services.length}</strong><span>services, one team</span></li>
          <li><strong>3</strong><span>ways to work: monthly, fixed-price or hourly</span></li>
          <li><strong>1</strong><span>business day to reply</span></li>
          <li><strong>{consultMinutes}</strong><span>minute consultation, free</span></li>
        </ul>
      </div>

      <section className="section" aria-labelledby="pains-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sound familiar?</span>
            <h2 id="pains-title">What slows growing businesses down</h2>
          </div>
          <div className="pains">
            {PAINS.map((p) => (
              <Link key={p.title} href={`/services/${p.slug}`} className="pain">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="pain__more">{services.find((x) => x.slug === p.slug)?.name ?? 'Learn more'} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>


      <section className="section section--soft" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Services</span>
            <h2 id="services-title">Everything your business runs on, from one team</h2>
            <p><Link href="/services">All services</Link></p>
          </div>
          {GROUPS.map((g) => (
            <div key={g.title} className="svc-group">
              <div className="svc-group__head"><h3>{g.title}</h3><p>{g.text}</p></div>
              <div className="svc-grid">
                {g.slugs.map((slug) => services.find((x) => x.slug === slug)).filter(Boolean).map((sv) => <ServiceCard key={sv!.slug} s={sv!} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why {brand.name}</span>
            <h2 id="why-title">A technology partner that stays with you</h2>
          </div>
          <div className="why">
            {WHY.map((w) => <div key={w.title} className="why__item"><h3>{w.title}</h3><p>{w.text}</p></div>)}
          </div>
          <Callout title="Not sure where to start?"
            text={`Tell us what is slowing you down. In a free ${consultMinutes}-minute call we will suggest the right service and plan, with no obligation.`} />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Technology</span><h2>Platforms we work with</h2></div>
          <PlatformGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Plans</span>
            <h2>Ways to work with us</h2>
          </div>
          <div className="models">
            <article className="model">
              <h3>Monthly plan</h3>
              {SHOW_PRICES && <p className="model__price">From {cad(plans[0].monthly)}<small> / month</small></p>}
              <ul>
                <Check>Hours each month for any service</Check>
                <Check>Monitoring, updates and backups</Check>
                <Check>Guaranteed response times</Check>
              </ul>
              <Link href="/pricing" className="btn btn-primary btn-block">Compare plans</Link>
            </article>
            <article className="model">
              <h3>Fixed-price project</h3>
              {SHOW_PRICES && <p className="model__price">From {cad(890)}</p>}
              <ul>
                <Check>Scope and price agreed first</Check>
                <Check>Milestone billing on larger work</Check>
                <Check>Documentation and handover</Check>
              </ul>
              <Link href="/pricing#projects" className="btn btn-ghost btn-block">See packages</Link>
            </article>
            <article className="model">
              <h3>Hourly, as needed</h3>
              {SHOW_PRICES && <p className="model__price">{cad(PAYG_RATE)}<small> / hour</small></p>}
              <ul>
                <Check>No commitment</Check>
                <Check>{SHOW_PRICES ? `Prepaid blocks from ${cad(120)}/hour` : 'Prepaid hour blocks available'}</Check>
                <Check>Billed in 15-minute increments</Check>
              </ul>
              <Link href="/pricing#on-demand" className="btn btn-ghost btn-block">Buy hours</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="section-head"><span className="eyebrow">How we work</span><h2>From first call to ongoing care</h2></div>
          <ProcessSteps />
        </div>
      </section>

      <Reviews reviews={content.home.testimonials} />

      <section className="section">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Industries</span><h2>Industries we work with</h2></div>
          <div className="tiles">
            {industries.map((i) => (
              <Link key={i.slug} href={`/industries/${i.slug}`} className="tile">
                <Image src={i.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1080px) 50vw, 300px" />
                <span className="tile__body"><h3>{i.name}</h3></span>
              </Link>
            ))}
          </div>
          <p className="city-line">
            Clients in{' '}
            {locations.map((l, n) => (
              <span key={l.slug}>{n ? (n === locations.length - 1 ? ' and ' : ', ') : ''}<Link href={`/locations/${l.slug}`}>{l.city}</Link></span>
            ))}
            , and across Canada.
          </p>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="insights-title">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Insights</span>
            <h2 id="insights-title">Plain-English guides for Canadian businesses</h2>
            <p><Link href="/insights">All guides</Link></p>
          </div>
          <div className="posts posts--3">
            {latestPosts.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="post-card">
                <div className="post-card__img"><Image src={p.image} alt="" fill sizes="(max-width: 900px) 100vw, 380px" /></div>
                <div className="post-card__body">
                  <div className="post-meta"><span className="cat">{p.category}</span><span>{p.readMinutes} min read</span></div>
                  <h3>{p.title}</h3>
                  <p className="post-date">{fmtDate(p.date)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Common questions</h2>
            <p><Link href="/faq">All FAQs</Link></p>
          </div>
          <FaqList faqs={homeFaqs} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqLd(homeFaqs)} />
    </>
  );
}
