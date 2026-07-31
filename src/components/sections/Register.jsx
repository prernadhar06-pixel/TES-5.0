// ============================================================
// Register — Final CTA section with countdown timer
// ============================================================
import { useState, useEffect, useRef } from 'react';
import { Calendar, MapPin, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import GlowButton from '../ui/GlowButton';
import './Register.css';

// ── Countdown timer hook ────────────────────────────────────
const useCountdown = (targetDateISO) => {
  const calculate = () => {
    if (!targetDateISO) return null;
    const diff = new Date(targetDateISO) - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };

  const [time, setTime] = useState(calculate);

  useEffect(() => {
    if (!targetDateISO) return;
    const id = setInterval(() => setTime(calculate()), 1000);
    return () => clearInterval(id);
  }, [targetDateISO]);

  return time;
};

// Pad to 2 digits
const pad = (n) => String(n).padStart(2, '0');

const Register = () => {
  const sectionRef = useRef(null);
  const countdown = useCountdown(siteConfig.eventDate);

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
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="register section" id="register" ref={sectionRef}>
      <div className="register__bg" aria-hidden="true" />
      <div className="register__grid-overlay" aria-hidden="true" />

      <div className="register__content">
        <span className="register__pretitle reveal">E-Cell ABESEC Presents</span>

        <h2 className="register__title reveal reveal-delay-1">
          <span>Your Idea Deserves</span>
          <span className="gradient-text">a Stage.</span>
        </h2>

        <p className="register__subtitle reveal reveal-delay-2">
          Join hundreds of student entrepreneurs, hear from industry leaders, compete on the
          main stage, and take the first step from <strong>IDEA</strong> to <strong>IMPACT</strong>.
        </p>

        {/* Countdown */}
        <div className="reveal reveal-delay-2">
          {countdown ? (
            <div className="register__countdown">
              {[
                { value: pad(countdown.days),    label: 'Days'    },
                { value: pad(countdown.hours),   label: 'Hours'   },
                { value: pad(countdown.minutes), label: 'Minutes' },
                { value: pad(countdown.seconds), label: 'Seconds' },
              ].map((unit, i, arr) => (
                <span key={unit.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-lg)' }}>
                  <div className="register__countdown-unit">
                    <div className="register__countdown-value">{unit.value}</div>
                    <span className="register__countdown-label">{unit.label}</span>
                  </div>
                  {i < arr.length - 1 && (
                    <span className="register__countdown-sep">:</span>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <div className="register__countdown">
              <span className="register__countdown-tba">Event Date · To Be Announced</span>
            </div>
          )}
        </div>

        {/* CTA Buttons */}
        <div className="register__ctas reveal reveal-delay-3">
          <GlowButton
            href={siteConfig.registrationLink}
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
          >
            {siteConfig.registrationOpen ? 'Register Now' : 'Registration Opening Soon'}
          </GlowButton>
          <GlowButton
            href={siteConfig.socials.instagram}
            variant="secondary"
            size="lg"
            icon={<ExternalLink size={16} />}
          >
            Follow for Updates
          </GlowButton>
        </div>

        {/* Event meta */}
        <div className="register__meta reveal reveal-delay-4">
          <div className="register__meta-item">
            <span className="register__meta-icon"><Calendar size={16} /></span>
            <span className="register__meta-label">Date</span>
            <span className="register__meta-value">
              {siteConfig.eventDate
                ? new Date(siteConfig.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
                : 'TBA'}
            </span>
          </div>
          <div className="register__meta-item">
            <span className="register__meta-icon"><MapPin size={16} /></span>
            <span className="register__meta-label">Venue</span>
            <span className="register__meta-value">{siteConfig.eventVenue}</span>
          </div>
          <div className="register__meta-item">
            <span className="register__meta-icon"><Clock size={16} /></span>
            <span className="register__meta-label">Duration</span>
            <span className="register__meta-value">{siteConfig.eventDuration}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
