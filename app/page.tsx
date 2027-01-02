import { brandLogos, socialLinks } from './brand-logos';
import HeroMark from '@/components/HeroMark';
import SiteMotionLoader from '@/components/SiteMotionLoader';
import SiteHeader from '@/components/SiteHeader';
import AuditForm from '@/components/AuditForm';
import IntroLoader from '@/components/IntroLoader';
import SiteCursor from '@/components/SiteCursor';

const audiences = [
  {
    title: 'Construction and trades',
    text: 'Sites that show off your projects and turn visitors into quote requests.',
  },
  {
    title: 'Startups',
    text: 'Product design and websites that help you launch, raise money and grow.',
  },
  {
    title: 'Small businesses',
    text: 'Fast, professional sites that get you found on Google and booked.',
  },
];

// Link a project only when its public site actually loads.
const projects: {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
}[] = [
  {
    title: 'TryFlowly',
    description:
      'Live Pilates & Yoga platform connecting students with world-class instructors. Features real-time classes, instructor profiles, and seamless booking system for wellness transformation.',
    tags: ['Web App', 'Pilates & Yoga'],
  },
  {
    title: 'Dalmatian Rescue SoFL',
    description:
      'Compassionate animal rescue website featuring adoption process, available dogs, and community resources. Built to help every spotted heart find a loving home.',
    tags: ['Website', 'Animal Rescue'],
    href: 'https://www.dalmatianrescue.com/',
    linkLabel: 'dalmatianrescue.com',
  },
  {
    title: 'FosterFi',
    description:
      'Community platform for animal rescue organizations. Streamlines foster networks, tracks expenses, manages donations, and connects volunteers to scale rescue operations.',
    tags: ['Web App', 'Community'],
  },
];

const platforms = ['Shopify', 'Wix', 'Webflow', 'WordPress', 'Fully custom code'];

function LogoItems({ hidden }: { hidden?: boolean }) {
  return (
    <>
      {brandLogos.map((brand) => (
        <li key={`${hidden ? 'dup-' : ''}${brand.name}`} aria-hidden={hidden || undefined}>
          {brand.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={brand.src}
              alt={hidden ? '' : `${brand.name} logo`}
              className="brand-logo"
              width={brand.width}
              height={brand.height}
              decoding="async"
              style={
                {
                  '--logo-h': `${brand.displayHeight ?? 28}px`,
                  '--logo-h-m': `${brand.displayHeightMobile ?? 24}px`,
                } as React.CSSProperties
              }
            />
          ) : (
            <span className={`brand-wordmark${brand.wordmark.length > 16 ? ' is-compact' : ''}`}>
              {brand.wordmark}
            </span>
          )}
        </li>
      ))}
    </>
  );
}

