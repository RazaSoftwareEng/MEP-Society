// Blog posts. To add a post, append an object to `blogs` — the listing page,
// detail page, sitemap and SEO tags pick it up automatically.
// Inside p / ul / ol / callout / cta text, write [link text](/path/) for an internal link.

export type Block =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string }
  /** Call-to-action box with an internal link */
  | { type: "cta"; text: string; href: string; label: string };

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
  /** ISO date of the last meaningful update (optional) */
  updated?: string;
  category: "HVAC" | "Plumbing" | "Electrical" | "Guide" | "Career" | "BIM" | "Fire";
  author: string;
  tags: string[];
  content: Block[];
};

const posts: BlogPost[] = [
  {
    slug: "fire-protection-systems-buildings-guide",
    title: "Fire Protection Systems in Buildings: Sprinklers, Fire Pumps, Alarms and Codes",
    seoTitle: "Fire Protection Systems in Buildings: A Guide",
    metaDescription:
      "Guide to fire protection systems in buildings: sprinklers, fire pumps, hydrants, fire alarms, smoke control and the NFPA codes used in Pakistan.",
    excerpt:
      "Sprinklers, fire pumps, hydrants, alarms and smoke control — how the fire protection side of MEP (the F in MEPF) works, which codes apply in Pakistan and the design mistakes to avoid.",
    date: "2026-12-05",
    category: "Fire",
    author: "MEP Society Technical Committee",
    tags: ["Fire Protection", "Sprinklers", "NFPA", "Life Safety", "MEP Engineering"],
    content: [
      {
        type: "p",
        text: "Fire protection is the part of building services that matters most on the worst day of a building's life. When it is designed and maintained well, a fire is detected early, controlled or put out by sprinklers, and occupants leave safely through smoke-free routes. When it is not, small fires become disasters — a lesson repeated in factories, plazas and high-rises around the world, including in Pakistan.",
      },
      {
        type: "p",
        text: "Fire protection is often counted as the fourth discipline of MEP, which is why many projects use the term MEPF. If you are new to the field, start with our overview of [what MEP engineering covers](/blog/what-is-mep-engineering/). This guide focuses on the main fire systems, how they work together and the codes engineers use to design them.",
      },
      { type: "h2", text: "Active vs passive fire protection" },
      {
        type: "p",
        text: "Fire safety in a building relies on two complementary approaches:",
      },
      {
        type: "ul",
        items: [
          "Active fire protection: systems that detect a fire or act on it — fire alarms, sprinklers, hydrants and hose reels, fire pumps, clean-agent suppression and smoke control fans.",
          "Passive fire protection: built-in features that contain fire and smoke — fire-rated walls, floors and doors, fire-stopping around pipes, ducts and cables, fire dampers and protected escape stairs.",
        ],
      },
      {
        type: "p",
        text: "MEP engineers design most of the active systems, but they also affect passive protection: every duct, pipe or cable tray that passes through a fire-rated wall or slab needs a fire damper or a tested fire-stopping detail.",
      },
      { type: "h2", text: "Sprinkler systems: types and hazard classes" },
      {
        type: "p",
        text: "Automatic sprinklers are the most effective single fire protection measure in most buildings. Each sprinkler head opens individually when its glass bulb or fusible link reaches its rated temperature, so only the heads near the fire discharge water. Common system types are:",
      },
      {
        type: "ul",
        items: [
          "Wet pipe: pipes are always full of water, so discharge is immediate. The simplest and most common type, used in offices, hotels, hospitals and residential towers.",
          "Dry pipe: pipes hold pressurised air and fill with water only when a head opens. Used where pipes could freeze, such as cold stores.",
          "Pre-action: water enters the pipes only after the fire detection system confirms a fire. Used where accidental discharge would be costly, such as data centres, archives and museums.",
          "Deluge: all heads are open, and the whole area is sprayed when the detection system activates. Used for high hazards such as transformers and fuel storage.",
        ],
      },
      {
        type: "p",
        text: "Under NFPA 13, design starts by classifying the occupancy hazard — Light Hazard (offices, hospitals, residences), Ordinary Hazard Groups 1 and 2 (car parks, retail, light manufacturing) and Extra Hazard Groups 1 and 2 (processes with flammable liquids). The hazard class sets the design density, the design area, the spacing of heads and the water duration, and the system is then sized by hydraulic calculation.",
      },
      {
        type: "callout",
        title: "Coordination matters",
        text: "A sprinkler head blocked by a duct, cable tray or light fitting cannot protect the space below it. Sprinkler routing and head locations must be checked against other services during [BIM coordination](/blog/mep-coordination-bim-clash-detection/).",
      },
      { type: "h2", text: "Fire pumps and water storage" },
      {
        type: "p",
        text: "Unless the city mains can reliably supply the full flow and pressure — rarely the case in Pakistan — a building needs its own fire pump set and a dedicated fire water reserve. A typical fire pump set, designed and installed to NFPA 20, includes:",
      },
      {
        type: "ul",
        items: [
          "A main electric fire pump, fed by a dedicated supply that is not disconnected with normal building power.",
          "A diesel-engine standby pump, so the system works even when the grid and generators fail.",
          "A small jockey pump that keeps the system pressurised and makes up minor leaks, so the main pumps start only for real demand.",
          "Listed fire pumps, controllers and valves, with a test header or flow meter so the pumps can be tested at full flow.",
        ],
      },
      {
        type: "p",
        text: "The fire water reserve must hold enough water for the sprinkler and hose demand for the required duration — typically between 30 and 90 minutes depending on the hazard and the standard applied. Keep it truly dedicated: if domestic water and fire water share a tank, the domestic suction must sit above the fire reserve level so that daily use can never draw it down. Domestic water systems, pressure zoning and booster sets are covered in our article on [water-efficient plumbing design for high-rise buildings](/blog/water-efficient-plumbing-design-high-rise-buildings/).",
      },
      { type: "h2", text: "Hydrants, standpipes and hose reels" },
      {
        type: "p",
        text: "Standpipe systems (NFPA 14) bring water to every floor so that firefighters — and in some cases trained occupants — can attack a fire with hoses. Landing valves for fire brigade use are normally located in or next to the protected stairs, while hose reels and cabinets give occupants a first-aid firefighting option. External fire hydrants and a fire brigade inlet (Siamese connection) allow the fire service to supply or boost the system from their own trucks.",
      },
      { type: "h2", text: "Fire alarm and detection" },
      {
        type: "p",
        text: "The fire alarm system (designed to NFPA 72 or an equivalent standard such as BS 5839) detects a fire early and warns occupants. Smoke detectors suit most rooms; heat detectors suit kitchens, car parks and dusty areas; beam and aspirating detectors suit atriums, warehouses and server rooms. Manual call points, sounders and visual alarms complete the system, and addressable panels show exactly which device has operated.",
      },
      {
        type: "p",
        text: "Much of the value of the fire alarm lies in its interfaces with other MEP systems. On alarm, the system typically:",
      },
      {
        type: "ul",
        items: [
          "Shuts down air-handling units that could spread smoke, and closes smoke dampers.",
          "Starts stair pressurisation and smoke extract fans.",
          "Brings lifts to the ground floor (lift homing) and releases door hold-open devices.",
          "Signals sprinkler flow switches, valve tamper switches and fire pump status to the panel.",
        ],
      },
      {
        type: "p",
        text: "These interfaces are designed jointly with the mechanical engineer — the same AHUs and fans that come out of the [HVAC load calculation](/blog/hvac-cooling-load-calculation-mistakes/) must be listed in a cause-and-effect matrix and tested before handover.",
      },
      { type: "h2", text: "Special suppression systems" },
      {
        type: "ul",
        items: [
          "Clean-agent systems (NFPA 2001), using agents such as HFC-227ea or FK-5-1-12, protect server rooms, control rooms and archives where water would cause damage. The room must be sealed well enough to hold the agent concentration.",
          "Wet-chemical systems protect commercial kitchen hoods and ducts, where cooking-oil fires cannot be fought safely with water.",
          "CO2 and water-mist systems are used for specific risks such as generator rooms and electrical equipment, with careful attention to occupant safety.",
          "Portable fire extinguishers (NFPA 10) of the right type and size are still required throughout the building.",
        ],
      },
      { type: "h2", text: "Smoke control and stair pressurisation" },
      {
        type: "p",
        text: "Smoke, not flame, causes most fire deaths. Smoke control systems keep escape routes usable: stair and lift-lobby pressurisation fans push clean air into protected routes so smoke cannot enter, while smoke extract systems remove smoke from atriums, malls and basements. In car parks, jet-fan ventilation systems clear smoke towards extract points to help firefighters reach the fire. These systems must be powered from fire-rated circuits and backed by standby power.",
      },
      {
        type: "callout",
        title: "Rooftop solar and firefighters",
        text: "PV modules stay live whenever light falls on them. If the building has a rooftop array, provide clear labelling, rapid DC isolation and safe access paths — see our guide to [integrating rooftop solar PV](/blog/rooftop-solar-pv-integration-commercial-buildings/).",
      },
      { type: "h2", text: "Codes and standards used in Pakistan" },
      {
        type: "p",
        text: "In Pakistan, fire protection design is guided by the Building Code of Pakistan (Fire Safety Provisions 2016) and the requirements of the local building authority and fire service, with NFPA standards widely used for detailed design. The documents engineers refer to most often include:",
      },
      {
        type: "ul",
        items: [
          "NFPA 101 — Life Safety Code: means of escape, occupancy classification and which systems each building needs.",
          "NFPA 13 — installation of sprinkler systems.",
          "NFPA 14 — standpipe and hose systems.",
          "NFPA 20 — stationary fire pumps.",
          "NFPA 72 — fire alarm and signalling.",
          "NFPA 10 — portable fire extinguishers.",
          "NFPA 25 — inspection, testing and maintenance of water-based systems.",
        ],
      },
      {
        type: "p",
        text: "Many insurers and international clients also require FM Global data sheets or UL/FM-listed equipment, so confirm the applicable standards with the client and authority at the start of the project.",
      },
      { type: "h2", text: "Common design mistakes" },
      {
        type: "ol",
        items: [
          "Fire water reserve shared with domestic water, so daily use empties it.",
          "Sprinkler heads obstructed by ducts, beams or cable trays after installation.",
          "Hydraulic calculations not updated after layout changes on site.",
          "Non-listed pumps, valves or sprinkler heads substituted to save cost.",
          "Fire pump power supply that can be switched off with normal building power.",
          "Fire alarm interfaces (AHU shutdown, dampers, lifts) shown on drawings but never tested.",
          "Penetrations through fire-rated walls and slabs left without fire-stopping.",
        ],
      },
      { type: "h2", text: "Inspection, testing and maintenance" },
      {
        type: "p",
        text: "A fire system that has not been tested cannot be trusted. NFPA 25 sets out weekly, monthly, quarterly and annual inspection, testing and maintenance tasks for water-based systems — for example, regular no-flow (churn) runs of fire pumps (weekly for diesel-driven pumps), checks that control valves are open and locked, and annual full-flow pump tests. Fire alarm systems need periodic testing of every detector and interface under NFPA 72. Keep a written log: it protects lives, and it is often the first document an insurer or authority asks for.",
      },
      {
        type: "quote",
        text: "Fire protection systems spend years doing nothing — so that, for a few critical minutes, they work perfectly.",
      },
      {
        type: "p",
        text: "Fire protection is also a strong specialisation for young engineers: NFPA-based skills are in demand on projects in Pakistan and the Gulf. Our [MEP engineering career guide](/blog/mep-engineering-career-guide-pakistan/) explains how to build towards it.",
      },
      {
        type: "cta",
        text: "MEP Society organises seminars and site visits on fire protection, sprinkler design and life safety with practising engineers in Lahore.",
        href: "/events/",
        label: "View upcoming events",
      },
    ],
  },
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
        text: "The cooling load calculation is the foundation of every [HVAC design](/blog/what-is-mep-engineering/#what-does-each-mep-discipline-cover). Equipment selection, duct and pipe sizing, electrical supply and even the building's long-term energy bill all depend on it. Yet in day-to-day practice, load calculations are often rushed, copied from a previous project, or replaced entirely by rules of thumb.",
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
        text: "A 10% margin on the load, another 10% on the equipment selection, and \"one size up\" by the contractor quickly add up to 30% or more of oversizing. Oversized equipment cycles on and off, removes less moisture, wears out faster and costs more to buy and run. Bigger plant also means bigger ducts and pipes that are harder to fit into the ceiling during [MEP coordination](/blog/mep-coordination-bim-clash-detection/).",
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
        text: "Equally, most systems spend the vast majority of their operating hours at part-load. Selecting equipment with good part-load efficiency — such as variable-speed compressors and pumps — often matters more to annual energy use than the full-load rating. Because cooling demand peaks in daytime, [rooftop solar PV](/blog/rooftop-solar-pv-integration-commercial-buildings/) can offset a useful share of that running cost.",
      },
      { type: "h2", text: "A quick checklist before you issue the calculation" },
      {
        type: "ol",
        items: [
          "Design conditions are taken from published climatic data for the site.",
          "Each façade and each zone is modelled separately.",
          "Sensible and latent loads are reported separately with SHR.",
          "Ventilation rates are calculated per standard and documented, and AHUs that must shut down on fire alarm are identified (see our [fire protection guide](/blog/fire-protection-systems-buildings-guide/#fire-alarm-and-detection)).",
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
        type: "cta",
        text: "MEP Society runs hands-on trainings on cooling load calculation and duct design for engineers in Lahore. See the next session or arrange in-house training for your team.",
        href: "/events/",
        label: "View upcoming trainings",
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
        text: "Falling groundwater levels in Lahore and other large cities have been widely reported, and new high-rise developments place concentrated demand on already stressed supplies. [Plumbing design](/blog/what-is-mep-engineering/#what-does-each-mep-discipline-cover) decisions made at the drawing board can reduce a building's water consumption significantly for its entire life — often at little or no extra cost.",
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
        text: "Plan a separate non-potable riser from the start, and reserve its shaft space during [BIM coordination](/blog/mep-coordination-bim-clash-detection/). Retrofitting dual piping into a completed tower is expensive and disruptive; including it at design stage costs comparatively little.",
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
        text: "Most high-rise buildings rely on booster pump sets. Variable-speed booster sets match pump output to actual demand, maintaining steady pressure while using far less energy than fixed-speed pumps cycling against a pressure switch. Combined with correct zoning, they also reduce pressure fluctuations at fixtures. Fire-fighting water is a separate system with its own listed fire pumps and protected reserve — see our [guide to fire protection systems](/blog/fire-protection-systems-buildings-guide/#fire-pumps-and-water-storage).",
      },
      {
        type: "quote",
        text: "Every litre saved by design is saved every day, for the life of the building.",
      },
      {
        type: "cta",
        text: "MEP Society's plumbing seminars cover pressure zoning, pump selection and water-reuse systems with real project case studies.",
        href: "/events/",
        label: "See upcoming seminars",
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
        text: "Rising electricity tariffs and falling module prices have made rooftop solar PV a common requirement on commercial buildings. But a PV system is not simply \"panels plus inverter\". To be safe, compliant and productive for 25 years, it must be designed as an integrated part of the building's [electrical system](/blog/what-is-mep-engineering/#what-does-each-mep-discipline-cover).",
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
          "Check for seasonal variation, especially the summer [cooling peak](/blog/hvac-cooling-load-calculation-mistakes/).",
          "Note any generator or UPS systems that the PV must coordinate with.",
        ],
      },
      { type: "h2", text: "Roof assessment and structural checks" },
      {
        type: "p",
        text: "Available roof area is usually the real limit on system size. Account for setbacks, access walkways, rooftop plant (chillers, cooling towers, water tanks) and shading from parapets and neighbouring structures. A structural engineer should confirm that the roof can carry the additional dead load and wind uplift of the mounting system. On larger projects, add the array, walkways and cable routes to the building's [BIM model](/blog/mep-coordination-bim-clash-detection/) so they are coordinated with rooftop plant.",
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
        text: "PV modules produce voltage whenever light falls on them — they cannot simply be switched off. Clear labelling, accessible DC isolators and trained personnel are essential for safe maintenance and [fire-fighting](/blog/fire-protection-systems-buildings-guide/).",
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
        type: "cta",
        text: "MEP Society hosts regular webinars on solar PV design and grid integration. Members get access to recordings and technical resources.",
        href: "/membership/",
        label: "Become a member",
      },
    ],
  },
  {
    slug: "what-is-mep-engineering",
    title: "What Is MEP Engineering? A Complete Guide to Mechanical, Electrical & Plumbing Systems",
    seoTitle: "What Is MEP Engineering? A Complete Guide",
    metaDescription:
      "What does MEP stand for? A clear guide to Mechanical, Electrical & Plumbing engineering — systems, design process, codes used in Pakistan and careers.",
    excerpt:
      "MEP stands for Mechanical, Electrical and Plumbing — the systems that make a building comfortable, safe and usable. This guide explains what each discipline covers, how MEP design works and why it matters.",
    date: "2026-12-03",
    category: "Guide",
    author: "MEP Society Technical Committee",
    tags: ["MEP Engineering", "Building Services", "HVAC", "Electrical", "Plumbing"],
    content: [
      {
        type: "p",
        text: "MEP stands for Mechanical, Electrical and Plumbing. Together these disciplines — often called building services — cover everything that makes a building work for the people inside it: cooling and fresh air, power and lighting, clean water and drainage, and the systems that keep occupants safe in an emergency.",
      },
      {
        type: "p",
        text: "A building's structure keeps it standing, but its MEP systems make it habitable. They also account for a large share of construction cost and most of the energy a building uses over its life, which is why good MEP design has such a big impact on comfort, safety and running costs.",
      },
      { type: "h2", text: "What does each MEP discipline cover?" },
      {
        type: "p",
        text: "Mechanical engineering in buildings is mainly about heating, ventilation and air conditioning (HVAC) — keeping spaces at the right temperature and humidity, and supplying enough fresh air, all based on a careful [cooling load calculation](/blog/hvac-cooling-load-calculation-mistakes/). It typically includes:",
      },
      {
        type: "ul",
        items: [
          "Air-conditioning systems: chillers, VRF, packaged units and split systems.",
          "Air distribution: air-handling units, ductwork, diffusers and exhaust systems.",
          "Ventilation for car parks, kitchens and toilets, and smoke control systems.",
          "Controls and building management systems (BMS).",
        ],
      },
      {
        type: "p",
        text: "Electrical engineering delivers safe, reliable power to every part of the building:",
      },
      {
        type: "ul",
        items: [
          "Power distribution: transformers, LV switchgear, distribution boards and cabling.",
          "Lighting design, emergency lighting and lighting controls.",
          "Standby power: generators, UPS and automatic transfer switches.",
          "Earthing, lightning protection and, increasingly, [rooftop solar PV](/blog/rooftop-solar-pv-integration-commercial-buildings/).",
          "Low-current (ELV) systems: fire alarm, data networks, CCTV and access control.",
        ],
      },
      {
        type: "p",
        text: "Plumbing engineering manages water in and out of the building:",
      },
      {
        type: "ul",
        items: [
          "Cold and hot water supply, storage tanks and booster pumps.",
          "Drainage, soil and waste pipes, vents and sewage connections.",
          "Rainwater drainage and harvesting.",
          "Water treatment, filtration and [water-reuse systems](/blog/water-efficient-plumbing-design-high-rise-buildings/).",
        ],
      },
      {
        type: "callout",
        title: "MEP or MEPF?",
        text: "[Fire protection](/blog/fire-protection-systems-buildings-guide/) — sprinklers, hydrants, fire pumps and hose reels — is sometimes treated as part of mechanical or plumbing, and sometimes as a fourth discipline. That is why you will also see the term MEPF (Mechanical, Electrical, Plumbing and Fire).",
      },
      { type: "h2", text: "Why MEP design matters" },
      {
        type: "ul",
        items: [
          "Comfort and health: correct temperature, humidity and fresh air directly affect occupants' wellbeing and productivity.",
          "Safety: electrical protection, fire detection and fire-fighting systems protect lives and property.",
          "Energy and running cost: HVAC and lighting are usually the largest energy users in a building.",
          "Space and coordination: MEP services must fit in ceilings, shafts and plant rooms alongside the structure.",
          "Maintenance: well-designed systems are easier and cheaper to operate for decades.",
        ],
      },
      { type: "h2", text: "How the MEP design process works" },
      {
        type: "ol",
        items: [
          "Concept design: understand the brief, estimate loads and choose the main system types.",
          "Schematic design: size major plant, plan plant rooms, shafts and main routes.",
          "Detailed design: calculations, equipment schedules, specifications and drawings for every system.",
          "Coordination: combine MEP, architectural and structural models to [remove clashes before construction](/blog/mep-coordination-bim-clash-detection/).",
          "Construction and supervision: review shop drawings and material submittals, inspect installation.",
          "Testing and commissioning: verify that every system performs as designed before handover.",
        ],
      },
      { type: "h2", text: "Codes and standards commonly used in Pakistan" },
      {
        type: "p",
        text: "MEP engineers in Pakistan typically work with a combination of local requirements and international standards, depending on the project and client. Commonly referenced documents include:",
      },
      {
        type: "ul",
        items: [
          "Building Code of Pakistan, including its energy provisions, and local authority by-laws.",
          "ASHRAE standards and handbooks for HVAC design, ventilation and energy efficiency.",
          "NFPA codes for fire protection and life safety.",
          "IEC and BS EN standards for electrical installations.",
          "International plumbing codes and manufacturer guidance for water and drainage systems.",
        ],
      },
      { type: "h2", text: "Careers in MEP engineering" },
      {
        type: "p",
        text: "MEP is one of the most in-demand fields in construction. Engineers work as design consultants, site and execution engineers, BIM coordinators, commissioning engineers, facility managers and application engineers for equipment manufacturers. Mechanical and electrical engineering graduates usually enter the field, and many build long careers in Pakistan and abroad. Our [MEP career guide for Pakistan](/blog/mep-engineering-career-guide-pakistan/) covers the roles, skills and a five-year roadmap in detail.",
      },
      {
        type: "quote",
        text: "Architecture gives a building its form; MEP engineering gives it life.",
      },
      {
        type: "cta",
        text: "New to MEP? MEP Society connects students and young engineers with experienced professionals through seminars, trainings and mentoring.",
        href: "/membership/",
        label: "Join MEP Society",
      },
    ],
  },
  {
    slug: "mep-engineering-career-guide-pakistan",
    title: "How to Build a Successful Career in MEP Engineering in Pakistan",
    seoTitle: "MEP Engineering Career Guide for Pakistan",
    metaDescription:
      "Career guide for MEP engineers in Pakistan: job roles, PEC registration, software skills, certifications and a practical roadmap for your first five years.",
    excerpt:
      "From fresh graduate to senior MEP engineer — the roles available, the skills and software employers look for, and a practical roadmap for growing your career in Pakistan and beyond.",
    date: "2026-11-10",
    category: "Career",
    author: "MEP Society Technical Committee",
    tags: ["Career", "MEP Engineering", "Students", "Professional Development"],
    content: [
      {
        type: "p",
        text: "Every building needs cooling, power, water and fire safety — so skilled [MEP engineers](/blog/what-is-mep-engineering/) are needed on almost every construction project. For mechanical and electrical engineering graduates, MEP offers a clear, practical career path with opportunities in design, construction, operations and sales, both in Pakistan and internationally.",
      },
      {
        type: "p",
        text: "This guide is written for students and young engineers who want to understand how the field works and how to grow in it.",
      },
      { type: "h2", text: "Who can work in MEP?" },
      {
        type: "ul",
        items: [
          "Mechanical engineers — HVAC, plumbing and [fire-fighting systems](/blog/fire-protection-systems-buildings-guide/).",
          "Electrical engineers — power distribution, lighting, low-current and renewable systems.",
          "Civil and architectural engineers — often in plumbing, drainage or coordination roles.",
          "Diploma holders (DAE) — as technologists, draughtspersons, supervisors and technicians.",
        ],
      },
      {
        type: "callout",
        title: "Register with PEC",
        text: "Engineering graduates should register with the Pakistan Engineering Council (PEC) as early as possible. PEC registration is required to practise engineering in Pakistan, and progressing to Professional Engineer (PE) status opens doors to senior and sign-off roles.",
      },
      { type: "h2", text: "Main career paths" },
      {
        type: "ul",
        items: [
          "Design engineer (consultancy): calculations, system selection, drawings and specifications.",
          "Site / execution engineer (contractor): installation, supervision, quality and progress.",
          "BIM modeller and coordinator: 3D models, [clash detection](/blog/mep-coordination-bim-clash-detection/) and coordinated drawings.",
          "Estimation and procurement: quantity take-off, costing, tendering and vendor management.",
          "Testing and commissioning engineer: verifying that systems perform as designed.",
          "Facility management / O&M: operating and maintaining building systems efficiently.",
          "Application and sales engineer: selecting and supporting equipment for manufacturers and suppliers.",
        ],
      },
      { type: "h2", text: "Software skills employers look for" },
      {
        type: "ul",
        items: [
          "AutoCAD for 2D drawings, and Revit MEP for BIM modelling.",
          "Navisworks or similar tools for clash detection and coordination.",
          "HVAC load calculation software such as Carrier HAP or Trane TRACE.",
          "Lighting design tools such as DIALux, and electrical analysis tools such as ETAP.",
          "Strong Excel skills for calculations, schedules and estimates.",
        ],
      },
      {
        type: "p",
        text: "Software is a tool, not a substitute for fundamentals. Employers value engineers who understand why a duct, cable or pipe is sized the way it is — and can check a software result by hand. Knowing the [common cooling load calculation mistakes](/blog/hvac-cooling-load-calculation-mistakes/) is worth more than knowing which button to press.",
      },
      { type: "h2", text: "Certifications that add value" },
      {
        type: "ul",
        items: [
          "ASHRAE certifications in areas such as building energy modelling, commissioning and high-performance building design.",
          "LEED Green Associate or LEED AP for green-building projects.",
          "Fire-protection and life-safety training based on NFPA codes.",
          "Health and safety certifications for site roles.",
        ],
      },
      { type: "h2", text: "A practical five-year roadmap" },
      {
        type: "ol",
        items: [
          "Year 1: Learn the basics on real projects — read drawings, visit sites, master AutoCAD and one calculation tool.",
          "Year 2: Take ownership of a system (for example, a building's drainage or lighting) from design to installation.",
          "Year 3: Learn BIM coordination and how the other disciplines work; get your PEC registration in order.",
          "Year 4: Lead a small project or a discipline package; start mentoring juniors.",
          "Year 5: Specialise (HVAC, power, fire, BIM, commissioning) and pursue a professional certification.",
        ],
      },
      { type: "h2", text: "Tips for fresh graduates" },
      {
        type: "ul",
        items: [
          "Build a portfolio of small design exercises — a load calculation, a riser diagram, a lighting layout.",
          "Spend time on site: seeing installations is the fastest way to understand design decisions.",
          "Learn codes and standards early; they are the language of the industry.",
          "Network with practising engineers at [seminars and trainings](/events/) and professional societies.",
        ],
      },
      {
        type: "quote",
        text: "Strong fundamentals, site experience and a professional network — that combination builds an MEP career.",
      },
      {
        type: "cta",
        text: "Student or young engineer? MEP Society's student membership gives you trainings, mentoring and a network of practising MEP professionals.",
        href: "/membership/",
        label: "Explore membership",
      },
    ],
  },
  {
    slug: "mep-coordination-bim-clash-detection",
    title: "MEP Coordination with BIM: How to Reduce Clashes and Rework on Site",
    seoTitle: "MEP Coordination with BIM: Reduce Clashes",
    metaDescription:
      "How BIM-based MEP coordination works: federated models, clash detection, routing priorities and coordination meetings that cut rework and delays on site.",
    excerpt:
      "Ducts through beams, pipes through cable trays — clashes cost time and money on site. Learn how BIM-based MEP coordination finds and fixes them before construction starts.",
    date: "2026-10-28",
    category: "BIM",
    author: "MEP Society Technical Committee",
    tags: ["BIM", "MEP Coordination", "Revit", "Clash Detection", "Construction"],
    content: [
      {
        type: "p",
        text: "In a modern building, ceilings and shafts are crowded with ducts, pipes, cable trays, sprinkler lines and structural elements. When these services are designed separately and only combined on site, clashes are inevitable — and every clash means rework, delays and extra cost.",
      },
      {
        type: "p",
        text: "MEP coordination is the process of fitting all [MEP services](/blog/what-is-mep-engineering/) together, with the architecture and structure, before construction. Building Information Modelling (BIM) has made this process far more reliable.",
      },
      { type: "h2", text: "Why clashes happen" },
      {
        type: "ul",
        items: [
          "Each discipline designs in isolation, using 2D drawings that hide vertical conflicts.",
          "Ceiling voids are too shallow for the services that must pass through them.",
          "Late design changes are not communicated to all disciplines.",
          "Maintenance access and insulation thickness are not considered during routing.",
        ],
      },
      { type: "h2", text: "How BIM-based coordination works" },
      {
        type: "ol",
        items: [
          "Each discipline builds its own 3D model (for example in Revit) to an agreed level of development.",
          "The models are combined into a single federated model.",
          "Clash detection software (such as Navisworks) automatically finds conflicts between elements.",
          "Clashes are grouped, assigned to the responsible discipline and resolved in regular coordination meetings.",
          "Coordinated models produce combined services drawings, sections and builder's work (openings and sleeves) drawings.",
        ],
      },
      { type: "h2", text: "Types of clashes" },
      {
        type: "ul",
        items: [
          "Hard clashes: two elements physically occupy the same space — a duct through a beam.",
          "Soft (clearance) clashes: elements do not touch, but there is no space for insulation, access or maintenance.",
          "Workflow clashes: sequencing problems, such as services installed in an order that blocks later work.",
        ],
      },
      { type: "h2", text: "Routing priorities that prevent most clashes" },
      {
        type: "p",
        text: "Agreeing a routing priority at the start of the project avoids endless debates later. A typical order is:",
      },
      {
        type: "ol",
        items: [
          "Gravity drainage — it depends on slope and cannot easily move up or down.",
          "Large ducts — they take the most space and have limited flexibility; their size comes straight from the [cooling load calculation](/blog/hvac-cooling-load-calculation-mistakes/).",
          "Cable trays and busbars — they need bending radius and separation from water services.",
          "[Sprinkler](/blog/fire-protection-systems-buildings-guide/#sprinkler-systems-types-and-hazard-classes) mains and branches — heads must keep clear spray patterns below ducts and lights.",
          "Pressurised water pipes, such as [domestic water and booster lines](/blog/water-efficient-plumbing-design-high-rise-buildings/) — they are the easiest to reroute.",
        ],
      },
      {
        type: "callout",
        title: "Coordination tip",
        text: "Define standard ceiling-void zones early — for example, ducts at the top, then cable trays, then pipes — and reserve clear space for access panels and future maintenance.",
      },
      { type: "h2", text: "Making coordination meetings effective" },
      {
        type: "ul",
        items: [
          "Hold short, regular meetings with all disciplines and the main contractor.",
          "Review clashes by area and level, not as one long list.",
          "Record every decision, owner and deadline in a shared clash log.",
          "Freeze coordinated zones before fabrication and installation start.",
        ],
      },
      { type: "h2", text: "The benefits" },
      {
        type: "p",
        text: "Well-run BIM coordination reduces site rework and material waste, improves installation quality, speeds up approvals and gives the client accurate as-built information for facility management. On complex projects, the time spent coordinating digitally is usually recovered many times over on site.",
      },
      {
        type: "quote",
        text: "Every clash solved on screen is a problem that never reaches the site.",
      },
      {
        type: "cta",
        text: "Want to learn Revit MEP and clash detection workflows? Follow MEP Society's events for BIM trainings and workshops.",
        href: "/events/",
        label: "View upcoming events",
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
    .map((b) => ("text" in b ? b.text : b.items.join(" ")).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"))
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
