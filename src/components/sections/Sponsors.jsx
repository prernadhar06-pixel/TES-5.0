// ============================================================
// Sponsors — Tiered sponsor logo wall with placeholders
// ============================================================
import { useRef, useEffect } from 'react';
import { Building2, Mail } from 'lucide-react';
import { sponsors, sponsorTierLabels } from '../../data/sponsors';
import SectionHeading from '../ui/SectionHeading';
import GlowButton from '../ui/GlowButton';
import { siteConfig } from '../../data/siteConfig';
import './Sponsors.css';

const TIER_ORDER = ['title', 'gold', 'silver', 'community'];

const SponsorCard = ({ sponsor }) => {
  const sizeClass = `sponsor-card--${sponsor.tier}`;
  const inner = sponsor.placeholder ? (
    <div className="sponsor-card__placeholder">
      <div className="sponsor-card__placeholder-icon">
        <Building2 size={16} />
      </div>
      <span className="sponsor-card__placeholder-name">{sponsor.name}</span>
    </div>
  ) : (
    <img src={sponsor.logo} alt={sponsor.name} />
  );

  return sponsor.url && sponsor.url !== '#' ? (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={`sponsor-card ${sizeClass} reveal`}>
      {inner}
    </a>
  ) : (
    <div className={`sponsor-card ${sizeClass} reveal`}>{inner}</div>
  );
};

const Sponsors = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((r) => r.classList.add('visible'));
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Group sponsors by tier
  const byTier = TIER_ORDER.reduce((acc, tier) => {
    acc[tier] = sponsors.filter((s) => s.tier === tier);
    return acc;
  }, {});

  return (
    <section className="sponsors section" id="sponsors" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          tag="Partners & Sponsors"
          title={<>Backed by the <span className="gradient-text">Ecosystem</span></>}
          subtitle="Organizations and brands powering the entrepreneurship movement at TES 5.0."
          align="center"
          className="reveal"
        />

        {TIER_ORDER.map((tier) => {
          const tierSponsors = byTier[tier];
          if (!tierSponsors || tierSponsors.length === 0) return null;
          return (
            <div key={tier} className="sponsors__tier reveal">
              <div className="sponsors__tier-label">{sponsorTierLabels[tier]}</div>
              <div className="sponsors__logo-row">
                {tierSponsors.map((s) => (
                  <SponsorCard key={s.id} sponsor={s} />
                ))}
              </div>
            </div>
          );
        })}

        {/* Become a sponsor CTA */}
        <div className="sponsors__cta reveal">
          <h3 className="sponsors__cta-title">Interested in Sponsoring TES 5.0?</h3>
          <p className="sponsors__cta-desc">
            Reach hundreds of driven student-entrepreneurs, connect your brand with the startup
            ecosystem, and make a meaningful impact. Let's talk.
          </p>
          <GlowButton
            href={siteConfig.socials.email}
            variant="secondary"
            icon={<Mail size={16} />}
          >
            Get in Touch
          </GlowButton>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
