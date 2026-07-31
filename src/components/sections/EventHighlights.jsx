// ============================================================
// EventHighlights — 6 event cards with staggered scroll reveal
// ============================================================
import { useRef, useEffect } from 'react';
import {
  Mic2, Users, Rocket, BrainCircuit, Network, Wrench, ArrowRight
} from 'lucide-react';
import { events } from '../../data/events';
import SectionHeading from '../ui/SectionHeading';
import './EventHighlights.css';

// Map icon name strings to Lucide components
const ICON_MAP = {
  Mic2, Users, Rocket, BrainCircuit, Network, Wrench,
};

const EventCard = ({ event, index }) => {
  const IconComponent = ICON_MAP[event.icon] || Rocket;

  return (
    <div
      className={`event-card reveal reveal-delay-${(index % 3) + 1} ${event.color === 'feature' ? 'event-card--feature' : ''
        }`}
      id={`event-${event.id}`}
    >
      {/* Badge */}
      <span className="event-card__badge">{event.badge}</span>

      {/* Icon */}
      <div className="event-card__icon" aria-hidden="true">
        <IconComponent size={24} strokeWidth={1.75} />
      </div>

      {/* Title */}
      <h3 className="event-card__title">{event.title}</h3>

      {/* Description */}
      <p className="event-card__desc">{event.description}</p>

      {/* Arrow */}
      <div className="event-card__arrow" aria-hidden="true">
        Learn more <ArrowRight size={13} />
      </div>
    </div>
  );
};

const EventHighlights = () => {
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="events section" id="events" ref={sectionRef}>
      <div className="container">
        <div className="events__header">
          <SectionHeading
            tag="Event Highlights"
            title={<>What Happens at <span className="gradient-text">TES 5.0</span></>}
            subtitle="Six immersive experiences. One unforgettable day."
            className="reveal"
          />
        </div>

        <div className="events__grid">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventHighlights;
