// ============================================================
// Hero — Cinematic hero section with animated particle canvas
// ============================================================
import { useEffect, useRef } from 'react';
import { MapPin, Calendar, ArrowRight, Zap } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import GlowButton from '../ui/GlowButton';
import './Hero.css';

// ── Particle canvas background ──────────────────────────────
const PARTICLE_COUNT = 80;
const PARTICLE_SPEED = 0.3;
const CONNECTION_DIST = 130;
const ACCENT = { r: 255, g: 69, b: 0 };

class Particle {
  constructor(w, h) { this.reset(w, h); }
  reset(w, h) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - 0.5) * PARTICLE_SPEED;
    this.vy = (Math.random() - 0.5) * PARTICLE_SPEED;
    this.r = Math.random() * 1.8 + 0.6;
    this.alpha = Math.random() * 0.5 + 0.2;
  }
}

const useParticleCanvas = (canvasRef) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let w, h, particles;

    const init = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle(w, h));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ACCENT.r},${ACCENT.g},${ACCENT.b},${p.alpha})`;
        ctx.fill();

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap edges
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
      });

      animId = requestAnimationFrame(draw);
    };

    init();
    draw();

    const onResize = () => { init(); };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [canvasRef]);
};

// ── Ticker items ────────────────────────────────────────────
const TICKER_ITEMS = [
  "The Entrepreneurship Show",
  "E-Cell ABESEC",
  "IDEA → IMPACT",
  "Speaker Sessions",
  "Live Pitching",
  "Business Quiz",
  "Panel Discussions",
  "Startup Expo",
  "Workshops & Masterclasses",
  "Networking with Founders & Investors",
];

const Hero = () => {
  const canvasRef = useRef(null);
  useParticleCanvas(canvasRef);

  const { eventName, organizer, tagline, eventDate, eventVenue } = siteConfig;

  return (
    <section className="hero" id="hero" aria-label="Hero">
      {/* Particle canvas */}
      <canvas className="hero__canvas" ref={canvasRef} aria-hidden="true" />

      {/* Radial glow */}
      <div className="hero__radial-glow" aria-hidden="true" />

      {/* Main content */}
      <div className="hero__content">

        {/* Eyebrow badge */}
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          {organizer} &nbsp;·&nbsp; Flagship Event
        </div>

        {/* TES 5.0 — giant display */}
        <h1 className="hero__title">
          <span className="hero__title-tes">{eventName}</span>
        </h1>

        {/* IDEA → IMPACT */}
        <div className="hero__tagline" aria-label={tagline}>
          <span className="hero__tagline-word">IDEA</span>
          <span className="hero__tagline-arrow" aria-hidden="true">→</span>
          <span className="hero__tagline-word--accent">IMPACT</span>
        </div>

        {/* Subtitle */}
        <p className="hero__subtitle">
          The biggest entrepreneurship confluence of the season. Hear from founders,
          pitch your ideas, quiz your business mind, and network with the ecosystem.
        </p>

        {/* CTAs */}
        <div className="hero__ctas">
          <GlowButton
            href={siteConfig.registrationLink}
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
          >
            Register Now
          </GlowButton>
          <GlowButton
            href="#events"
            variant="secondary"
            size="lg"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#events')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Events
          </GlowButton>
        </div>

        {/* Meta pills */}
        <div className="hero__meta">
          <div className="hero__meta-pill">
            <span className="hero__meta-icon"><Calendar size={12} /></span>
            {eventDate ? new Date(eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Date · TBA'}
          </div>
          <div className="hero__meta-pill">
            <span className="hero__meta-icon"><MapPin size={12} /></span>
            {eventVenue !== 'TBA' ? eventVenue : 'Venue · TBA'}
          </div>
          <div className="hero__meta-pill">
            <span className="hero__meta-icon"><Zap size={12} /></span>
            5th Edition
          </div>
        </div>
      </div>

      {/* Scroll indicator */}


      {/* Ticker strip */}
      <div className="hero__ticker-wrapper" aria-hidden="true">
        <div className="hero__ticker-track">
          {/* Duplicate for seamless loop */}
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="hero__ticker-item">
              {item}
              <span className="hero__ticker-dot" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
