import { useState, useMemo, useRef, useEffect } from 'react';
import CrumpledPaperReveal from './ui/CrumpledPaperReveal.tsx';
import './case-studies.css';

const CASE_STUDIES = [
  {
    id: 'scale-messaging',
    label: '01 · High-Scale Lead Generation',
    badge: 'CASE STUDY — 001',
    objective: 'Messaging & Brand Awareness',
    title: 'Scaling Customer Conversations at ₹14.47 Per Lead',
    purpose:
      'Built to attract new potential customers into direct chat conversations while keeping the brand visible to millions of people across Meta.',
    plainEnglish:
      'Out of ₹1,32,672 total ad spend, the primary messaging campaign generated 6,519 direct customer conversations at just ₹14.47 each, while awareness campaigns reached over 2.37 million people and delivered 9.09 million total ad views.',
    metrics: [
      { label: 'Messaging Conversations', value: '6,519', note: 'Top campaign alone (6,695 total)', highlight: true },
      { label: 'Cost Per Conversation', value: '₹14.47', note: 'Highly efficient lead cost', highlight: true },
      { label: 'Overall Ad Spend', value: '₹1,32,672', note: 'Across 10 active campaigns', highlight: false },
      { label: 'Total Ad Views (Impressions)', value: '9.09M', note: '2.37M+ unique people reached', highlight: false },
    ],
    image: '/images/reports/report-scale-messaging.webp',
    imageAlt: 'Anonymized Meta Ads Performance Table showing 6,519 messaging conversations and 9.09M impressions',
  },
  {
    id: 'website-purchases',
    label: '02 · Direct Website Sales',
    badge: 'CASE STUDY — 002',
    objective: 'Website Purchases',
    title: 'Driving Direct Online Purchases as Low as ₹33.43',
    purpose:
      'Focused on sending ready-to-buy shoppers directly to the client’s website to complete purchases.',
    plainEnglish:
      'With ₹57,741 invested across 21 campaigns, the ads reached 205,640 people and generated 916+ tracked website purchases. The top-performing campaign delivered 489 purchases at ₹59.24 each, while the most cost-efficient ad set achieved purchases at ₹33.43.',
    metrics: [
      { label: 'Top Campaign Purchases', value: '489', note: '916+ purchases across top rows', highlight: true },
      { label: 'Best Cost Per Purchase', value: '₹33.43', note: 'Top campaign avg: ₹59.24', highlight: true },
      { label: 'Total Ad Spend', value: '₹57,741', note: 'Across 21 ad campaigns', highlight: false },
      { label: 'Unique People Reached', value: '205,640', note: '533,305 total ad views', highlight: false },
    ],
    image: '/images/reports/report-website-purchases.webp',
    imageAlt: 'Anonymized Meta Ads Manager report showing website purchases and cost per purchase',
  },
  {
    id: 'messaging-reach',
    label: '03 · Dual Reach & Enquiries',
    badge: 'CASE STUDY — 003',
    objective: 'Reach & Messaging',
    title: '1.97M People Reached & 643 Direct Enquiries',
    purpose:
      'Designed to combine wide brand awareness with direct messaging enquiries on a lean budget.',
    plainEnglish:
      'On a total spend of ₹27,034, these 6 campaigns delivered 3.21 million ad views to 1.97 million unique people—at just ₹3.70 to ₹4.10 per 1,000 people reached—while also sparking 643 direct customer conversations starting at ₹21.90 each.',
    metrics: [
      { label: 'Total Conversations Started', value: '643', note: 'Starting at ₹21.90 per chat', highlight: true },
      { label: 'Cost Per 1,000 Reached', value: '₹3.70', note: 'Ultra-low awareness cost', highlight: true },
      { label: 'Total Ad Spend', value: '₹27,034', note: 'Across 6 focused campaigns', highlight: false },
      { label: 'Total Ad Views (Impressions)', value: '3.21M', note: '1.97M unique people reached', highlight: false },
    ],
    image: '/images/reports/report-messaging-reach.webp',
    imageAlt: 'Anonymized Meta Ads Manager report showing 3.21M impressions and 643 messaging conversations',
  },
];

