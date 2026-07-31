// ============================================================
// Schedule — Vertical timeline with TBA state
// ============================================================
import { useState, useRef, useEffect } from 'react';
import { CalendarClock } from 'lucide-react';
import { scheduleAnnounced, scheduleDays, scheduleItems, scheduleTypeColors } from '../../data/schedule';
import SectionHeading from '../ui/SectionHeading';
import './Schedule.css';

const Schedule = () => {
  const [activeDay, setActiveDay] = useState(scheduleDays[0]?.id ?? 'day-1');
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

  const filteredItems = scheduleItems.filter((item) => item.dayId === activeDay);

  return (
    <section className="schedule section" id="schedule" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          tag="Schedule"
          title={<>The <span className="gradient-text">Agenda</span></>}
          subtitle="A day packed with sessions, competitions, and conversations designed to spark your entrepreneurial journey."
          className="reveal"
        />

        {!scheduleAnnounced ? (
          /* TBA state */
          <div className="schedule__tba reveal reveal-delay-1">
            <div className="schedule__tba-icon">
              <CalendarClock size={28} />
            </div>
            <h3 className="schedule__tba-title">Full Schedule Coming Soon</h3>
            <p className="schedule__tba-desc">
              We're finalizing the agenda for TES 5.0. The complete schedule will be published
              closer to the event date. Stay connected for updates.
            </p>
          </div>
        ) : (
          <>
            {/* Day tabs (multi-day support) */}
            {scheduleDays.length > 1 && (
              <div className="schedule__tabs reveal reveal-delay-1">
                {scheduleDays.map((day) => (
                  <button
                    key={day.id}
                    className={`schedule__tab ${activeDay === day.id ? 'schedule__tab--active' : ''}`}
                    onClick={() => setActiveDay(day.id)}
                  >
                    {day.label} {day.date !== 'TBA' ? `· ${day.date}` : ''}
                  </button>
                ))}
              </div>
            )}

            {/* Timeline */}
            <div className="schedule__timeline">
              {filteredItems.map((item, i) => (
                <div key={item.id} className={`schedule__item reveal reveal-delay-${Math.min(i + 1, 6)}`}>
                  <span className="schedule__item-time">{item.time !== 'TBA' ? item.time : '—'}</span>
                  <div
                    className="schedule__item-dot"
                    style={{ borderColor: scheduleTypeColors[item.type] ?? 'var(--color-border)' }}
                  />
                  <div className="schedule__item-content">
                    <div className="schedule__item-header">
                      <span className="schedule__item-title">{item.title}</span>
                      <span
                        className="schedule__item-type-dot"
                        style={{ background: scheduleTypeColors[item.type] ?? 'var(--color-surface-3)' }}
                        title={item.type}
                      />
                    </div>
                    {item.venue && item.venue !== 'TBA' && (
                      <div className="schedule__item-venue">{item.venue}</div>
                    )}
                    {item.description && (
                      <p className="schedule__item-desc">{item.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Schedule;
