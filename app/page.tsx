'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { brandLogos, socialLinks } from './brand-logos';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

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

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState<FormStatus>('idle');
  const contactFormRef = useRef<HTMLFormElement>(null);
  const year = new Date().getFullYear();

  // Smooth scroll handler
  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (href === '#contact-form') return;
      e.preventDefault();
      setIsMobileMenuOpen(false);
      if (href === '#' || href === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        const offsetTop =
          target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    },
    []
  );

  // Contact form submission
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactFormRef.current) return;
    setContactStatus('sending');

    const formData = new FormData(contactFormRef.current);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: data.name,
          email: data.email,
          company: data.company || '',
          website: data.website || '',
          budget: data.budget || '',
          timeline: data.timeline || '',
          message: data.message,
        }),
      });
      if (!response.ok) throw new Error('Failed to send');
      setContactStatus('success');
      contactFormRef.current.reset();
      setTimeout(() => setContactStatus('idle'), 3000);
    } catch {
      setContactStatus('error');
      setTimeout(() => setContactStatus('idle'), 3000);
    }
  };

  // All scroll/animation/interaction effects
  useEffect(() => {
    // --- Navbar scroll effect ---
    const nav = document.querySelector('.nav') as HTMLElement | null;
    const handleNavScroll = () => {
      if (!nav) return;
      if (window.pageYOffset > 50) {
        nav.style.background = 'rgba(10, 10, 10, 0.95)';
        nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
      } else {
        nav.style.background = 'rgba(10, 10, 10, 0.8)';
        nav.style.borderBottomColor = 'rgba(255, 255, 255, 0.05)';
      }
    };

    // --- Intersection Observer for fade-in animations ---
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            setTimeout(() => {
              (entry.target as HTMLElement).style.transitionDelay = '';
            }, 1000);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const animateElements = document.querySelectorAll(
      '.service-card, .project-card, .process-step, .section-header'
    );
    animateElements.forEach((el) => {
      el.classList.add('fade-in');
      observer.observe(el);
    });

    // Stagger animations
    document.querySelectorAll('.service-card').forEach((card, i) => {
      (card as HTMLElement).style.transitionDelay = `${i * 0.1}s`;
    });
    document.querySelectorAll('.project-card').forEach((card, i) => {
      (card as HTMLElement).style.transitionDelay = `${i * 0.1}s`;
    });

    // --- Parallax ---
    const heroContent = document.querySelector(
      '.hero-content'
    ) as HTMLElement | null;
    const gradientOrbs = document.querySelectorAll('.gradient-orb');
    let parallaxTicking = false;

    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.5;
      if (heroContent && scrolled < 800) {
        heroContent.style.transform = `translateY(${rate * 0.3}px)`;
        heroContent.style.opacity = String(Math.max(0.3, 1 - scrolled / 600));
      } else if (heroContent) {
        heroContent.style.opacity = '0.3';
      }
      if (scrolled < 1000) {
        gradientOrbs.forEach((orb, i) => {
          const speed = (i + 1) * 0.2;
          (orb as HTMLElement).style.transform = `translate(${rate * speed}px, ${rate * speed * 0.5}px)`;
        });
      }
      parallaxTicking = false;
    };

    const handleParallax = () => {
      if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
      }
    };

    // --- Scroll progress bar ---
    const scrollProgress = document.createElement('div');
    scrollProgress.style.cssText = `
      position: fixed; top: 0; left: 0; width: 0%;
      height: 2px; background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%);
      z-index: 10000; transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollProgress);

    let progressTicking = false;
    const updateProgress = () => {
      const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      scrollProgress.style.width =
        Math.min(100, (window.pageYOffset / total) * 100) + '%';
      progressTicking = false;
    };
    const handleProgress = () => {
      if (!progressTicking) {
        window.requestAnimationFrame(updateProgress);
        progressTicking = true;
      }
    };

    // --- Hero headline animation ---
    const heroHeadline = document.querySelector(
      '.hero-headline'
    ) as HTMLElement | null;
    if (heroHeadline) {
      heroHeadline.style.opacity = '0';
      heroHeadline.style.transform = 'translateY(20px)';
      setTimeout(() => {
        heroHeadline.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        heroHeadline.style.opacity = '1';
        heroHeadline.style.transform = 'translateY(0)';
      }, 300);
    }

    // --- Custom cursor (desktop) ---
    let cursorEl: HTMLDivElement | null = null;
    if (window.innerWidth > 768) {
      cursorEl = document.createElement('div');
      cursorEl.style.cssText = `
        width: 20px; height: 20px; border: 2px solid rgba(99, 102, 241, 0.5);
        border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999;
        transition: transform 0.1s ease; display: none;
      `;
      document.body.appendChild(cursorEl);

      const onMouseMove = (e: MouseEvent) => {
        if (cursorEl) {
          cursorEl.style.display = 'block';
          cursorEl.style.left = e.clientX - 10 + 'px';
          cursorEl.style.top = e.clientY - 10 + 'px';
        }
      };
      document.addEventListener('mousemove', onMouseMove);

      document
        .querySelectorAll('a, button, .service-card, .project-card, .audience-card')
        .forEach((el) => {
          el.addEventListener('mouseenter', () => {
            if (cursorEl) {
              cursorEl.style.transform = 'scale(1.5)';
              cursorEl.style.borderColor = 'rgba(99, 102, 241, 0.8)';
            }
          });
          el.addEventListener('mouseleave', () => {
            if (cursorEl) {
              cursorEl.style.transform = 'scale(1)';
              cursorEl.style.borderColor = 'rgba(99, 102, 241, 0.5)';
            }
          });
        });
    }

    // --- Service card 3D hover (desktop) ---
    if (window.innerWidth > 768) {
      document.querySelectorAll('.service-card').forEach((card) => {
        let isHovering = false;
        let animDone = false;
        const interval = setInterval(() => {
          if (card.classList.contains('visible')) {
            setTimeout(() => {
              animDone = true;
              clearInterval(interval);
            }, 800);
          }
        }, 100);

        card.addEventListener('mouseenter', () => {
          isHovering = true;
        });
        card.addEventListener('mousemove', (e: Event) => {
          const me = e as MouseEvent;
          if (!isHovering || !animDone) return;
          const rect = (card as HTMLElement).getBoundingClientRect();
          const rotateX =
            (me.clientY - rect.top - rect.height / 2) / 15;
          const rotateY = (rect.width / 2 - (me.clientX - rect.left)) / 15;
          (card as HTMLElement).style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => {
          isHovering = false;
          (card as HTMLElement).style.transform = '';
        });
      });
    }

    // --- Project card hover ---
    document.querySelectorAll('.project-card').forEach((card) => {
      const image = card.querySelector('.project-image') as HTMLElement | null;
      let isHovering = false;
      card.addEventListener('mouseenter', () => {
        isHovering = true;
      });
      card.addEventListener('mousemove', (e: Event) => {
        const me = e as MouseEvent;
        if (!isHovering || !image) return;
        const rect = (card as HTMLElement).getBoundingClientRect();
        const moveX = (me.clientX - rect.left - rect.width / 2) / 25;
        const moveY = (me.clientY - rect.top - rect.height / 2) / 25;
        if (card.classList.contains('visible')) {
          image.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
        }
      });
      card.addEventListener('mouseleave', () => {
        isHovering = false;
        if (image) image.style.transform = '';
      });
    });

    // --- Process step animation ---
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const icon = entry.target.querySelector(
              '.step-icon'
            ) as HTMLElement | null;
            if (icon) icon.style.animation = 'scaleIn 0.6s ease';
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('.process-step').forEach((s) => stepObserver.observe(s));

    // --- Event listeners ---
    window.addEventListener('scroll', handleNavScroll);
    window.addEventListener('scroll', handleParallax);
    window.addEventListener('scroll', handleProgress);

    // --- Console easter egg ---
    console.log(
      '%c\uD83D\uDC4B Hello! Interested in working together?',
      'font-size: 16px; color: #6366f1; font-weight: bold;'
    );
    console.log(
      '%cGet in touch: hello@modulrus.com',
      'font-size: 12px; color: #a0a0a0;'
    );

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleNavScroll);
      window.removeEventListener('scroll', handleParallax);
      window.removeEventListener('scroll', handleProgress);
      observer.disconnect();
      stepObserver.disconnect();
      scrollProgress.remove();
      cursorEl?.remove();
    };
  }, []);

  // Button display helpers
  const contactBtnText: Record<FormStatus, string> = {
    idle: 'Get a free website audit',
    sending: 'Sending...',
    success: 'Request sent',
    error: 'Error - Please try again',
  };
  const statusStyle = (status: FormStatus): React.CSSProperties => {
    if (status === 'success')
      return { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' };
    if (status === 'error')
      return { background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' };
    return {};
  };

  return (
    <>
      {/* Navigation */}
      <nav className="nav">
        <div className="container">
          <div className="nav-content">
            <a
              href="#top"
              className="logo"
              aria-label="Scroll to top"
              onClick={(e) => handleAnchorClick(e, '#top')}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/logo.svg" alt="Modulr" className="logo-icon" />
              <span>Modulr</span>
            </a>
            <div className={`nav-links${isMobileMenuOpen ? ' active' : ''}`}>
              <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')}>Services</a>
              <a href="#work" onClick={(e) => handleAnchorClick(e, '#work')}>Work</a>
              <a href="#process" onClick={(e) => handleAnchorClick(e, '#process')}>Process</a>
              <a href="#about" onClick={(e) => handleAnchorClick(e, '#about')}>About</a>
              <a href="#contact" className="btn-primary" onClick={(e) => handleAnchorClick(e, '#contact')}>Get a free website audit</a>
            </div>
            <button
              className={`mobile-menu-toggle${isMobileMenuOpen ? ' active' : ''}`}
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="grid-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-headline">
              We design &amp; build<br />
              <span className="gradient-text">digital products</span><br />
              that scale
            </h1>
            <p className="hero-subhead">
              A Fort Lauderdale studio designing and building websites for South Florida contractors, startups, and small businesses.
            </p>
            <div className="hero-cta">
              <a href="#contact" className="btn btn-primary" onClick={(e) => handleAnchorClick(e, '#contact')}>Get a free website audit</a>
              <a href="#work" className="btn btn-secondary" onClick={(e) => handleAnchorClick(e, '#work')}>View Work</a>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse"></div>
        </div>
      </section>

      <section className="trusted" aria-labelledby="trusted-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="trusted-heading" className="section-title">Trusted by brands big and small</h2>
            <p className="section-subhead">
              Design and development work for global names, growing startups and local businesses.
            </p>
          </div>
          <ul className="logo-strip">
            {brandLogos.map((brand) => (
              <li key={brand.name}>
                {brand.src ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={brand.src}
                    alt={brand.name}
                    className="brand-logo"
                  />
                ) : (
                  <span
                    className={`brand-wordmark${brand.wordmark.length > 16 ? ' is-compact' : ''}`}
                  >
                    {brand.wordmark}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <p className="logo-caption">
            Some of this work was done as part of in-house and agency teams.
          </p>

          <div className="polish-block">
            <h2 className="polish-title">Big-brand polish, built for businesses ready to grow</h2>
            <p>
              I&apos;ve designed digital experiences for brands like adidas and Estée Lauder. Now I bring that same level of craft to startups, construction companies and small businesses that want a website that brings in leads, not just one that looks nice.
            </p>
            <div className="audience-grid">
              {audiences.map((item) => (
                <article key={item.title} className="audience-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="audit-cta">
              <a href="#contact" className="btn btn-primary" onClick={(e) => handleAnchorClick(e, '#contact')}>
                Get a free website audit
              </a>
              <p>
                Send me your link and I&apos;ll email you a short video showing three ways to get more leads. No calls needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Services</h2>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <h3>Website Design &amp; Development</h3>
              <p>Custom websites that combine stunning design with high-performance engineering. From landing pages to complex web applications.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="5" y="2" width="14" height="20" rx="2" />
                  <line x1="12" y1="18" x2="12" y2="18.01" />
                </svg>
              </div>
              <h3>Web &amp; Mobile App Development</h3>
              <p>Native and cross-platform mobile applications, plus progressive web apps. Built for scale, performance, and user delight.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                  <line x1="12" y1="22.08" x2="12" y2="12" />
                </svg>
              </div>
              <h3>Product Strategy &amp; UX Research</h3>
              <p>Data-driven product strategy and user research to ensure your product solves real problems and delivers measurable results.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                </svg>
              </div>
              <h3>Design Systems &amp; UI Engineering</h3>
              <p>Comprehensive design systems and component libraries that ensure consistency, speed up development, and scale with your team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="work" className="case-studies">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Work</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div className="projects-grid">
            {/*
                Static card. tryflowly.us has an expired certificate, tryflowly.com
                serves a parking page, and https://tryflowly.vercel.app was not
                deployed (checked Dec 13, 2026). Add a working href here when one exists.
              */}
            <div className="project-card">
              <div className="project-image">
                <div className="device-mockup">
                  <div className="browser-frame">
                    <div className="browser-bar">
                      <div className="browser-dots">
                        <span></span><span></span><span></span>
                      </div>
                      <div className="browser-url">tryflowly.com</div>
                    </div>
                    <div className="static-shot static-shot-tryflowly">
                      <span className="static-shot-kicker">Web app</span>
                      <strong className="static-shot-title">TryFlowly</strong>
                      <span className="static-shot-detail">Live Pilates and yoga classes</span>
                    </div>
                  </div>
                </div>
                <div className="project-overlay">
                  <span className="project-category">Web App</span>
                </div>
              </div>
              <div className="project-info">
                <h3>TryFlowly</h3>
                <p>Live Pilates &amp; Yoga platform connecting students with world-class instructors. Features real-time classes, instructor profiles, and seamless booking system for wellness transformation.</p>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="device-mockup">
                  <div className="browser-frame">
                    <div className="browser-bar">
                      <div className="browser-dots">
                        <span></span><span></span><span></span>
                      </div>
                      <div className="browser-url">dalmatianrescue.com</div>
                    </div>
                    <iframe
                      src="https://www.dalmatianrescue.com/"
                      className="website-preview"
                      loading="lazy"
                      title="Dalmatian Rescue Preview"
                      allow="fullscreen"
                    ></iframe>
                  </div>
                </div>
                <div className="project-overlay">
                  <span className="project-category">Website</span>
                  <a href="https://www.dalmatianrescue.com/" target="_blank" rel="noopener noreferrer" className="project-link">Visit Website →</a>
                </div>
              </div>
              <div className="project-info">
                <h3>Dalmatian Rescue SoFL</h3>
                <p>Compassionate animal rescue website featuring adoption process, available dogs, and community resources. Built to help every spotted heart find a loving home.</p>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="device-mockup">
                  <div className="browser-frame">
                    <div className="browser-bar">
                      <div className="browser-dots">
                        <span></span><span></span><span></span>
                      </div>
                      <div className="browser-url">fosterfi.com</div>
                    </div>
                    <div className="static-shot static-shot-fosterfi">
                      <span className="static-shot-kicker">Web app</span>
                      <strong className="static-shot-title">FosterFi</strong>
                      <span className="static-shot-detail">Foster networks and rescue tools</span>
                    </div>
                  </div>
                </div>
                <div className="project-overlay">
                  <span className="project-category">Web App</span>
                </div>
              </div>
              <div className="project-info">
                <h3>FosterFi</h3>
                <p>Community platform for animal rescue organizations. Streamlines foster networks, tracks expenses, manages donations, and connects volunteers to scale rescue operations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="process">
        <div className="container">
          <div className="section-header">
            <span className="section-label">How We Work</span>
            <h2 className="section-title">Our Process</h2>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </div>
              <h3>Research &amp; Discovery</h3>
              <p>We start by understanding your business goals, target audience, and market landscape to identify opportunities and define the project scope.</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3>Strategy &amp; Planning</h3>
              <p>We develop user journeys, information architecture, and a comprehensive product strategy that aligns with your business objectives and user needs.</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                </svg>
              </div>
              <h3>Design &amp; Prototyping</h3>
              <p>We create beautiful, intuitive interfaces and build interactive prototypes to validate design concepts and gather feedback before development begins.</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <div className="step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3>Development &amp; Launch</h3>
              <p>We build your product using modern technologies and best practices, then launch it with ongoing support to ensure success and scalability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <span className="section-label">About</span>
              <h2 className="section-title">A boutique studio led by Heloisa</h2>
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

      {/* CTA Section */}
      <section id="contact" className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Get a free website audit</h2>
            <p className="cta-subtitle">Send me your link and I&apos;ll email you a short video showing three ways to get more leads. No calls needed.</p>
            <form ref={contactFormRef} onSubmit={handleContactSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" autoComplete="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" autoComplete="email" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input type="text" id="company" name="company" autoComplete="organization" required />
                </div>
                <div className="form-group">
                  <label htmlFor="website">Website URL</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    inputMode="url"
                    autoComplete="url"
                    placeholder="https://yoursite.com"
                    spellCheck={false}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="budget">Budget range</label>
                  <select id="budget" name="budget" required defaultValue="">
                    <option value="" disabled>Select a range</option>
                    <option value="Under $3,000">Under $3,000</option>
                    <option value="$3,000–$7,000">$3,000–$7,000</option>
                    <option value="$7,000–$15,000">$7,000–$15,000</option>
                    <option value="$15,000+">$15,000+</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="timeline">Timeline</label>
                  <select id="timeline" name="timeline" required defaultValue="">
                    <option value="" disabled>Select a timeline</option>
                    <option value="Ready to start">Ready to start</option>
                    <option value="Within a month">Within a month</option>
                    <option value="1–3 months">1–3 months</option>
                    <option value="Just exploring">Just exploring</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} required placeholder="What should the audit look at?"></textarea>
              </div>
              <p className="form-note">We&apos;ll reply by email. No calls needed.</p>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={contactStatus === 'sending'}
                style={statusStyle(contactStatus)}
                aria-live="polite"
              >
                {contactBtnText[contactStatus]}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <a href="#top" className="logo" aria-label="Scroll to top" onClick={(e) => handleAnchorClick(e, '#top')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/logo.svg" alt="Modulr" className="logo-icon" />
                <span>Modulr</span>
              </a>
              <p>Web design and development in Fort Lauderdale.</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Services</h4>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')}>Web Development</a>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')}>Mobile Apps</a>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')}>Product Strategy</a>
                <a href="#services" onClick={(e) => handleAnchorClick(e, '#services')}>Design Systems</a>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#about" onClick={(e) => handleAnchorClick(e, '#about')}>About</a>
                <a href="#work" onClick={(e) => handleAnchorClick(e, '#work')}>Work</a>
                <a href="#process" onClick={(e) => handleAnchorClick(e, '#process')}>Process</a>
                <a href="#contact" onClick={(e) => handleAnchorClick(e, '#contact')}>Contact</a>
              </div>
              <div className="footer-column">
                <h4>Connect</h4>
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
          </div>
        </div>
      </footer>

      </>
  );
}
