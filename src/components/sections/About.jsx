// ============================================================
// About — TES story, edition timeline, animated stat counters
// ============================================================
import { useRef, useEffect, useState } from 'react';
import { siteConfig } from '../../data/siteConfig';
import SectionHeading from '../ui/SectionHeading';
import useCountUp from '../../hooks/useCountUp';
import './About.css';

// Edition history data
const EDITIONS = [
  { edition: '1.0', theme: 'The Beginning', isCurrent: false },
  { edition: '2.0', theme: 'Scaling Ideas',  isCurrent: false },
  { edition: '3.0', theme: 'Building Foundations', isCurrent: false },
  { edition: '4.0', theme: 'IDEA → IMPACT', isCurrent: false },
  { edition: '5.0', theme: 'IDEA → IMPACT · Evolved', isCurrent: true, badge: 'Now Live' },
];

// ── Individual stat counter component ──────────────────────
const StatCounter = ({ stat, animate }) => {
  const { count, startCount } = useCountUp(stat.value, { duration: 2000 });

  useEffect(() => {
    if (animate && stat.value !== null) startCount();
  }, [animate]);

  return (
    <div className="about__stat-card reveal">
      {stat.value !== null ? (
        <div className="about__stat-number">
          {count}{stat.suffix}
        </div>
      ) : (
        <div className="about__stat-tba">TBA</div>
      )}
      <div className="about__stat-label">{stat.label}</div>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef(null);
  const [statsAnimated, setStatsAnimated] = useState(false);

  // Trigger counter animation when section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsAnimated(true);
          // Reveal all .reveal elements
          el.querySelectorAll('.reveal').forEach((r) => r.classList.add('visible'));
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about section" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about__grid">

          {/* ── Left: Evolution timeline ── */}
          <div className="about__evolution reveal">
            <p className="about__evolution-title">The TES Journey</p>
            <div className="about__timeline">
              {EDITIONS.map((ed) => (
                <div
                  key={ed.edition}
                  className={`about__timeline-item ${ed.isCurrent ? 'about__timeline-item--current' : ''}`}
                >
                  <div className="about__timeline-dot">{ed.edition}</div>
                  <div className="about__timeline-content">
                    <div className="about__timeline-edition">TES {ed.edition}</div>
                    <div className="about__timeline-theme">{ed.theme}</div>
                    {ed.badge && (
                      <span className="about__timeline-badge">{ed.badge}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Story + Stats ── */}
          <div className="about__story">
            <SectionHeading
              tag="About TES"
              title={<>Where <span className="gradient-text">Entrepreneurs</span> Are Made</>}
              className="reveal"
            />

            <div className="about__body reveal reveal-delay-1">
              <p>
                <strong>The Entrepreneurship Show (TES)</strong> is E-Cell ABESEC's flagship annual event —
                a full-day confluence that brings together students, founders, investors, and industry leaders
                under one roof.
              </p>
              <p>
                TES is not a seminar. It is a <strong>summit</strong> — a high-energy, immersive experience
                designed to bridge the gap between textbook knowledge and real-world entrepreneurship.
                From the main stage keynotes to the live pitching arena, every moment is engineered to inspire action.
              </p>
              <p>
                TES 5.0 continues the legacy of <strong>IDEA → IMPACT</strong>, pushing the boundaries of
                what a college entrepreneurship event can be.
              </p>
            </div>

            {/* Stat cards */}
            <div className="about__stats">
              {siteConfig.stats.map((stat, i) => (
                <StatCounter key={i} stat={stat} animate={statsAnimated} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
