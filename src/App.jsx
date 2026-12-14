import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import HelixRibbonHero from './components/HelixRibbonHero.jsx';
import RandomLetterSwap from './components/RandomLetterSwap.jsx';
import ProjectEnquiry from './components/ProjectEnquiry.jsx';
import CaseStudiesSection from './components/CaseStudiesSection.jsx';
import { ZoomParallax } from './components/ui/zoom-parallax.tsx';
import StickerSlapFooter from './components/ui/sticker-slap-footer.tsx';

const PARALLAX_IMAGES = [
  {
    src: '/images/parallax/parallax-1.webp',
    alt: 'Custom web development and clean code',
  },
  {
    src: '/images/parallax/parallax-2.webp',
    alt: 'Analytics dashboard and conversion metrics',
  },
  {
    src: '/images/parallax/parallax-3.webp',
    alt: 'Data visualization and growth tracking',
  },
  {
    src: '/images/parallax/parallax-4.webp',
    alt: 'UI/UX design and prototyping',
  },
  {
    src: '/images/parallax/parallax-5.webp',
    alt: 'Responsive web interfaces',
  },
  {
    src: '/images/parallax/parallax-6.webp',
    alt: 'Brand identity and digital craft',
  },
  {
    src: '/images/parallax/parallax-7.webp',
    alt: 'Modern architectural precision',
  },
];

