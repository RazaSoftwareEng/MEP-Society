// Blog posts. To add a post, append an object to `blogs` — the listing page,
// detail page, sitemap and SEO tags pick it up automatically.

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter title for search results (≤ 50 chars; " | MEP Society" is appended) */
  seoTitle: string;
  /** Meta description for search results (≤ 160 chars) */
  metaDescription: string;
  excerpt: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: "HVAC" | "Plumbing" | "Electrical";
  author: string;
  tags: string[];
  content: Block[];
};

const posts: BlogPost[] = [
  {
    slug: "hvac-cooling-load-calculation-mistakes",
    seoTitle: "HVAC Cooling Load Calculation: 7 Common Mistakes",
    metaDescription:
      "Avoid oversized chillers and humid rooms. Seven common HVAC cooling load calculation mistakes — thumb rules, latent load, ventilation — and how to fix them.",
    title: "7 Common HVAC Cooling Load Calculation Mistakes — and How to Avoid Them",
    excerpt:
      "Oversized chillers, humid rooms and high electricity bills often trace back to the load calculation. Here are seven mistakes we see most often in practice, and how to get them right.",
    date: "2026-11-24",
    category: "HVAC",
    author: "MEP Society Technical Committee",
    tags: ["HVAC", "Cooling Load", "ASHRAE", "Energy Efficiency"],
    content: [
      {
        type: "p",
        text: "The cooling load calculation is the foundation of every HVAC design. Equipment selection, duct and pipe sizing, electrical supply and even the building's long-term energy bill all depend on it. Yet in day-to-day practice, load calculations are often rushed, copied from a previous project, or replaced entirely by rules of thumb.",
      },
      {
        type: "p",
        text: "The result is predictable: oversized plant that short-cycles, spaces that feel cold but clammy, and systems that never operate near their design efficiency. Below are seven of the most common mistakes, together with practical ways to avoid them.",
      },
      { type: "h2", text: "1. Relying on rules of thumb" },
      {
        type: "p",
        text: "Figures such as \"350–400 sq ft per ton\" are useful for a quick feasibility check, but they are not a design method. They ignore orientation, glazing ratio, occupancy, lighting and equipment density, and ventilation requirements — the very factors that make one building different from another.",
      },
      {
        type: "p",
        text: "Use a recognised method such as the ASHRAE Radiant Time Series (RTS) or heat balance method, either by hand for small spaces or through validated software for larger projects. Keep the rule of thumb only as a sanity check on the final result.",
      },
      { type: "h2", text: "2. Using the wrong outdoor design conditions" },
      {
        type: "p",
        text: "Designers sometimes pick the hottest temperature they remember, or reuse conditions from a different city. Both lead to errors. Outdoor design conditions should come from published climatic design data for the nearest weather station, selected at an appropriate percentile for the building type.",
      },
      {
        type: "p",
        text: "For cities like Lahore, remember that the peak dry-bulb condition and the peak dew-point condition occur at different times of year. A system sized only for the dry summer peak may struggle during the humid monsoon.",
      },
      { type: "h2", text: "3. Underestimating the latent load" },
      {
        type: "p",
        text: "Latent load — the moisture that must be removed from the air — is easy to overlook, especially in offices and assembly spaces with high occupancy and large fresh-air requirements. If the coil cannot remove enough moisture, occupants feel uncomfortable even when the thermostat shows the right temperature.",
      },
      {
        type: "ul",
        items: [
          "Calculate sensible and latent loads separately and check the sensible heat ratio (SHR) of each zone.",
          "Select coils and equipment that can meet the required SHR at part-load as well as full-load.",
          "Consider dedicated outdoor air systems (DOAS) or energy recovery for spaces with high ventilation rates.",
        ],
      },
      { type: "h2", text: "4. Ignoring ventilation and infiltration" },
      {
        type: "p",
        text: "Outdoor air is frequently the single largest component of the cooling load in hot, humid climates. Ventilation rates should be calculated per a recognised standard such as ASHRAE 62.1, based on actual occupancy and floor area — not guessed. Infiltration through doors, lifts and poorly sealed façades should be estimated as well, particularly for lobbies and retail frontages.",
      },
      { type: "h2", text: "5. Treating all glazing the same" },
      {
        type: "p",
        text: "Solar gain through glass depends heavily on orientation, the glass's solar heat gain coefficient (SHGC) and external shading. A west-facing curtain wall can have a peak load several times higher than the same glass facing north. Always model each façade separately, use the manufacturer's actual glass data, and account for overhangs, fins and adjacent buildings.",
      },
      { type: "h2", text: "6. Stacking safety factors" },
      {
        type: "p",
        text: "A 10% margin on the load, another 10% on the equipment selection, and \"one size up\" by the contractor quickly add up to 30% or more of oversizing. Oversized equipment cycles on and off, removes less moisture, wears out faster and costs more to buy and run.",
      },
      {
        type: "callout",
        title: "Good practice",
        text: "Apply one clearly documented safety factor, at one stage of the design, and make sure everyone on the project knows where it has been applied.",
      },
      { type: "h2", text: "7. Forgetting diversity and part-load operation" },
      {
        type: "p",
        text: "Not every zone peaks at the same time. East-facing offices peak in the morning; west-facing ones in the afternoon. Summing the individual zone peaks to size a central plant overestimates the true block load. Use the building's coincident (block) load for central plant, and individual zone peaks for terminal units and air distribution.",
      },
      {
        type: "p",
        text: "Equally, most systems spend the vast majority of their operating hours at part-load. Selecting equipment with good part-load efficiency — such as variable-speed compressors and pumps — often matters more to annual energy use than the full-load rating.",
      },
      { type: "h2", text: "A quick checklist before you issue the calculation" },
      {
        type: "ol",
        items: [
          "Design conditions are taken from published climatic data for the site.",
          "Each façade and each zone is modelled separately.",
          "Sensible and latent loads are reported separately with SHR.",
          "Ventilation rates are calculated per standard and documented.",
          "Only one safety factor is applied, and it is clearly stated.",
          "Central plant is sized on block load, not the sum of peaks.",
          "The result has been sanity-checked against a rule of thumb.",
        ],
      },
      {
        type: "quote",
        text: "A load calculation is not paperwork for approval — it is the decision that sets the comfort and running cost of the building for the next 20 years.",
      },
      {
        type: "p",
        text: "MEP Society regularly runs hands-on trainings on load calculation and duct design. Check our Events page for the next session, or contact us if you would like to arrange in-house training for your team.",
      },
    ],
  },
  {
    slug: "water-efficient-plumbing-design-high-rise-buildings",
    seoTitle: "Water-Efficient Plumbing Design for High-Rises",
    metaDescription:
      "Practical guide to water-efficient plumbing in high-rise buildings: pressure zoning, PRVs, low-flow fixtures, greywater reuse, metering and booster pumps.",
    title: "Water-Efficient Plumbing Design for High-Rise Buildings",
    excerpt:
      "With groundwater levels falling across our major cities, plumbing engineers have a direct role in conserving water. A practical guide to pressure zoning, efficient fixtures, reuse and metering in tall buildings.",
    date: "2026-10-15",
    category: "Plumbing",
    author: "MEP Society Technical Committee",
    tags: ["Plumbing", "Water Efficiency", "High-Rise", "Sustainability"],
    content: [
      {
        type: "p",
        text: "Falling groundwater levels in Lahore and other large cities have been widely reported, and new high-rise developments place concentrated demand on already stressed supplies. Plumbing design decisions made at the drawing board can reduce a building's water consumption significantly for its entire life — often at little or no extra cost.",
      },
      {
        type: "p",
        text: "This article looks at five areas where plumbing engineers can make the biggest difference in tall buildings: pressure management, fixture selection, water reuse, metering and hot-water distribution.",
      },
      { type: "h2", text: "Pressure zoning: the hidden water saver" },
      {
        type: "p",
        text: "In a high-rise building, static pressure increases by roughly 1 bar for every 10 metres of height. Without zoning, fixtures on lower floors receive far more pressure than they need. Excess pressure wastes water at every tap and shower, causes noise and water hammer, and shortens the life of valves and fittings.",
      },
      {
        type: "ul",
        items: [
          "Divide the building into vertical pressure zones, typically every 10–15 floors depending on the system.",
          "Use pressure-reducing valves (PRVs) so that fixture pressure stays within the range recommended by the fixture manufacturer and the applicable code — many codes cap static pressure at fixtures at around 80 psi (5.5 bar).",
          "Install PRVs in pairs (duty/standby) with isolation valves and bypasses so they can be serviced without shutting down a zone.",
        ],
      },
      { type: "h2", text: "Choosing efficient fixtures" },
      {
        type: "p",
        text: "Fixtures are where water is actually used, so they offer the most direct savings. Internationally recognised efficiency labels give useful benchmarks, for example:",
      },
      {
        type: "ul",
        items: [
          "Lavatory faucets: 1.5 gpm (about 5.7 L/min) or lower, with aerators.",
          "Showerheads: 2.0 gpm (about 7.6 L/min) or lower.",
          "WCs: 1.28 gallons (about 4.8 L) per flush or lower, or dual-flush cisterns.",
          "Sensor-operated taps and urinals in public and commercial washrooms.",
        ],
      },
      {
        type: "p",
        text: "Always confirm that the selected fixtures perform well at the pressure available in each zone — a low-flow showerhead that performs poorly will simply be replaced by occupants.",
      },
      { type: "h2", text: "Greywater reuse and rainwater harvesting" },
      {
        type: "p",
        text: "Water from basins and showers (greywater) can be treated and reused for WC flushing, landscape irrigation and cooling-tower make-up. In a residential tower, flushing alone can account for a substantial share of total demand, so a well-designed greywater system can reduce fresh-water use considerably.",
      },
      {
        type: "p",
        text: "Rainwater harvesting complements greywater reuse. Even in a climate with a concentrated monsoon season, roof runoff can be stored for irrigation or used to recharge groundwater through properly designed recharge wells.",
      },
      {
        type: "callout",
        title: "Design tip",
        text: "Plan a separate non-potable riser from the start. Retrofitting dual piping into a completed tower is expensive and disruptive; including it at design stage costs comparatively little.",
      },
      { type: "h2", text: "Metering and leak detection" },
      {
        type: "p",
        text: "You cannot manage what you do not measure. Sub-metering each apartment, tenant or major use (cooling towers, irrigation, kitchens) makes consumption visible and encourages responsible use. Connecting meters to the building management system allows unusual night-time flows — a typical sign of leaks — to be flagged automatically.",
      },
      { type: "h2", text: "Hot-water distribution" },
      {
        type: "p",
        text: "Long hot-water pipe runs mean occupants run the tap for a long time before hot water arrives, wasting water and energy. Keep dead-legs short, insulate hot-water pipes, and use a recirculation loop with a timer or temperature control where runs are long. Consider heat-pump or solar water heating to reduce energy use at the same time.",
      },
      { type: "h2", text: "Booster pumps with variable-speed drives" },
      {
        type: "p",
        text: "Most high-rise buildings rely on booster pump sets. Variable-speed booster sets match pump output to actual demand, maintaining steady pressure while using far less energy than fixed-speed pumps cycling against a pressure switch. Combined with correct zoning, they also reduce pressure fluctuations at fixtures.",
      },
      {
        type: "quote",
        text: "Every litre saved by design is saved every day, for the life of the building.",
      },
      {
        type: "p",
        text: "Interested in learning more? MEP Society's plumbing seminars cover pressure zoning, pump selection and water-reuse systems with real project case studies. See upcoming sessions on our Events page.",
      },
    ],
  },
  {
    slug: "rooftop-solar-pv-integration-commercial-buildings",
    seoTitle: "Rooftop Solar PV for Commercial Buildings: Guide",
    metaDescription:
      "Electrical engineer's guide to rooftop solar PV in commercial buildings: load profiling, DC and AC design, protection, net metering and maintenance.",
    title: "Integrating Rooftop Solar PV in Commercial Buildings: An Electrical Engineer's Guide",
    excerpt:
      "Rooftop solar is now a standard request on commercial projects. This guide covers load profiling, DC and AC design, protection, approvals and maintenance — the essentials for a safe, productive installation.",
    date: "2026-09-08",
    category: "Electrical",
    author: "MEP Society Technical Committee",
    tags: ["Electrical", "Solar PV", "Renewable Energy", "Net Metering"],
    content: [
      {
        type: "p",
        text: "Rising electricity tariffs and falling module prices have made rooftop solar PV a common requirement on commercial buildings. But a PV system is not simply \"panels plus inverter\". To be safe, compliant and productive for 25 years, it must be designed as an integrated part of the building's electrical system.",
      },
      {
        type: "p",
        text: "This guide walks through the key stages an electrical engineer should consider, from the first load assessment to long-term operation and maintenance.",
      },
      { type: "h2", text: "Start with the load profile" },
      {
        type: "p",
        text: "Before sizing the array, understand how and when the building uses electricity. Commercial buildings typically have high daytime demand, which matches solar generation well. Collect at least 12 months of utility bills and, where possible, interval data from the main meter or BMS.",
      },
      {
        type: "ul",
        items: [
          "Identify the daytime base load — this is the portion solar can offset directly.",
          "Check for seasonal variation, especially the summer cooling peak.",
          "Note any generator or UPS systems that the PV must coordinate with.",
        ],
      },
      { type: "h2", text: "Roof assessment and structural checks" },
      {
        type: "p",
        text: "Available roof area is usually the real limit on system size. Account for setbacks, access walkways, rooftop plant (chillers, cooling towers, water tanks) and shading from parapets and neighbouring structures. A structural engineer should confirm that the roof can carry the additional dead load and wind uplift of the mounting system.",
      },
      { type: "h2", text: "DC-side design" },
      {
        type: "p",
        text: "String design must keep the array voltage within the inverter's MPPT and maximum input limits across the full temperature range — remember that module voltage rises in cold weather and falls in high heat.",
      },
      {
        type: "ul",
        items: [
          "Use DC-rated, UV-resistant solar cable sized for current-carrying capacity and voltage drop (a common target is 1–2% on the DC side).",
          "Provide string fuses where the number of parallel strings requires it.",
          "Install DC surge protection devices (SPDs) and DC isolators at the inverter.",
          "Keep positive and negative conductors close together to minimise induced loops.",
        ],
      },
      { type: "h2", text: "AC integration and protection" },
      {
        type: "p",
        text: "On the AC side, the inverter output connects to the building's LV distribution. The point of connection, breaker ratings and busbar capacity must be checked so that the combined current from the grid and the PV system does not overload any part of the switchboard.",
      },
      {
        type: "ul",
        items: [
          "Coordinate protection so that faults are cleared selectively.",
          "Verify the inverter's anti-islanding protection meets the utility's requirements.",
          "Provide a proper earthing and lightning protection scheme for the array and mounting structure.",
          "If a generator is present, prevent the PV system from back-feeding the generator using a suitable controller or interlock.",
        ],
      },
      {
        type: "callout",
        title: "Safety first",
        text: "PV modules produce voltage whenever light falls on them — they cannot simply be switched off. Clear labelling, accessible DC isolators and trained personnel are essential for safe maintenance and fire-fighting.",
      },
      { type: "h2", text: "Net metering and approvals" },
      {
        type: "p",
        text: "Grid-connected systems that export power require approval from the local distribution company (DISCO) under the applicable NEPRA regulations. Net-metering and net-billing rules have been under review, so always check the latest regulations and tariff terms before finalising the financial model and system size. Allow time in the project programme for application, inspection and meter installation.",
      },
      { type: "h2", text: "Monitoring, cleaning and maintenance" },
      {
        type: "p",
        text: "Dust and smog can noticeably reduce output in our cities, so a regular cleaning schedule should be part of the O&M plan, along with safe roof access and a water supply for cleaning. Inverter-based monitoring makes it easy to compare actual against expected generation and spot faulty strings early.",
      },
      {
        type: "ol",
        items: [
          "Monthly: review monitoring data and clean modules as needed.",
          "Every six months: visual inspection of modules, cables, connectors and mounting.",
          "Annually: thermographic survey, torque checks, insulation-resistance and earthing tests.",
        ],
      },
      {
        type: "quote",
        text: "A well-designed PV system is invisible on the electricity bill only in the best way — it quietly delivers, year after year.",
      },
      {
        type: "p",
        text: "MEP Society hosts regular webinars on solar PV design and grid integration. Visit our Events page for upcoming sessions, or become a member to access recordings and technical resources.",
      },
    ],
  },
];

/** Newest first. */
export const blogs = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function getPost(slug: string) {
  return blogs.find((b) => b.slug === slug);
}

export function readingTime(post: BlogPost) {
  const words = post.content
    .map((b) => ("text" in b ? b.text : b.items.join(" ")))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function headings(post: BlogPost) {
  return post.content.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2").map((h) => ({ id: slugify(h.text), text: h.text }));
}
