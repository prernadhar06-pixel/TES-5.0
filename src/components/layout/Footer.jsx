// ============================================================
// Footer
// ============================================================
import { Heart, Link, Share2, Mail } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import './Footer.css';

const SOCIAL_ICONS = {
  instagram: Heart,
  linkedin:  Link,
  twitter:   Share2,
  email:     Mail,
};

const Footer = () => {
  const handleNavClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer" aria-label="Site footer">
      <div className="container">
        <div className="footer__inner">

          {/* ── Brand ── */}
          <div className="footer__brand">
            <a href="#hero" className="footer__logo" onClick={(e) => handleNavClick(e, '#hero')}>
              <span className="footer__logo-main">{siteConfig.eventName}</span>
              <span className="footer__logo-sub">{siteConfig.organizer}</span>
            </a>
            <p className="footer__tagline">
              <span>IDEA</span> → <span>IMPACT</span>
            </p>
            <div className="footer__socials">
              {Object.entries(siteConfig.socials).map(([platform, url]) => {
                const Icon = SOCIAL_ICONS[platform];
                if (!Icon) return null;
                return (
                  <a
                    key={platform}
                    href={url}
                    className="footer__social-link"
                    target={url !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={`${siteConfig.organizer} on ${platform}`}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* ── Quick links ── */}
          <div className="footer__col">
            <p className="footer__col-title">Quick Links</p>
            <nav className="footer__nav">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="footer__nav-link"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#register" className="footer__nav-link" onClick={(e) => handleNavClick(e, '#register')}>
                Register
              </a>
            </nav>
          </div>

          {/* ── Contact ── */}
          <div className="footer__col">
            <p className="footer__col-title">Contact</p>
            <nav className="footer__nav">
              <a href={siteConfig.socials.email} className="footer__nav-link">
                Email E-Cell
              </a>
              <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="footer__nav-link">
                Instagram
              </a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="footer__nav-link">
                LinkedIn
              </a>
            </nav>
          </div>

        </div>

        {/* ── Bottom bar ── */}
        <div className="footer__bottom">
          <p className="footer__copy">
            © {new Date().getFullYear()} <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')}>{siteConfig.organizer}</a>.
            &nbsp;All rights reserved.
          </p>
          <span className="footer__made-with">
            Made with ♥ by E-Cell ABESEC
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
