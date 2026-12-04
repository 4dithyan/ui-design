import { useEffect, useRef, useState } from 'react';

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

const STORY_CHAPTERS = [
  {
    num: '01',
    tag: 'Chapter 01 • Diagnose',
    title: 'We uncover what is holding your brand back.',
    desc: 'Slow load times, broken crawl paths, and unclear messaging silently kill conversions. We run a deep technical & UX audit to pinpoint every leak.',
    metricLabel: 'Lighthouse Performance',
    metricBefore: '42',
    metricAfter: '99',
  },
  {
    num: '02',
    tag: 'Chapter 02 • Architect & Build',
    title: 'We engineer a fast, conversion-first experience.',
    desc: 'Every section, interaction, and line of code is crafted to guide visitors effortlessly from curiosity to action.',
    metricLabel: 'First Contentful Paint',
    metricBefore: '3.8s',
    metricAfter: '0.7s',
  },
  {
    num: '03',
    tag: 'Chapter 03 • Compound Growth',
    title: 'Your organic traffic & leads scale month after month.',
    desc: 'With semantic SEO, clean Core Web Vitals, and continuous optimization, your website becomes your #1 growth engine.',
    metricLabel: 'Organic Traffic Lift',
    metricBefore: '1.0x',
    metricAfter: '+240%',
  },
];

const CASE_STUDIES = [
  {
    badge: 'SEO + Web Rebuild',
    stat: '+240%',
    statLabel: 'Organic Traffic in 6 Months',
    title: 'Groworbis Commerce',
    desc: 'Complete storefront rebuild with technical SEO architecture and sub-second page transitions.',
    theme: 'thumb-navy',
  },
  {
    badge: 'Brand + Landing System',
    stat: '3.4x',
    statLabel: 'Lead Conversion Lift',
    title: 'OOBE Design Studio',
    desc: 'Interactive portfolio and conversion-focused inquiry flow with custom scroll-driven storytelling.',
    theme: 'thumb-sky',
  },
  {
    badge: 'Full-Stack Digital',
    stat: '0.8s',
    statLabel: 'First Contentful Paint',
    title: 'Xpress Squad Logistics',
    desc: 'High-speed web platform and local SEO dominance across 12 regional service hubs.',
    theme: 'thumb-storm',
  },
];

