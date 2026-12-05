import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import HelixRibbonHero from './components/HelixRibbonHero.jsx';
import RandomLetterSwap from './components/RandomLetterSwap.jsx';
import { ZoomParallax } from './components/ui/zoom-parallax.tsx';

const PARALLAX_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    alt: 'Custom web development and clean code',
  },
  {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Analytics dashboard and conversion metrics',
  },
  {
    src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    alt: 'Data visualization and growth tracking',
  },
  {
    src: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
    alt: 'UI/UX design and prototyping',
  },
  {
    src: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    alt: 'Responsive web interfaces',
  },
  {
    src: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80',
    alt: 'Brand identity and digital craft',
  },
  {
    src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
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
  { count: 150, decimals: 0, suffix: '+', label: 'Projects Delivered' },
  { count: 3.2, decimals: 1, suffix: 'x', label: 'Avg. Traffic Growth' },
  { count: 99, decimals: 0, suffix: '%', label: 'Client Retention' },
  { count: 40, decimals: 0, suffix: '+', label: 'Global Brands' },
];

const PROMISES = [
  {
    num: '01',
    title: 'Free homepage concept first',
    desc: 'We design your homepage concept in 2–3 working days before you commit. Like the direction? Then we kick off.',
  },
  {
    num: '02',
    title: '90+ mobile speed, guaranteed',
    desc: 'Every launch is engineered for 90+ mobile PageSpeed and Core Web Vitals, because slow sites lose both customers and rankings.',
  },
  {
    num: '03',
    title: '3 months of free post-launch care',
    desc: 'Updates, backups, and up to 5 small content or layout tweaks a month—included free for 3 months after launch.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    phaseLabel: 'PHASE 01 OF 04',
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
    phaseLabel: 'PHASE 02 OF 04',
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
    phaseLabel: 'PHASE 03 OF 04',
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
    phaseLabel: 'PHASE 04 OF 04',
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

const PHILOSOPHY_PILLARS = [
  { label: 'Founded On', value: 'Design Excellence & Quality Craft' },
  { label: 'Approach', value: 'Clear, Goal-Driven Strategy' },
  { label: 'Delivery', value: 'Hands-On Dedicated Support' },
];

const COMMITMENTS = [
  {
    num: '01',
    title: 'Your Business Goals Come First',
    desc: 'We don’t push unnecessary complexity. Every decision is focused on turning visitors into paying customers and increasing your revenue.',
  },
  {
    num: '02',
    title: 'Effortless for Your Customers',
    desc: 'A website should be intuitive and pleasurable to browse. We create smooth, clear journeys where your customers find what they need in seconds.',
  },
  {
    num: '03',
    title: 'Built to Last & Easy to Manage',
    desc: 'No fragile setups or frustrating headaches. Everything is crafted cleanly so your team can easily update content and scale without stress.',
  },
  {
    num: '04',
    title: 'Design That Actually Gets Seen',
    desc: 'A gorgeous website is only valuable when people find it. We bake top-tier search visibility and marketing readiness directly into your launch.',
  },
  {
    num: '05',
    title: 'Smart Automation to Save You Time',
    desc: 'Practical technology that works for you: we set up automated assistants that answer inquiries, qualify leads, and save your team hours every week.',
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
  const [formStatus, setFormStatus] = useState('');
  const [isIsland, setIsIsland] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.35,
    });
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

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.currentTarget.elements.name.value.trim();
    setFormStatus(
      `Thanks, ${name || 'there'}! Your free audit request has been received. We'll reach out within 24 hours.`
    );
    e.currentTarget.reset();
  };

  return (
    <div id="top">
      <header className={`di-header${isIsland ? ' is-island' : ''}`}>
        <div className="di-inner">
          <a href="#top" className="di-brand" aria-label="Growvity Home">
            <img src="/LOGO/logo-09.png" alt="Growvity" width="26" height="26" />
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
            <a href="#contact" className="di-link">
              <RandomLetterSwap label="Contact" staggerDuration={0.025} />
            </a>
          </nav>

          <a href="#contact" className="di-cta">
            Let&apos;s Talk
          </a>
        </div>
      </header>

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
              <img src="/LOGO/logo-09.png" alt="" width="26" height="26" />
              <span>growvity</span>
            </span>
            <nav className="di-nav">
              <span className="di-link" style={{ color: '#f8fbfe' }}>Services</span>
              <span className="di-sep" style={{ color: 'rgba(248, 251, 254, 0.45)' }}>/</span>
              <span className="di-link" style={{ color: '#f8fbfe' }}>Results</span>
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
        portrait="/LOGO/logo-09.png"
        portraitAlt="Growvity Logo"
        count="( 06 services )"
        bio="A modern digital agency helping brands grow through SEO, custom website building, and smart digital solutions."
        scrollHint="Scroll to explore"
        cta={{ label: "Let's Talk", href: '#contact' }}
      />

      <main>
        <section className="ribbon-intro-section" id="services">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">What We Do</span>
              <h2 className="section-title">Websites, SEO &amp; digital systems built to convert.</h2>
              <p className="section-desc">
                Every project starts with one question: what should this website get people to do? Then we build it to do exactly that.
              </p>
            </div>
          </div>
        </section>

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

        <section className="philosophy-section" id="philosophy">
          <div className="container">
            <div className="philosophy-grid">
              <div className="philosophy-left reveal-up">
                <span className="section-eyebrow">Studio Philosophy</span>
                <h2 className="section-title">Thoughtfully designed. Intentionally built.</h2>
                <p className="philosophy-lead">
                  At Growvity, we combine world-class design, modern web development, digital marketing, and smart automation to build websites and products that genuinely help your business grow.
                </p>
                <p className="philosophy-body">
                  We work as your dedicated creative partner. Rather than confusing you with technical jargon or handing off designs that don&apos;t convert, our team takes care of the entire process from start to finish—delivering an experience that looks stunning, works effortlessly on every device, and delivers tangible business results.
                </p>

                <div className="philosophy-pillars">
                  {PHILOSOPHY_PILLARS.map((pillar) => (
                    <div key={pillar.label} className="pillar-item">
                      <span className="pillar-label">{pillar.label}</span>
                      <span className="pillar-value">{pillar.value}</span>
                    </div>
                  ))}
                </div>

                <div className="philosophy-cta-box">
                  <p>
                    <strong>Ready to collaborate?</strong> We partner with a curated selection of clients each quarter to give your vision our complete, undivided attention.
                  </p>
                  <a href="#contact" className="btn btn-sky">
                    <span>Start a Project</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3.333 8h9.334M8.667 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="philosophy-right reveal-up" style={{ '--delay': '100ms' }}>
                <div className="commitments-header">
                  <span className="commitments-badge">The Studio Standard</span>
                  <h3>Five Core Commitments</h3>
                </div>
                <div className="commitments-list">
                  {COMMITMENTS.map((item) => (
                    <div key={item.num} className="commitment-card">
                      <span className="commitment-num">{item.num}</span>
                      <div>
                        <h4>{item.title}</h4>
                        <p>{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="promises-section" id="promises">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">The Growvity Promise</span>
              <h2 className="section-title">Three promises, in writing.</h2>
              <p className="section-desc">
                The usual worries about hiring a digital agency, answered before you sign anything.
              </p>
            </div>
            <div className="promises-grid">
              {PROMISES.map((item, idx) => (
                <div key={item.num} className="promise-card reveal-up" style={{ '--delay': `${idx * 80}ms` }}>
                  <span className="promise-num">{item.num}</span>
                  <h3 className="promise-title">{item.title}</h3>
                  <p className="promise-desc">{item.desc}</p>
                </div>
              ))}
            </div>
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

        <section className="showcase-section" id="showcase">
          <div className="container">
            <div className="section-header reveal-up" style={{ marginBottom: '2rem' }}>
              <span className="section-eyebrow">Selected Craft</span>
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
              <span className="section-eyebrow">Our Process</span>
              <h2 className="section-title">How We Work Together.</h2>
              <p className="section-desc">
                A transparent, collaborative four-step journey designed to turn your ideas into a high-performing digital product with complete clarity at every stage.
              </p>
            </div>

            <div className="process-tabs" role="tablist" aria-label="Project phases">
              {PROCESS_STEPS.map((item, idx) => {
                const isActive = activePhase === idx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`process-tab${isActive ? ' is-active' : ''}`}
                    onClick={() => setActivePhase(idx)}
                  >
                    <span className="process-tab-step">{item.step}</span>
                    <span className="process-tab-text">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="process-detail-card reveal-up" role="tabpanel">
              <div className="process-detail-main">
                <span className="process-phase-badge">
                  {PROCESS_STEPS[activePhase].phaseLabel} · {PROCESS_STEPS[activePhase].subtitle}
                </span>
                <h3 className="process-detail-title">{PROCESS_STEPS[activePhase].title}</h3>
                <p className="process-detail-desc">{PROCESS_STEPS[activePhase].desc}</p>
              </div>
              <div className="process-detail-deliverables">
                <span className="deliverables-label">What You Receive</span>
                <ul>
                  {PROCESS_STEPS[activePhase].deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">FAQ</span>
              <h2 className="section-title">Questions business owners ask us.</h2>
            </div>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`faq-item reveal-up${isOpen ? ' is-open' : ''}`} style={{ '--delay': `${idx * 50}ms` }}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="faq-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    <div className="faq-panel" hidden={!isOpen}>
                      <p>{item.a}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="container">
            <div className="cta-box reveal-scale">
              <div className="cta-glow" aria-hidden="true" />
              <span className="section-eyebrow light">Start a Project</span>
              <h2 className="cta-title">Ready to grow your brand?</h2>
              <p className="cta-desc">
                Tell us about your goals—whether it's ranking #1 on Google, launching a new website, or scaling your digital presence.
              </p>

              <form className="cta-form" onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Your Name" required aria-label="Your Name" />
                <input type="email" name="email" placeholder="Work Email" required aria-label="Work Email" />
                <select name="service" aria-label="Service Needed">
                  <option value="seo">SEO &amp; Organic Growth</option>
                  <option value="web">Website Building</option>
                  <option value="design">UI/UX &amp; Branding</option>
                  <option value="marketing">Performance Marketing</option>
                </select>
                <button type="submit" className="btn btn-sky">
                  <span>Get Free Audit</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3.333 8h9.334M8.667 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
              <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/LOGO/logo-01.png" alt="Growvity" className="footer-logo" height="44" />
            <p>Modern digital agency crafting SEO, high-speed websites, and scalable growth systems.</p>
          </div>
          <div className="footer-links">
            <a href="#top">Home</a>
            <a href="#services">Services</a>
            <a href="#results">Results</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Growvity Digital Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