export default function Home() {
  const year = new Date().getFullYear();
  const firstRow = brandLogos.slice(0, 5);
  const secondRow = brandLogos.slice(5);

  return (
    <>
      <IntroLoader />
      <SiteCursor />
      <SiteMotionLoader />
      <SiteHeader />

      <main>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <h1 className="hero-headline" data-split>
              We design &amp; build digital products that scale
            </h1>
            <p className="hero-subhead">
              A Fort Lauderdale studio designing and building websites for South Florida contractors, startups, and small businesses.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="text-link">Get a free website audit</a>
              <a href="#work" className="text-link text-link-quiet">View Work</a>
            </div>
          </div>
          <HeroMark />
        </div>
      </section>

      <section className="polish" aria-labelledby="polish-heading">
        <div className="container">
          <div className="polish-block">
            <h2 id="polish-heading" className="polish-title" data-split>Big-brand polish, built for businesses ready to grow</h2>
            <p>
              I&apos;ve designed digital experiences for brands like adidas and Estée Lauder. Now I bring that same level of craft to startups, construction companies and small businesses that want a website that brings in leads, not just one that looks nice.
            </p>
            <div className="audience-list">
              {audiences.map((item, index) => (
                <article key={item.title} className="audience-row" data-reveal>
                  <span className="index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="audit-cta">
              <a href="#contact" className="text-link">
                Get a free website audit
              </a>
              <p>
                Send me your link and I&apos;ll email you a short video showing three ways to get more leads. No calls needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="trusted" aria-labelledby="trusted-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="trusted-heading" className="section-title" data-split>Trusted by brands big and small</h2>
            <p className="section-subhead">
              Design and development work for global names, growing startups and local businesses.
            </p>
          </div>
        </div>
        <div className="logo-marquee" aria-label="Client logos">
          <ul className="logo-strip logo-marquee-row">
            <LogoItems />
            <LogoItems hidden />
          </ul>
          <ul className="logo-strip logo-marquee-row is-reverse" aria-hidden="true">
            {[...secondRow, ...firstRow].map((brand) => (
              <li key={`rev-${brand.name}`}>
                {brand.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={brand.src}
                    alt={`${brand.name} logo`}
                    className="brand-logo"
                    width={brand.width}
                    height={brand.height}
                    decoding="async"
                    style={
                      {
                        '--logo-h': `${brand.displayHeight ?? 28}px`,
                        '--logo-h-m': `${brand.displayHeightMobile ?? 24}px`,
                      } as React.CSSProperties
                    }
                  />
                ) : (
                  <span className={`brand-wordmark${brand.wordmark.length > 16 ? ' is-compact' : ''}`}>
                    {brand.wordmark}
                  </span>
                )}
              </li>
            ))}
            {[...secondRow, ...firstRow].map((brand) => (
              <li key={`rev-dup-${brand.name}`} aria-hidden="true">
                {brand.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={brand.src}
                    alt=""
                    className="brand-logo"
                    width={brand.width}
                    height={brand.height}
                    decoding="async"
                    style={
                      {
                        '--logo-h': `${brand.displayHeight ?? 28}px`,
                        '--logo-h-m': `${brand.displayHeightMobile ?? 24}px`,
                      } as React.CSSProperties
                    }
                  />
                ) : (
                  <span className={`brand-wordmark${brand.wordmark.length > 16 ? ' is-compact' : ''}`}>
                    {brand.wordmark}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <div className="container">
          <p className="logo-caption">
            Some of this work was done as part of in-house and agency teams.
          </p>
        </div>
      </section>

      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Do</span>
            <h2 className="section-title" data-split>Services</h2>
          </div>
          <div className="service-list">
            <article className="service-row" data-reveal>
              <span className="index">01</span>
              <h3>Website Design &amp; Development</h3>
              <p>Custom websites that combine stunning design with high-performance engineering. From landing pages to complex web applications.</p>
            </article>
            <article className="service-row" data-reveal>
              <span className="index">02</span>
              <h3>Web &amp; Mobile App Development</h3>
              <p>Native and cross-platform mobile applications, plus progressive web apps. Built for scale, performance, and user delight.</p>
            </article>
            <article className="service-row" data-reveal>
              <span className="index">03</span>
              <h3>Product Strategy &amp; UX Research</h3>
              <p>Data-driven product strategy and user research to ensure your product solves real problems and delivers measurable results.</p>
            </article>
            <article className="service-row" data-reveal>
              <span className="index">04</span>
              <h3>Design Systems &amp; UI Engineering</h3>
              <p>Comprehensive design systems and component libraries that ensure consistency, speed up development, and scale with your team.</p>
            </article>
          </div>
        </div>
        <div className="platform-pin">
          <div className="platform-strip">
            <div className="container">
              <p className="platform-lead">We build on the platform that fits you</p>
              <ul className="platform-badges">
                <li>Shopify</li>
                <li>Wix</li>
                <li>Webflow</li>
                <li>WordPress</li>
                <li>Fully custom code</li>
              </ul>
            </div>
            <div className="platform-track">
              {platforms.map((platform, index) => (
                <article key={platform} className="platform-card" data-reveal>
                  <span className="index">0{index + 1}</span>
                  <h3>{platform}</h3>
                </article>
              ))}
            </div>
            <div className="container">
              <p className="platform-note">After launch, you can edit your own site.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="case-studies">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Work</span>
            <h2 className="section-title" data-split>Featured Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="project-tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="project-tag">{tag}</li>
                    ))}
                  </ul>
                  {project.href && project.linkLabel ? (
                    <a
                      href={project.href}
                      className="project-site-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.linkLabel}
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="process">
        <div className="container process-sticky">
          <div className="section-header">
            <span className="section-label">How We Work</span>
            <h2 className="section-title" data-split>Our Process</h2>
          </div>
          <div className="process-progress" aria-hidden="true"><span /></div>
          <div className="process-list">
            <article className="process-row" data-reveal>
              <span className="index">01</span>
              <h3>Research &amp; Discovery</h3>
              <p>We start by understanding your business goals, target audience, and market landscape to identify opportunities and define the project scope.</p>
            </article>
            <article className="process-row" data-reveal>
              <span className="index">02</span>
              <h3>Strategy &amp; Planning</h3>
              <p>We develop user journeys, information architecture, and a comprehensive product strategy that aligns with your business objectives and user needs.</p>
            </article>
            <article className="process-row" data-reveal>
              <span className="index">03</span>
              <h3>Design &amp; Prototyping</h3>
              <p>We create beautiful, intuitive interfaces and build interactive prototypes to validate design concepts and gather feedback before development begins.</p>
            </article>
            <article className="process-row" data-reveal>
              <span className="index">04</span>
              <h3>Development &amp; Launch</h3>
              <p>We build your product using modern technologies and best practices, then launch it with ongoing support to ensure success and scalability.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-label">About</span>
              <h2 className="section-title" data-split>A boutique studio led by Heloisa</h2>
              <p className="about-description">
                Modulr is a boutique studio in Fort Lauderdale led by Heloisa, a senior product designer with 8+ years in product and SaaS design. She partners with construction companies, trades, startups, and small businesses that want a website built with the same care she brings from larger brand work.
              </p>
              <p className="about-description">
                You work directly with Heloisa, from the first email through launch. The site should bring in leads, and she replies by email.
              </p>
              {/*
                Real client testimonials belong here once Heloisa has quotes she can publish.
                Shape: { quote: string; name: string; role: string }
                Do not add placeholder names or companies.
              */}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title" data-split>Get a free website audit</h2>
            <p className="cta-subtitle">Send me your link and I&apos;ll email you a short video showing three ways to get more leads. No calls needed.</p>
            <AuditForm />
          </div>
        </div>
      </section>
      </main>

      <div className="work-preview" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" />
        <strong></strong>
        <span></span>
      </div>

      <footer className="footer">
        <div className="container">
          <p className="footer-wordmark" aria-hidden="true">
            {'Modulr'.split('').map((letter, index) => (
              <span key={`${letter}-${index}`}>{letter}</span>
            ))}
          </p>
          <div className="footer-content">
            <div className="footer-brand">
              <a href="#top" className="logo" aria-label="Modulr, scroll to top">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="" className="logo-icon" />
                <span>Modulr</span>
              </a>
              <p>Web design and development in Fort Lauderdale.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h3>Services</h3>
                <a href="#services">Web Development</a>
                <a href="#services">Mobile Apps</a>
                <a href="#services">Product Strategy</a>
                <a href="#services">Design Systems</a>
              </div>
              <div className="footer-column">
                <h3>Company</h3>
                <a href="#about">About</a>
                <a href="#work">Work</a>
                <a href="#process">Process</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-column">
                <h3>Connect</h3>
                {socialLinks
                  .filter((link) => link.href.startsWith('http'))
                  .map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                    </a>
                  ))}
                <a href="mailto:hello@modulrus.com">Email</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {year} Modulr. All rights reserved.</p>
            <a href="#top" className="back-to-top">Back to top</a>
          </div>
        </div>
      </footer>
    </>
  );
}