const METRICS = [
  { count: 150, decimals: 0, suffix: '+', label: 'Projects Delivered' },
  { count: 3.2, decimals: 1, suffix: 'x', label: 'Avg. Traffic Growth' },
  { count: 99, decimals: 0, suffix: '%', label: 'Client Retention' },
  { count: 40, decimals: 0, suffix: '+', label: 'Global Brands' },
];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storyProgress, setStoryProgress] = useState(0);
  const [heroScroll, setHeroScroll] = useState(0);
  const [formStatus, setFormStatus] = useState('');

  const laptopRef = useRef(null);
  const storySectionRef = useRef(null);
  const heroSectionRef = useRef(null);

  useEffect(() => {
    let rafId = null;

    const updateOnScroll = () => {
      const top = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (top / docHeight) * 100)) : 0);
      setIsScrolled(top > 20);

      // Hero scroll scrub (0 to 1 over first 520px)
      setHeroScroll(Math.min(1, Math.max(0, top / 520)));

      // Sticky Story Section scrub (0 to 1)
      if (storySectionRef.current) {
        const rect = storySectionRef.current.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          const p = Math.min(1, Math.max(0, -rect.top / scrollable));
          setStoryProgress(p);
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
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

  const handleHeroMouseMove = (e) => {
    if (!laptopRef.current || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    laptopRef.current.style.transform = `perspective(1000px) rotateY(${-12 + x * 12}deg) rotateX(${4 - y * 10}deg)`;
  };

  const handleHeroMouseLeave = () => {
    if (laptopRef.current) {
      laptopRef.current.style.transform = 'perspective(1000px) rotateY(-12deg) rotateX(4deg)';
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.currentTarget.elements.name.value.trim();
    setFormStatus(`Thanks, ${name || 'there'}! Your free audit request has been received. We'll reach out within 24 hours.`);
    e.currentTarget.reset();
  };

  // Active chapter 0, 1, or 2 based on storyProgress
  const activeChapter = Math.min(2, Math.floor(storyProgress * 3));
  const chartDashOffset = Math.max(0, 260 - storyProgress * 260);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#hero" className="brand" aria-label="Growvity Home">
            <img src="/LOGO/logo-09.png" alt="Growvity logo mark" className="brand-mark" width="36" height="36" />
            <span className="brand-name">growvity</span>
          </a>

          <nav className="main-nav" aria-label="Primary Navigation">
            <a href="#story" className="nav-link">Story</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#work" className="nav-link">Our Work</a>
            <a href="#results" className="nav-link">Results</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <div className="header-actions">
            <a href="#contact" className="btn btn-outline-pill">
              <span>Let's Talk</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3.333 8h9.334M8.667 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <button
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        <div className="mobile-nav" hidden={!mobileOpen}>
          {['story', 'services', 'work', 'results', 'contact'].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </div>
      </header>

      <main>
        {/* Hero with Scroll-Scrubbed Parallax */}
        <section className="hero" id="hero" ref={heroSectionRef}>
          <div className="container hero-grid">
            <div
              className="hero-content"
              style={{
                transform: `translateY(${heroScroll * -28}px)`,
                opacity: Math.max(0.25, 1 - heroScroll * 0.75),
              }}
            >
              <div className="hero-badge reveal-up" style={{ '--delay': '0ms' }}>
                <span className="badge-dot" />
                <span>Digital Agency &bull; Kerala, India</span>
              </div>

              <h1 className="hero-title reveal-up" style={{ '--delay': '90ms' }}>
                Grow Your Brand.<br />
                Scale Your <span className="text-sky">Business.</span>
              </h1>

              <p className="hero-subtitle reveal-up" style={{ '--delay': '180ms' }}>
                A modern digital agency helping brands grow through SEO,
                web development, and smart digital solutions.
              </p>

              <div className="hero-cta-group reveal-up" style={{ '--delay': '260ms' }}>
                <a href="#story" className="btn btn-navy">
                  <span>Explore Our Story</span>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M3.75 9h10.5M9.75 4.5L14.25 9l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a href="#work" className="btn-play-link">
                  <span className="play-circle" aria-hidden="true">
                    <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor">
                      <path d="M1 1.5v11l9.5-5.5L1 1.5z" />
                    </svg>
                  </span>
                  <span>Watch Our Work</span>
                </a>
              </div>
            </div>

            <div
              className="hero-visual reveal-scale"
              style={{ '--delay': '140ms' }}
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
            >
              <div className="geo-sparkle" style={{ transform: `translateY(${heroScroll * -36}px) rotate(${heroScroll * 45}deg)` }} aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 0L16.8 11.2L28 14L16.8 16.8L14 28L11.2 16.8L0 14L11.2 11.2L14 0Z" fill="#002846" />
                </svg>
              </div>
              <div className="geo-arc-navy" style={{ transform: `translate(${heroScroll * 20}px, ${heroScroll * -24}px)` }} aria-hidden="true" />
              <div className="geo-arc-pale" style={{ transform: `translate(${heroScroll * -18}px, ${heroScroll * 18}px)` }} aria-hidden="true" />
              <div className="geo-arc-storm" style={{ transform: `translateY(${heroScroll * 26}px)` }} aria-hidden="true" />
              <div className="geo-blob-pale" aria-hidden="true" />

              <div
                className="laptop-mockup"
                ref={laptopRef}
                style={{
                  transform: `perspective(1000px) rotateY(${-12 + heroScroll * 12}deg) rotateX(${4 - heroScroll * 4}deg) scale(${1 + heroScroll * 0.06})`,
                }}
              >
                <div className="laptop-screen">
                  <div className="screen-header">
                    <img src="/LOGO/logo-09.png" alt="" width="18" height="18" />
                    <span>growvity</span>
                  </div>
                  <div className="screen-body">
                    <div className="screen-copy">
                      <p className="screen-headline">
                        Build<br />Smarter.<br /><span className="text-sky">Grow Bigger.</span>
                      </p>
                      <span className="screen-pill-btn">&rarr;</span>
                    </div>
                    <div className="screen-arch-graphic">
                      <div className="arch-bar b1" />
                      <div className="arch-bar b2" />
                      <div className="arch-bar b3" />
                    </div>
                  </div>
                </div>
                <div className="laptop-base" />
              </div>

              <div className="floating-metric" style={{ transform: `translateY(${heroScroll * -40}px)` }}>
                <span className="metric-dot" />
                <div>
                  <strong>+240%</strong>
                  <span>Avg. Organic Reach</span>
                </div>
              </div>
            </div>
          </div>

          <div className="container trusted-strip reveal-up" style={{ '--delay': '320ms' }}>
            <p className="trusted-label">Trusted by forward-thinking brands</p>
            <div className="trusted-logos">
              <div className="trusted-item"><span className="t-icon">&#10047;</span> Groworbis</div>
              <div className="trusted-divider" />
              <div className="trusted-item"><span className="t-icon">&#9670;</span> Deeyam</div>
              <div className="trusted-divider" />
              <div className="trusted-item"><span className="t-icon">&#10022;</span> Kootu</div>
              <div className="trusted-divider" />
              <div className="trusted-item"><span className="t-icon">&#9678;</span> OOBE Design</div>
              <div className="trusted-divider" />
              <div className="trusted-item"><span className="t-icon">&#10006;</span> Xpress Squad</div>
            </div>
          </div>

          <div className="container hero-bottom-bar">
            <a href="#story" className="scroll-explore">
              <span className="mouse-icon" aria-hidden="true"><span className="mouse-wheel" /></span>
              <span>Scroll to experience the story</span>
            </a>
            <div className="slide-indicator" aria-hidden="true">
              <span className="slide-num">01</span>
              <span className="slide-dash" />
              <span className="slide-num muted">03</span>
              <div className="slide-track"><div className="slide-fill" style={{ width: `${33 + storyProgress * 67}%` }} /></div>
            </div>
          </div>
        </section>

        {/* Infinite Capability Marquee */}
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

        {/* Sticky Scroll-Scrubbed Storytelling Section */}
        <section className="story-section" id="story" ref={storySectionRef}>
          <div className="story-sticky-viewport">
            <div className="container story-grid">
              {/* Left: Scrubbed Narrative */}
              <div className="story-narrative">
                <div className="story-chapter-pills">
                  {STORY_CHAPTERS.map((ch, idx) => (
                    <span
                      key={ch.num}
                      className={`chapter-pill${activeChapter === idx ? ' is-active' : ''}`}
                    >
                      {ch.num}
                    </span>
                  ))}
                </div>

                <span className="section-eyebrow">{STORY_CHAPTERS[activeChapter].tag}</span>
                <h2 className="story-title">{STORY_CHAPTERS[activeChapter].title}</h2>
                <p className="story-desc">{STORY_CHAPTERS[activeChapter].desc}</p>

                <div className="story-scrub-bar">
                  <div className="story-scrub-fill" style={{ width: `${storyProgress * 100}%` }} />
                </div>
              </div>

              {/* Right: Live Morphing Visual Stage */}
              <div className="story-stage">
                <div className="stage-card">
                  <div className="stage-card-top">
                    <span className="stage-dot" />
                    <span className="stage-label">{STORY_CHAPTERS[activeChapter].metricLabel}</span>
                  </div>

                  <div className="stage-comparison">
                    <div className="stage-before">
                      <span>Before</span>
                      <strong>{STORY_CHAPTERS[activeChapter].metricBefore}</strong>
                    </div>
                    <div className="stage-arrow">&rarr;</div>
                    <div className="stage-after">
                      <span>With Growvity</span>
                      <strong className="text-sky">{STORY_CHAPTERS[activeChapter].metricAfter}</strong>
                    </div>
                  </div>

                  {/* Animated SVG Growth Curve driven by scroll */}
                  <div className="stage-chart">
                    <svg viewBox="0 0 300 100" className="growth-svg" aria-hidden="true">
                      <defs>
                        <linearGradient id="skyGrad" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#baddef" />
                          <stop offset="100%" stopColor="#5eb2f2" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 10 85 Q 80 80, 140 52 T 290 12"
                        fill="none"
                        stroke="rgba(186,221,239,0.25)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 10 85 Q 80 80, 140 52 T 290 12"
                        fill="none"
                        stroke="url(#skyGrad)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="260"
                        strokeDashoffset={chartDashOffset}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section" id="services">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">What We Do</span>
              <h2 className="section-title">Digital solutions engineered for <span className="text-sky">measurable growth</span></h2>
              <p className="section-desc">From search-first architecture to high-converting websites, we build the digital foundation your brand needs to lead.</p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service, idx) => (
                <article key={service.title} className="service-card reveal-up" style={{ '--delay': `${idx * 80}ms` }}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <ul className="service-tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Work */}
        <section className="work-section" id="work">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">Selected Work</span>
              <h2 className="section-title">Results that speak <span className="text-sky">for themselves</span></h2>
            </div>

            <div className="work-grid">
              {CASE_STUDIES.map((item, idx) => (
                <article key={item.title} className="work-card reveal-up" style={{ '--delay': `${idx * 120}ms` }}>
                  <div className={`work-thumb ${item.theme}`}>
                    <span className="work-badge">{item.badge}</span>
                    <div className="work-stat">{item.stat}</div>
                    <p className="work-stat-label">{item.statLabel}</p>
                  </div>
                  <div className="work-info">
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Metrics */}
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

        {/* CTA / Contact Section */}
        <section className="cta-section" id="contact">
          <div className="container">
            <div className="cta-box reveal-scale">
              <div className="cta-glow" aria-hidden="true" />
              <span className="section-eyebrow light">Start a Project</span>
              <h2 className="cta-title">Ready to grow your brand?</h2>
              <p className="cta-desc">Tell us about your goals—whether it's ranking #1 on Google, launching a new website, or scaling your digital presence.</p>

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
            <a href="#story">Story</a>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} Growvity Digital Agency. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
