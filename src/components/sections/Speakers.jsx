// ============================================================
// Speakers — Coming Soon state with teaser placeholder cards
// ============================================================
import { useRef, useEffect } from 'react';
import { Mic, ExternalLink } from 'lucide-react';
import { speakers, speakersAnnounced } from '../../data/speakers';
import SectionHeading from '../ui/SectionHeading';
import './Speakers.css';

const SpeakerCard = ({ speaker }) => (
  <div className="speaker-card reveal">
    <div className="speaker-card__avatar">
      {speaker.image ? (
        <img src={speaker.image} alt={speaker.name} />
      ) : (
        <div className="speaker-card__avatar-placeholder" aria-label="Speaker photo coming soon" />
      )}
    </div>
    <div>
      <div className="speaker-card__name">{speaker.name}</div>
      {speaker.tag && (
        <div className="speaker-card__tag">{speaker.tag}</div>
      )}
    </div>
    {speaker.linkedin && speaker.linkedin !== '#' && (
      <a href={speaker.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${speaker.name} on LinkedIn`}>
        <ExternalLink size={14} color="var(--color-text-faint)" />
      </a>
    )}
  </div>
);

const Speakers = () => {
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

  return (
    <section className="speakers section" id="speakers" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          tag="Speakers"
          title={<>Voices That <span className="gradient-text">Inspire</span></>}
          subtitle="Entrepreneurs, investors, and industry leaders taking the stage at TES 5.0."
          align="center"
          className="reveal"
        />

        {!speakersAnnounced && (
          <div className="speakers__coming-soon reveal reveal-delay-1">
            {/* Radar animation */}
            <div className="speakers__radar" aria-hidden="true">
              <div className="speakers__radar-ring" />
              <div className="speakers__radar-ring" />
              <div className="speakers__radar-ring" />
              <div className="speakers__radar-center">
                <Mic size={16} color="white" />
              </div>
            </div>
            <span className="speakers__coming-label">Stay tuned</span>
            <h3 className="speakers__coming-title">Speakers Being Finalized</h3>
            <p className="speakers__coming-desc">
              We're curating an exceptional lineup of entrepreneurs, investors, and industry leaders.
              Speaker announcements dropping soon — follow us to stay updated.
            </p>
          </div>
        )}

        {/* Teaser cards — blurred placeholders when not announced */}
        <div className="speakers__grid" aria-hidden={!speakersAnnounced}>
          {speakers.map((speaker) => (
            <SpeakerCard key={speaker.id} speaker={speaker} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