const SERVICES = [
  {
    title: 'SEO & Organic Growth',
    desc: 'Technical audits, semantic content strategy, and authority building that put your brand at the top of search results.',
    tags: ['Technical SEO', 'Local & Global', 'Keyword Strategy'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="M21 21l-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    title: 'Website Building',
    desc: 'Fast, responsive, and custom-coded websites and web apps crafted for speed, accessibility, and conversion.',
    tags: ['Custom Web Apps', 'Landing Pages', 'E-Commerce'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
  },
  {
    title: 'UI/UX & Brand Systems',
    desc: 'Clean visual identities, interactive prototypes, and design systems that make your product unforgettable.',
    tags: ['Design Systems', 'Prototyping', 'Brand Identity'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Performance Marketing',
    desc: 'Data-backed paid search, social campaigns, and funnel optimization focused on real ROI and lower acquisition costs.',
    tags: ['Paid Search', 'Conversion Funnels', 'Analytics'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" />
        <path d="M18 9l-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    title: 'Speed & Core Web Vitals',
    desc: 'Sub-second load times, clean codebases, and 99+ Lighthouse performance scores that search engines and users love.',
    tags: ['Core Web Vitals', 'Edge Caching', 'Optimization'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
  },
  {
    title: 'Smart Digital Solutions',
    desc: 'Automation workflows, CRM integrations, and AI-assisted customer journeys tailored to scale your operations.',
    tags: ['Automation', 'CRM Sync', 'AI Workflows'],
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
];

const METRICS = [
  { count: 12.8, decimals: 1, suffix: 'M+', label: 'Ad Views Delivered' },
  { count: 4.5, decimals: 1, suffix: 'M+', label: 'People Reached' },
  { count: 7300, decimals: 0, suffix: '+', label: 'Customer Enquiries' },
  { count: 916, decimals: 0, suffix: '+', label: 'Tracked Purchases' },
];

const PROMISES = [
  {
    stage: 'Before you commit',
    title: 'See your homepage first',
    desc: 'Get a free homepage concept in 2–3 working days. If you like the direction, we start the project.',
  },
  {
    stage: 'At launch',
    title: '90+ mobile PageSpeed, guaranteed',
    desc: 'We build for fast mobile browsing and check Core Web Vitals before your site goes live.',
  },
  {
    stage: 'After launch',
    title: 'Three months of free support',
    desc: 'You get updates, backups, and up to five small content or layout changes each month.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Understanding Your Vision',
    desc: 'We dive deep into your goals, audience, and market. Before writing any code or drawing designs, we ensure complete clarity on what will make your project successful.',
    deliverables: [
      'Goal alignment & timeline',
      'Customer & market research',
      'Feature & project planning',
      'Clear roadmap & scope',
    ],
  },
  {
    step: '02',
    title: 'Design',
    subtitle: 'Crafting The Experience',
    desc: 'We design a conversion-focused homepage concept in 2–3 days and refine the full UI/UX system so every screen feels intuitive, modern, and unmistakably yours.',
    deliverables: [
      'Free homepage concept preview',
      'Mobile-first UI/UX wireframes',
      'Visual identity & design system',
      'Interactive prototype review',
    ],
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Precision Development',
    desc: 'We engineer fast, clean, SEO-ready code with 90+ mobile PageSpeed, seamless CMS editing, and smart automations that save your team hours every week.',
    deliverables: [
      '90+ PageSpeed-ready build',
      'Technical SEO & schema markup',
      'Forms, analytics & CRM sync',
      'Cross-device QA testing',
    ],
  },
  {
    step: '04',
    title: 'Grow',
    subtitle: 'Driving Real Results',
    desc: 'Launch is just the beginning. We submit your site to search engines, monitor performance, and support your team with 3 months of free post-launch care.',
    deliverables: [
      'Search Console & sitemap setup',
      '3 months free updates & backups',
      'Conversion & speed monitoring',
      'Ongoing growth & SEO support',
    ],
  },
];

const CLIENT_OUTCOMES = [
  {
    title: 'Get found by the right people',
    desc: 'Build in SEO from the start so customers can find you when they search.',
  },
  {
    title: 'Give visitors a clear next step',
    desc: 'Make it easy to understand what you offer, book a call, or buy.',
  },
  {
    title: 'Make updates yourself',
    desc: 'Change a price, add a photo, or publish a page without waiting on a developer.',
  },
  {
    title: 'Spend less time chasing leads',
    desc: 'Send enquiries to your CRM and automate routine follow-ups.',
  },
];

const FAQS = [
  {
    q: 'Is the free homepage concept really free?',
    a: 'Yes. Share a few details about your business and we design a custom homepage preview in 2–3 working days. You only pay an advance if you love the direction and want to proceed.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'Most business websites launch in 2–3 weeks. Larger custom web applications, e-commerce stores, or full brand systems typically take 3–5 weeks depending on scope.',
  },
  {
    q: 'Will my website be set up to rank on Google?',
    a: 'Yes. Clean semantic HTML, proper heading hierarchy, metadata, schema markup, XML sitemaps, and Google Search Console setup are included with every build—never an upsell.',
  },
  {
    q: 'Can I update text and images myself after launch?',
    a: 'Absolutely. We build with clean, intuitive editing workflows so your team can update prices, photos, and pages in minutes without waiting on a developer.',
  },
  {
    q: 'Do you redesign existing websites without losing Google rankings?',
    a: 'Yes. We audit your existing URLs, preserve high-performing pages, and set up proper 301 redirects and metadata mapping so your search equity stays intact.',
  },
];

export default function App() {
  const [isIsland, setIsIsland] = useState(false);
  const [openFaq, setOpenFaq] = useState(-1);
  const [activePhase, setActivePhase] = useState(0);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [policyModal, setPolicyModal] = useState(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
    });
    window.__lenis = lenis;
    let rafId = 0;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setIsIsland(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-up, .reveal-scale');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const counters = document.querySelectorAll('.result-number[data-count]');
    if (!counters.length || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const decimals = parseInt(el.dataset.decimals || '0', 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1200;
          const start = performance.now();

          const tick = (now) => {
            const elapsed = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
            if (elapsed < 1) requestAnimationFrame(tick);
            else el.textContent = `${target.toFixed(decimals)}${suffix}`;
          };
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const [inFooter, setInFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer.ssf');
    if (!footer || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInFooter(entries.some((e) => e.isIntersecting)),
      { threshold: 0.12 },
    );
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <div id="top">
      <header className={`di-header${isIsland ? ' is-island' : ''}${inFooter ? ' is-hidden' : ''}`}>
        <div className="di-inner">
          <a href="#top" className="di-brand" aria-label="Growvity Home">
            <img src="/LOGO/logo-09.webp" alt="Growvity" width="26" height="26" />
            <span>growvity</span>
          </a>

          <nav className="di-nav" aria-label="Primary Navigation">
            <a href="#services" className="di-link">
              <RandomLetterSwap label="Services" staggerDuration={0.025} />
            </a>
            <span className="di-sep" aria-hidden="true">/</span>
            <a href="#results" className="di-link">
              <RandomLetterSwap label="Results" staggerDuration={0.025} />
            </a>
            <span className="di-sep" aria-hidden="true">/</span>
            <a href="#case-studies" className="di-link">
              <RandomLetterSwap label="Reports" staggerDuration={0.025} />
            </a>
            <span className="di-sep" aria-hidden="true">/</span>
            <a href="#process" className="di-link">
              <RandomLetterSwap label="Process" staggerDuration={0.025} />
            </a>
            <span className="di-sep" aria-hidden="true">/</span>
            <a href="#faq" className="di-link">
              <RandomLetterSwap label="FAQ" staggerDuration={0.025} />
            </a>
            <span className="di-sep" aria-hidden="true">/</span>
            <a href="#contact" className="di-link">
              <RandomLetterSwap label="Contact" staggerDuration={0.025} />
            </a>
          </nav>

          <a href="#contact" className="di-cta">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className="di-hamburger"
            aria-label={mobileNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {mobileNavOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileNavOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <nav className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-top">
              <span className="mobile-drawer-brand">growvity</span>
              <button
                type="button"
                className="mobile-drawer-close"
                aria-label="Close menu"
                onClick={() => setMobileNavOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="mobile-drawer-links">
              <a href="#top" onClick={() => setMobileNavOpen(false)}>Home</a>
              <a href="#services" onClick={() => setMobileNavOpen(false)}>Services</a>
              <a href="#results" onClick={() => setMobileNavOpen(false)}>Results</a>
              <a href="#case-studies" onClick={() => setMobileNavOpen(false)}>Reports</a>
              <a href="#process" onClick={() => setMobileNavOpen(false)}>Process</a>
              <a href="#faq" onClick={() => setMobileNavOpen(false)}>FAQ</a>
            </div>
            <a href="#contact" className="mobile-drawer-cta" onClick={() => setMobileNavOpen(false)}>
              Let&apos;s Talk
            </a>
          </nav>
        </div>
      )}

      {!isIsland && (
        <header
          id="wipe-header-overlay"
          className="di-header"
          aria-hidden="true"
          style={{
            clipPath: 'var(--wipe-clip, polygon(0 0,0 0,0 0))',
            WebkitClipPath: 'var(--wipe-clip, polygon(0 0,0 0,0 0))',
            pointerEvents: 'none',
            color: '#f8fbfe',
          }}
        >
          <div className="di-inner" style={{ pointerEvents: 'none' }}>
            <span className="di-brand" style={{ color: '#f8fbfe' }}>
              <img src="/LOGO/logo-09.webp" alt="" width="26" height="26" />
              <span>growvity</span>
            </span>
            <nav className="di-nav">
              <span className="di-link" style={{ color: '#f8fbfe' }}>Services</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>Results</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>Reports</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>Process</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>FAQ</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>Contact</span>
            </nav>
            <span className="di-cta" style={{ background: '#5eb2f2', color: '#002846' }}>
              Let&apos;s Talk
            </span>
          </div>
        </header>
      )}

      <HelixRibbonHero
        showNav={false}
        background="#f8fbfe"
        foreground="#002846"
        brand="growvity"
        greeting="Grow Your"
        name="Brand."
        portrait="/LOGO/logo-09.webp"
        portraitAlt="Growvity Logo"
        count="( 06 services )"
        bio="A modern digital agency helping brands grow through SEO, custom website building, and smart digital solutions."
        scrollHint="Scroll to explore"
        cta={{ label: "Let's Talk", href: '#contact' }}
      />

      <main>
        <section className="marquee-section" id="marquee" aria-label="Core capabilities">
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="marquee-content" aria-hidden={dup === 1}>
                <span>Technical SEO</span><span className="m-dot">&bull;</span>
                <span>Custom Website Building</span><span className="m-dot">&bull;</span>
                <span>UI/UX Architecture</span><span className="m-dot">&bull;</span>
                <span>Performance Marketing</span><span className="m-dot">&bull;</span>
                <span>Conversion Optimization</span><span className="m-dot">&bull;</span>
                <span>Brand Strategy</span><span className="m-dot">&bull;</span>
              </div>
            ))}
          </div>
        </section>

        <section className="philosophy-section" id="philosophy" aria-labelledby="philosophy-title">
          <div className="container philosophy-grid">
            <div>
              <h2 className="section-title philosophy-title" id="philosophy-title">
                Can your website turn a visit into a lead?
              </h2>
              <p className="philosophy-lead">
                We start with what you want customers to do. Then we build the site around making that action easy.
              </p>
              <a href="#contact" className="philosophy-link">
                Tell us about your project <span aria-hidden="true">→</span>
              </a>
            </div>

            <div>
              <h3 className="philosophy-outcomes-title">What that looks like</h3>
              <ul className="philosophy-outcomes">
                {CLIENT_OUTCOMES.map(({ title, desc }) => (
                  <li key={title}>
                    <h4>{title}</h4>
                    <p>{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="promises-section" id="promises" aria-labelledby="promises-title">
          <div className="container promises-layout">
            <div className="section-header">
              <h2 className="section-title" id="promises-title">Know what you’ll get before you sign.</h2>
              <p className="section-desc">
                See the design, know how fast your site will be, and get help once it’s live.
              </p>
            </div>
            <ol className="promises-list">
              {PROMISES.map(({ stage, title, desc }) => (
                <li key={stage}>
                  <span className="promise-stage">{stage}</span>
                  <div>
                    <h3 className="promise-title">{title}</h3>
                    <p className="promise-desc">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="results-section" id="results">
          <div className="container">
            <div className="results-grid">
              {METRICS.map((m, idx) => (
                <div key={m.label} className="result-item reveal-up" style={{ '--delay': `${idx * 80}ms` }}>
                  <div
                    className="result-number"
                    data-count={m.count}
                    data-decimals={m.decimals}
                    data-suffix={m.suffix}
                  >
                    0{m.suffix}
                  </div>
                  <div className="result-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CaseStudiesSection />

        <section className="showcase-section" id="showcase">
          <div className="container">
            <div className="section-header reveal-up" style={{ marginBottom: '2rem' }}>
              <h2 className="section-title">Digital experiences built to stand out.</h2>
              <p className="section-desc">
                Scroll through a glimpse of the interfaces, systems, and brand worlds we engineer for ambitious teams.
              </p>
            </div>
          </div>
          <ZoomParallax images={PARALLAX_IMAGES} />
        </section>

        <section className="process-section" id="process">
          <div className="container">
            <div className="section-header reveal-up">
              <h2 className="section-title">How We Work Together.</h2>
              <p className="section-desc">
                A transparent, collaborative four-step journey designed to turn your ideas into a high-performing digital product with complete clarity at every stage.
              </p>
            </div>

            <div
              className="process-tabs"
              role="tablist"
              aria-label="Project phases"
              onKeyDown={(event) => {
                const last = PROCESS_STEPS.length - 1;
                const next = {
                  ArrowLeft: activePhase === 0 ? last : activePhase - 1,
                  ArrowRight: activePhase === last ? 0 : activePhase + 1,
                  Home: 0,
                  End: last,
                }[event.key];
                if (typeof next !== 'number') return;
                event.preventDefault();
                event.currentTarget.querySelectorAll('[role="tab"]')[next]?.focus();
                setActivePhase(next);
              }}
            >
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activePhase === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    id={`process-tab-${item.step}`}
                    aria-selected={isActive}
                    aria-controls={`process-phase-${item.step}`}
                    tabIndex={isActive ? 0 : -1}
                    className="process-tab"
                    onClick={() => setActivePhase(idx)}
                  >
                    <span className="process-tab-step">{item.step}</span>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="process-phase"
                id={`process-phase-${item.step}`}
                role="tabpanel"
                aria-labelledby={`process-tab-${item.step}`}
                tabIndex={0}
                hidden={idx !== activePhase}
              >
                <div className="process-detail">
                  <div>
                    <h3 className="process-detail-title">{item.subtitle}</h3>
                    <p className="process-detail-desc">{item.desc}</p>
                    <button
                      type="button"
                      className="process-next-btn"
                      onClick={() => setActivePhase((idx + 1) % PROCESS_STEPS.length)}
                    >
                      Next: {PROCESS_STEPS[(idx + 1) % PROCESS_STEPS.length].step} {PROCESS_STEPS[(idx + 1) % PROCESS_STEPS.length].title} →
                    </button>
                  </div>
                  <div className="process-detail-deliverables">
                    <h4 className="deliverables-label">What You Receive</h4>
                    <ul>
                      {item.deliverables.map((deliverable) => <li key={deliverable}>{deliverable}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Questions business owners ask us.</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <h3>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        onClick={() => setOpenFaq((current) => current === idx ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                    </h3>
                    <div
                      className="faq-panel"
                      id={`faq-answer-${idx}`}
                      data-open={isOpen}
                      inert={!isOpen}
                    >
                      <div className="faq-panel-inner">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="container">
            <ProjectEnquiry />
          </div>
        </section>
      </main>

      <StickerSlapFooter
        wordmark="growvity"
        homeHref="#top"
        navLabel="work"
        navHref="#case-studies"
        chatHref="https://wa.me/916235603789?text=Hi%20Growvity%20Team%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20project%20enquiry."
        chatLabel="chat on whatsapp"
        jobsLabel="explore"
        jobs={[
          { title: 'services', href: '#services' },
          { title: 'results', href: '#results' },
          { title: 'reports', href: '#case-studies' },
          { title: 'process', href: '#process' },
          { title: 'faq', href: '#faq' },
        ]}
        officeLabel="growvity"
        address={['seo & organic growth', 'high-speed websites', 'scalable growth systems']}
        mapLabel="Start a project"
        mapHref="#contact"
        contactLabel="contact"
        email="growvityinfo@gmail.com"
        note=""
        socials={[
          { kind: 'instagram', href: '#', label: 'Instagram' },
          {
            kind: 'whatsapp',
            href: 'https://wa.me/916235603789?text=Hi%20Growvity%20Team%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20discuss%20a%20project%20enquiry.',
            label: 'WhatsApp',
          },
        ]}
        stickers={[
          { kind: 'burst', text: 'seo', label: 'SEO growth sticker' },
          { kind: 'bolt', label: 'Speed & Core Web Vitals sticker' },
          { kind: 'bubble', text: 'grow!', label: 'Growvity sticker' },
          { kind: 'growth', label: 'Analytics & growth sticker' },
          { kind: 'burst', text: 'roi', label: 'ROI sticker' },
          { kind: 'bubble', text: 'web', label: 'Web design & dev sticker' },
        ]}
        credits={[
          { role: 'agency', name: 'Growvity Digital Agency' },
          { role: 'copyright', name: `© ${new Date().getFullYear()} All rights reserved` },
        ]}
        paper="#f8fbfe"
        panel="#002846"
        ink="#002846"
        cream="#f8fbfe"
        accent="#5eb2f2"
        fontSans="'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif"
      />

      {policyModal && (
        <div
          className="policy-modal-backdrop"
          onClick={() => setPolicyModal(null)}
          role="dialog"
          aria-modal="true"
          aria-label={policyModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        >
          <div className="policy-modal" onClick={(e) => e.stopPropagation()}>
            <div className="policy-modal-top">
              <h3>{policyModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}</h3>
              <button type="button" className="policy-modal-close" onClick={() => setPolicyModal(null)}>
                Close
              </button>
            </div>
            {policyModal === 'privacy' ? (
              <div className="policy-modal-body">
                <p><strong>What we collect:</strong> When you submit a project enquiry or message us on WhatsApp, we collect only the details you voluntarily provide—such as your name, business name, contact information, and project requirements.</p>
                <p><strong>How we collect it:</strong> Information is collected strictly through our Project Enquiry form or when you initiate a conversation with us on WhatsApp (+91 62356 03789). We do not use intrusive third-party tracking to harvest personal data.</p>
                <p><strong>How we use it:</strong> Your information is used solely to understand your project, prepare proposals, and communicate with you. We never sell, rent, or share your data with third parties.</p>
                <p><strong>Questions or data removal:</strong> Message us anytime on WhatsApp at +91 62356 03789 to update or delete your enquiry details.</p>
              </div>
            ) : (
              <div className="policy-modal-body">
                <p><strong>Scope of services:</strong> All website, SEO, UI/UX, and performance marketing engagements are governed by a clear written scope, timeline, and deliverables agreed upon before work begins.</p>
                <p><strong>Confidentiality:</strong> Client campaign data, analytics, and business details shared with Growvity are kept strictly confidential. Any performance reports showcased are anonymized.</p>
                <p><strong>Contact:</strong> For any questions regarding these terms, reach out via WhatsApp at +91 62356 03789.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
