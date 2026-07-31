// ============================================================
// TES 5.0 — Schedule Data
// Set scheduleAnnounced = true and populate items when ready
// ============================================================

export const scheduleAnnounced = false;

// eventDate: ISO string for the day, used as day-tab label
export const scheduleDays = [
  { id: "day-1", label: "Day 1", date: "TBA" },
  // { id: "day-2", label: "Day 2", date: "TBA" },  ← uncomment if multi-day
];

export const scheduleItems = [
  // ── Replace with actual schedule when confirmed ──
  {
    id: "reg",
    dayId: "day-1",
    time: "TBA",
    title: "Registration & Check-in",
    type: "logistics",
    venue: "TBA",
    description: "Collect your delegate kit and meet fellow attendees.",
  },
  {
    id: "opening",
    dayId: "day-1",
    time: "TBA",
    title: "Opening Ceremony",
    type: "ceremony",
    venue: "Main Stage",
    description: "Welcome address by the E-Cell ABESEC President and Faculty Advisors.",
  },
  {
    id: "keynote-1",
    dayId: "day-1",
    time: "TBA",
    title: "Keynote Session",
    type: "keynote",
    venue: "Main Stage",
    description: "Inaugural keynote by a distinguished entrepreneur. Speaker TBA.",
  },
  {
    id: "panel-1",
    dayId: "day-1",
    time: "TBA",
    title: "Panel Discussion",
    type: "panel",
    venue: "Main Stage",
    description: "A high-energy discussion on building startups in today's landscape.",
  },
  {
    id: "pitch",
    dayId: "day-1",
    time: "TBA",
    title: "Live Pitching Competition",
    type: "competition",
    venue: "Main Stage",
    description: "Teams pitch their startup ideas to a live panel of judges.",
  },
  {
    id: "quiz",
    dayId: "day-1",
    time: "TBA",
    title: "Business Quiz",
    type: "competition",
    venue: "TBA",
    description: "Fast-paced team-based business and general knowledge quiz.",
  },
  {
    id: "networking",
    dayId: "day-1",
    time: "TBA",
    title: "Startup Expo & Networking",
    type: "networking",
    venue: "Exhibition Hall",
    description: "Open-floor networking with founders, investors, and mentors.",
  },
  {
    id: "closing",
    dayId: "day-1",
    time: "TBA",
    title: "Closing & Prize Distribution",
    type: "ceremony",
    venue: "Main Stage",
    description: "Awards, closing remarks, and the official end of TES 5.0.",
  },
];

// ── Schedule item type → color mapping ──────────────────────
export const scheduleTypeColors = {
  logistics:   "#666",
  ceremony:    "#FF6B00",
  keynote:     "#FF4500",
  panel:       "#FF6B00",
  competition: "#FF4500",
  networking:  "#FF8C42",
  workshop:    "#FF6B00",
};
