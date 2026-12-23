// Placeholder content for the MEP Society website.
// Replace names, dates and contact details with the society's real information.

export const site = {
  name: "MEP Society",
  tagline: "Forum for Professional Development and Networking",
  pillars: ["Connect", "Transition", "Sustain"],
  phone: "+92 334 6070617",
  phoneHref: "tel:+923346070617",
  /** WhatsApp number (country code, no +) that receives form submissions */
  whatsappNumber: "923346070617",
  whatsappHref: "https://wa.me/923346070617?text=Hello%20MEP%20Society%2C%20I%20would%20like%20to%20know%20more.",
  email: "info@mep.org.pk",
  address: "797, 1st Floor, Block G4, Johar Town, Lahore",
  /** Cities where MEP Society is active */
  cities: ["Karachi", "Lahore", "Faisalabad", "Multan", "Islamabad"],
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61597303881200",
    linkedin: "https://www.linkedin.com/company/mep-society/",
    youtube: "https://www.youtube.com/@Mepsociety",
    instagram: "https://www.instagram.com/mep.society/",
  },
};

export type NavChild = { label: string; href: string; desc: string; icon: "users" | "landmark" | "history" | "calendar" | "newspaper" };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Who We Are", href: "/about", desc: "Our mission, vision and values", icon: "users" },
      { label: "Board of Governors", href: "/board", desc: "The leaders guiding the society", icon: "landmark" },
      { label: "Our History", href: "/about#history", desc: "Milestones since 2015", icon: "history" },
    ],
  },
  {
    label: "Activities",
    href: "/events",
    children: [
      { label: "Events & Activities", href: "/events", desc: "Seminars, trainings and site visits", icon: "calendar" },
      { label: "News & Updates", href: "/news", desc: "Latest announcements and press", icon: "newspaper" },
    ],
  },
  { label: "Speakers", href: "/speakers" },
  { label: "Membership", href: "/membership" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

/** MEP Connect 2027: single source for the popup, homepage section, events list and ticker. */
export const mepConnect = {
  title: "MEP Connect 2027",
  eyebrow: "Flagship Industry Event | Pakistan",
  tagline: "One platform for consultants, solution providers and industrial intelligentsia",
  slogan: "Connecting Minds, Powering the Future",
  /** ISO date, used for structured data and to stop the popup after the event */
  date: "2027-01-09",
  dateLabel: "9 January 2027",
  weekday: "Saturday",
  venue: "Faletti's Hotel, Lahore",
  time: "Programme starts 10:30 AM",
  fee: "PKR 5,000",
  phone: site.phone,
  phoneHref: site.phoneHref,
  flyer: "/images/mep-connect-2027.jpg",
  registerHref: `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    "Hello MEP Society, I would like to register for MEP Connect 2027 (9 January 2027, Faletti's Hotel, Lahore).",
  )}`,
};

export type AgendaPerson = { name: string; org?: string };
export type AgendaItem = {
  time: string;
  session: string;
  speaker?: AgendaPerson;
  /** Panel sessions: facilitator plus experts */
  panel?: { facilitator: AgendaPerson; experts: AgendaPerson[] };
  /** Lunch, tea and other breaks are highlighted */
  isBreak?: boolean;
};

/** MEP Connect 2027 programme, from the official event agenda. */
export const mepConnectAgenda: AgendaItem[] = [
  { time: "11:00 AM – 11:20 AM", session: "Opening & Introduction", speaker: { name: "Mr. Farooq Saeed", org: "ACS-GHE" } },
  { time: "11:20 AM – 11:30 AM", session: "Keynote Speaker Speech", speaker: { name: "Mr. Fahim I. Siddiqui", org: "FND" } },
  {
    time: "11:30 AM – 11:55 AM",
    session: "Compressed Air 4.0: From Energy Losses to Smart, Sustainable & Reliable Industrial Air Systems",
    speaker: { name: "Mr. Haris Javed", org: "AVS" },
  },
  { time: "11:55 AM – 12:15 PM", session: "Unlocking Hidden Energy Savings in Industrial Pumping Systems", speaker: { name: "Mr. Ali Raza", org: "KSB Pumps" } },
  { time: "12:15 PM – 12:40 PM", session: "Beyond the Boiler: The Future of Industrial Steam Saving", speaker: { name: "Mr. Zaid Abdullah", org: "Spirax Sarco" } },
  {
    time: "12:40 PM – 1:10 PM",
    session: "Beyond Extinguishers and Hydrants: Engineering Fire & Life Safety in Industrial Facilities",
    speaker: { name: "Mr. Zafar Ahmed", org: "FND" },
  },
  { time: "1:10 PM – 2:10 PM", session: "Lunch + Namaz Break", isBreak: true },
  { time: "2:10 PM – 2:20 PM", session: "Asset Integrity Management: Corrosion, Fatigue & Failure Prevention", speaker: { name: "Mr. Shahid", org: "DDFC" } },
  { time: "2:20 PM – 2:50 PM", session: "From Energy Management to Energy Transformation", speaker: { name: "Mr. Tahir Raza", org: "FND" } },
  {
    time: "2:55 PM – 3:35 PM",
    session: "Expert Roundtable: Future of Industrial Utilities",
    panel: {
      facilitator: { name: "Mr. Waqas Jafri", org: "FND" },
      experts: [
        { name: "Mr. Fahim Siddiqui", org: "FND" },
        { name: "Mr. Syed Mustafa Ali", org: "Interloop" },
        { name: "Mr. Munir Anjum", org: "Nishat Group" },
        { name: "Mr. Faisal Shahzad", org: "High noon" },
        { name: "Mr. Farooq Saeed", org: "ACS-GHE" },
      ],
    },
  },
  { time: "3:35 PM – 3:50 PM", session: "Closing Remarks & Souvenir Distribution" },
  { time: "3:50 PM – 4:10 PM", session: "Tea", isBreak: true },
];

export type EventSpeaker = {
  name: string;
  /** Badge shown on the card */
  label: "Keynote Speaker" | "Speaker" | "Panelist" | "Session Moderator";
  role: string;
  /** Talk title, or the roundtable for panelists */
  topic: string;
  /** Official flyer; leave out until it is available and an initials card is shown instead */
  image?: string;
  /** Row on the Speakers page: 1 = top (featured), 2 = second row, 3 = third row */
  tier: 1 | 2 | 3;
};

/** MEP Connect 2027 speakers. Order within each row follows this list. */
export const mepConnectSpeakers: EventSpeaker[] = [
  // Row 1
  {
    name: "Fahim Siddiqui",
    label: "Keynote Speaker",
    role: "CEO, FND Consulting Engineers",
    topic: "Keynote Speech · Panelist, Expert Round Table: Future of Industrial Utilities",
    image: "/images/speakers/fahim-siddiqui.jpg",
    tier: 1,
  },
  // Row 2
  {
    name: "Waqas Jafri",
    label: "Session Moderator",
    role: "Director & COO, FND Consulting Engineers",
    topic: "Expert Round Table: Future of Industrial Utilities",
    image: "/images/speakers/waqas-jafri.jpg",
    tier: 2,
  },
  {
    name: "Tahir Raza",
    label: "Speaker",
    role: "Director – North, FND Consulting",
    topic: "From Energy Management to Energy Transformation",
    image: "/images/speakers/tahir-raza.jpg",
    tier: 2,
  },
  {
    name: "Munir Anjum",
    label: "Panelist",
    role: "Director Power, Nishat Group",
    topic: "Expert Round Table: Future of Industrial Utilities",
    image: "/images/speakers/munir-anjum.jpg",
    tier: 2,
  },
  {
    name: "Syed Mustafa Ali",
    label: "Panelist",
    role: "Interloop",
    topic: "Expert Round Table: Future of Industrial Utilities",
    tier: 2,
  },
  {
    name: "Zafar Ahmed",
    label: "Speaker",
    role: "Director / Deputy GM, FND · Fire & Life-Safety Specialist | NFPA certified Professional",
    topic: "Fire Prevention to Protection: Building a Zero-Incident Culture",
    image: "/images/speakers/zafar-ahmed.jpg",
    tier: 2,
  },
  // Row 3
  {
    name: "Haris Javed",
    label: "Speaker",
    role: "AVS | Atlas Copco",
    topic: "Compressed Air 4.0: From Energy Losses to Smart, Sustainable & Reliable Industrial Air Systems",
    image: "/images/speakers/haris-javed.jpg",
    tier: 3,
  },
  {
    name: "Zaid Abdullah",
    label: "Speaker",
    role: "Spirax Sarco | Minimax Corp",
    topic: "Beyond the Boiler: The Future of Industrial Steam Saving",
    image: "/images/speakers/zaid-abdullah.jpg",
    tier: 3,
  },
];

export const announcements = [
  `${mepConnect.title} — ${mepConnect.dateLabel}, ${mepConnect.venue} · ${mepConnect.time} · Registration ${mepConnect.fee} · Limited seats`,
];

export const milestones = [
  { year: "2015", text: "MEP Society founded by a group of practising engineers" },
  { year: "2017", text: "First annual MEP technical seminar held" },
  { year: "2019", text: "Launch of the quarterly MEP Journal" },
  { year: "2021", text: "Student chapters started at partner universities" },
  { year: "2023", text: "Green Buildings & Energy Transition forum" },
  { year: "2026", text: "1,500+ members across the region" },
];

export type EventCategory = "Seminar" | "Training" | "Webinar" | "Site Visit" | "Conference";

/**
 * Set to true once the events below are real, confirmed events.
 * Until then the Events page does not send Event structured data to Google.
 */
export const eventsAreConfirmed = false;

/** Show only the flagship MEP Connect event on the site. Set to false to list every event again. */
const SHOW_ONLY_MEP_CONNECT = true;

export type EventItem = {
  /** ISO start date, used for structured data */
  date: string;
  /** ISO end date for multi-day events */
  endDate?: string;
  day: string;
  month: string;
  title: string;
  category: EventCategory;
  location: string;
  time: string;
  upcoming: boolean;
};

const allEvents: EventItem[] = [
  { date: "2026-12-12", day: "12", month: "Dec", title: "Full-Day Training: HVAC Load Calculation & Duct Design", category: "Training", location: "Johar Town, Lahore", time: "9:00 AM – 5:00 PM", upcoming: true },
  { date: "2026-12-17", day: "17", month: "Dec", title: "Webinar: Variable Refrigerant Flow Systems — Design Pitfalls", category: "Webinar", location: "Online (Zoom)", time: "7:00 PM – 8:30 PM", upcoming: true },
  { date: mepConnect.date, day: mepConnect.date.slice(8, 10), month: "Jan", title: mepConnect.title, category: "Conference", location: mepConnect.venue, time: "10:30 AM onwards", upcoming: true },
  { date: "2027-01-09", day: "09", month: "Jan", title: "Site Visit: Central Chiller Plant of a High-Rise Complex", category: "Site Visit", location: "Gulberg, Lahore", time: "10:00 AM – 1:00 PM", upcoming: true },
  { date: "2026-11-21", day: "21", month: "Nov", title: "Seminar: Fire Protection Codes for Commercial Buildings", category: "Seminar", location: "Avari Hotel, Lahore", time: "6:00 PM – 9:00 PM", upcoming: false },
  { date: "2026-11-08", day: "08", month: "Nov", title: "Electrical Power Distribution & Protection Coordination", category: "Training", location: "Johar Town, Lahore", time: "9:00 AM – 5:00 PM", upcoming: false },
  { date: "2026-10-25", day: "25", month: "Oct", title: "Webinar: Solar PV Integration in Building Services", category: "Webinar", location: "Online (Zoom)", time: "7:00 PM – 8:30 PM", upcoming: false },
  { date: "2026-10-11", day: "11", month: "Oct", title: "Seminar: Plumbing Design for Water Efficiency", category: "Seminar", location: "Pearl Continental, Lahore", time: "6:00 PM – 9:00 PM", upcoming: false },
];

export const events: EventItem[] = SHOW_ONLY_MEP_CONNECT
  ? allEvents.filter((e) => e.title.startsWith("MEP Connect"))
  : allEvents;

export type NewsItem = { tag: string; title: string; excerpt: string; date: string; accent: "blue" | "teal" | "green" };

export const news: NewsItem[] = [
  { tag: "Chapter News", title: "New Board of Governors installed for 2026–27", excerpt: "The incoming board took oath at the annual installation ceremony and outlined priorities for the year ahead.", date: "28 Nov 2026", accent: "blue" },
  { tag: "Sustainability", title: "MEP Society joins national energy-efficiency campaign", excerpt: "Members will support awareness sessions on efficient HVAC, lighting and water systems in commercial buildings.", date: "20 Nov 2026", accent: "green" },
  { tag: "Students", title: "Student design competition winners announced", excerpt: "Teams from five universities presented MEP designs for a net-zero community health centre.", date: "14 Nov 2026", accent: "teal" },
  { tag: "Training", title: "300+ engineers complete fire-protection certificate", excerpt: "The six-week programme covered sprinkler hydraulics, detection systems and code compliance.", date: "02 Nov 2026", accent: "blue" },
  { tag: "Journal", title: "MEP Journal Issue 08 now available", excerpt: "This issue features case studies on district cooling, smart metering and greywater reuse.", date: "25 Oct 2026", accent: "teal" },
  { tag: "Networking", title: "Industry mixer brings together consultants and contractors", excerpt: "Over 200 professionals attended the evening of networking and short technical talks.", date: "10 Oct 2026", accent: "green" },
];

export const journals = [
  { issue: "Issue 08", title: "District Cooling & Smart Metering", date: "Oct 2026" },
  { issue: "Issue 07", title: "Fire Safety in High-Rise Buildings", date: "Jul 2026" },
  { issue: "Issue 06", title: "Electrification & Energy Transition", date: "Apr 2026" },
  { issue: "Newsletter", title: "Chapter Highlights — Autumn 2026", date: "Sep 2026" },
];

export const board = [
  { name: "Engr. Member Name", role: "President", bio: "Leads the society's strategy, partnerships and annual programme." },
  { name: "Engr. Member Name", role: "President-Elect", bio: "Oversees continuing professional development and training." },
  { name: "Engr. Member Name", role: "Vice President", bio: "Coordinates chapters, committees and member engagement." },
  { name: "Engr. Member Name", role: "Secretary", bio: "Manages governance, records and communication with members." },
  { name: "Engr. Member Name", role: "Treasurer", bio: "Responsible for finance, budgeting and sponsorships." },
  { name: "Engr. Member Name", role: "Director — Technical", bio: "Curates seminars, webinars and the MEP Journal." },
  { name: "Engr. Member Name", role: "Director — Students", bio: "Runs student chapters, competitions and mentoring." },
  { name: "Engr. Member Name", role: "Director — Sustainability", bio: "Champions green-building and energy-efficiency initiatives." },
];

export const membershipTiers = [
  {
    name: "Student",
    price: "PKR 1,000",
    period: "/ year",
    features: ["Access to student chapter events", "Discounted training fees", "Mentorship programme", "Digital MEP Journal"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "PKR 5,000",
    period: "/ year",
    features: ["All seminars & webinars", "CPD certificates", "Member directory listing", "Voting rights", "Printed MEP Journal"],
    highlighted: true,
  },
  {
    name: "Corporate",
    price: "PKR 50,000",
    period: "/ year",
    features: ["Up to 10 nominated members", "Exhibition & sponsorship priority", "Logo on society website", "Hosted technical sessions"],
    highlighted: false,
  },
];
