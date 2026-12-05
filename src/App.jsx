import { useEffect, useState } from 'react';
import HelixRibbonHero from './components/HelixRibbonHero.jsx';
import RandomLetterSwap from './components/RandomLetterSwap.jsx';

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

export default function App() {
  const [formStatus, setFormStatus] = useState('');
  const [isIsland, setIsIsland] = useState(false);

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

        <section className="services-section" id="services">
          <div className="container">
            <div className="section-header reveal-up">
              <span className="section-eyebrow">What We Do</span>
              <h2 className="section-title">
                Digital solutions engineered for <span className="text-sky">measurable growth</span>
              </h2>
              <p className="section-desc">
                From search-first architecture to high-converting websites, we build the digital foundation your brand needs to lead.
              </p>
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