export default function CaseStudiesSection() {
  const [openIdx, setOpenIdx] = useState(-1);
  const [modalOpen, setModalOpen] = useState(false);
  const splitRef = useRef(null);
  const savedScrollY = useRef(null);

  useEffect(() => {
    const lenis = window.__lenis;
    if (openIdx >= 0) {
      if (savedScrollY.current === null) {
        savedScrollY.current = window.scrollY;
      }
      const el = splitRef.current;
      if (el) {
        const offset = window.innerWidth <= 760 ? -72 : -92;
        if (lenis) {
          lenis.scrollTo(el, { offset, duration: 0.7 });
        } else {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    } else if (savedScrollY.current !== null) {
      const restoreY = savedScrollY.current;
      savedScrollY.current = null;
      if (lenis) {
        lenis.scrollTo(restoreY, { duration: 0.65 });
      } else {
        window.scrollTo({ top: restoreY, behavior: 'smooth' });
      }
    }
  }, [openIdx]);

  const sheets = useMemo(
    () =>
      CASE_STUDIES.map((c) => ({
        kind: 'photo',
        label: c.title,
        image: c.image,
        alt: c.imageAlt,
        caption: c.title,
        date: `${c.badge} · ${c.objective}`,
        paper: '#ffffff',
      })),
    [],
  );

  const isOpen = openIdx >= 0;
  const active = CASE_STUDIES[isOpen ? openIdx : 0];

  return (
    <section className="case-studies-section" id="case-studies" aria-labelledby="case-studies-title">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title" id="case-studies-title">
            Real campaign numbers, explained simply.
          </h2>
          <p className="section-desc">
            Hover or tap any crumpled report below to smooth it out on the left and read what the
            numbers mean for the business.
          </p>
        </div>

        <div ref={splitRef} className={`case-studies-split ${isOpen ? 'is-open' : ''}`}>
          <div className="case-studies-stage-wrap">
            {!isOpen && (
              <div className="case-studies-doodle" aria-hidden="true">
                <svg width="38" height="38" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 10 C 18 8, 26 14, 24 28" />
                  <path d="M18 24 L 24 30 L 30 23" />
                </svg>
                <span>Tap any crumpled report to unroll it</span>
              </div>
            )}
            <CrumpledPaperReveal
              sheets={sheets}
              height="clamp(360px, 48vh, 450px)"
              hint={false}
              onOpenChange={(idx) => setOpenIdx(idx)}
            />
          </div>

          {isOpen && (
            <div className="case-studies-detail-panel" data-cpr-sheet="" role="region" aria-live="polite">
              <button
                type="button"
                className="case-studies-back-btn"
                onClick={() => setOpenIdx(-1)}
              >
                ← Back to all reports
              </button>

              <div className="case-study-meta">
                <span className="case-study-badge">{active.badge}</span>
                <span className="case-study-objective">· {active.objective}</span>
              </div>

              <h3 className="case-study-heading">{active.title}</h3>
              <p className="case-study-purpose">{active.purpose}</p>

              <div className="case-study-plain">
                <div className="case-study-plain-label">What these results mean</div>
                <p className="case-study-plain-text">{active.plainEnglish}</p>
              </div>

              <div className="case-study-metrics">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="case-study-metric-label">{m.label}</div>
                    <div className={`case-study-metric-value ${m.highlight ? 'highlight' : ''}`}>
                      {m.value}
                    </div>
                    <div className="case-study-metric-note">{m.note}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="case-study-proof-btn"
                  onClick={() => setModalOpen(true)}
                >
                  View Full Anonymized Report
                </button>
                <span className="case-study-confidential">
                  Client names redacted for confidentiality.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {modalOpen && (
        <div
          className="case-study-modal-backdrop"
          onClick={() => setModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full anonymized Meta Ads report"
        >
          <div className="case-study-modal" onClick={(e) => e.stopPropagation()}>
            <div className="case-study-modal-top">
              <h4 className="case-study-modal-title">{active.badge} — {active.title}</h4>
              <button
                type="button"
                className="case-study-modal-close"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
            <img className="case-study-modal-img" src={active.image} alt={active.imageAlt} />
          </div>
        </div>
      )}
    </section>
  );
}
