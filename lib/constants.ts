/**
 * Junk Dept. — Single source of truth for client-specific values.
 * Replace placeholders before launch.
 */

export const SITE = {
  name: "Junk Dept.",
  tagline: "Removal Services",
  phone: "(331) 213-9977",
  email: "info@getjunkdept.com",
  address: "", // TODO client to fill
  city: "Fox Valley", // regional label — the crew covers multiple IL towns
  state: "IL",
  url: "https://junkdept.com", // TODO client to fill — production URL
  serviceArea: "Serving Fox Valley & Southwest Chicago Suburbs",
  hours: [
    { day: "Monday–Saturday", time: "7:00 AM – 7:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  social: {
    facebook: "https://facebook.com/junkdept", // TODO client to fill
    instagram: "https://instagram.com/junkdept", // TODO client to fill
    google: "https://g.page/junkdept", // TODO client to fill
  },
};

// Single long-scroll site: the header/footer nav jumps to sections on the
// homepage. The matching /services, /about, etc. routes still exist (kept for
// the sitemap / SEO), they're just not linked from the main nav.
// No "Book" entry — booking always goes through the Free Quote buttons,
// which open the site-wide booking modal. Links are ordered to match the
// order the sections appear on the page.
export const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/#tiers" },
  { label: "Service Area", href: "/#service-area" },
  { label: "Contact", href: "/#contact" },
];

// The same routes as standalone pages — referenced by the sitemap only.
export const SITEMAP_ROUTES = [
  "/",
  "/services",
  "/about",
  "/service-area",
  "/book",
  "/contact",
];

export const SERVICES = [
  {
    icon: "Sofa",
    name: "Furniture Removal",
    desc: "Couches, beds, dressers — gone same day.",
    details:
      "From single-piece pickups to whole-room clearouts, we handle every kind of household furniture. Old or new, heavy or awkward — if you don't want it, we'll haul it.",
    includes: [
      "Couches & sectionals",
      "Mattresses & box springs",
      "Dressers, desks & tables",
      "Office chairs & seating",
    ],
  },
  {
    icon: "Zap",
    name: "Appliance Hauling",
    desc: "Fridges, washers, dryers, and more.",
    details:
      "Major appliances are bulky and tricky to dispose of properly. We disconnect (where safe), haul, and recycle metals and components responsibly.",
    includes: [
      "Refrigerators & freezers",
      "Washers & dryers",
      "Stoves & dishwashers",
      "Microwaves & small appliances",
    ],
  },
  {
    icon: "Trash2",
    name: "Junk Cleanouts",
    desc: "Garages, basements, storage units.",
    details:
      "Reclaim your space. We clear out garages, basements, attics, sheds, and storage units — sorting for donation and recycling along the way.",
    includes: [
      "Whole-garage cleanouts",
      "Basement & attic clearings",
      "Storage unit emptying",
      "Shed & outbuilding contents",
    ],
  },
  {
    icon: "Hammer",
    name: "Construction Debris",
    desc: "Drywall, lumber, tile — we handle it.",
    details:
      "Post-remodel or DIY mess? You do the tear-out, we haul the debris to the right facility. No dump runs, no trailer rental, no weekend lost.",
    includes: [
      "Drywall & plaster",
      "Lumber & framing",
      "Tile, flooring & carpet",
      "Roofing & siding scrap",
    ],
  },
  {
    icon: "Leaf",
    name: "Yard Waste",
    desc: "Brush, branches, and landscaping debris.",
    details:
      "Branches piling up after a storm or a big landscaping job? We clear yard waste and take it to local green-waste facilities.",
    includes: [
      "Brush & branches",
      "Leaves & grass clippings",
      "Storm & wind debris",
      "Fence & deck debris",
    ],
  },
  {
    icon: "Building2",
    name: "Commercial Cleanouts",
    desc: "Office and retail space cleared fast.",
    details:
      "Moving offices, closing a storefront, or clearing tenant leftovers? We work around your schedule — early mornings, evenings, weekends.",
    includes: [
      "Office furniture & cubicles",
      "Retail fixtures & shelving",
      "Restaurant equipment",
      "Tenant turnover cleanouts",
    ],
  },
];

/**
 * Jobber Work Request embed — supplied by Patrick, 2026-07-22.
 *
 * This is the real booking backend: the embedded form drops a work request
 * straight into his Jobber account, which already handles scheduling, the
 * digital waiver, and invoicing. No API keys or OAuth involved — the snippet
 * is public by design.
 *
 * The script reads `clienthub_id` + `form_url` off its own tag and injects the
 * form into the div whose id matches `clienthub_id`. See JobberBooking.tsx.
 */
export const JOBBER = {
  clienthubId: "783f24bf-2f1c-4f09-8e8e-81c9db494651-4810907",
  formUrl:
    "https://clienthub.getjobber.com/client_hubs/783f24bf-2f1c-4f09-8e8e-81c9db494651/public/work_request/embedded_work_request_form?form_id=4810907",
  css: "https://d3ey4dbjkt2f6s.cloudfront.net/assets/external/work_request_embed.css",
  js: "https://d3ey4dbjkt2f6s.cloudfront.net/assets/static_link/work_request_embed_snippet.js",
};

/**
 * Every "Get a Quote" CTA points here — the on-page section holding the Jobber
 * embed, rather than routing away to a separate page.
 */
export const BOOKING_URL = "/#book";

export const TIERS = [
  {
    name: "Curbside",
    badge: "Tier 1",
    tagline: "You bring it out. We haul it off.",
    desc: "Leave your items at the curb or in the yard — we pull up, load, and go. The fastest, most affordable way to clear out.",
    features: [
      "Curbside or yard pickup",
      "Same-day availability",
      "You stage it, we haul it",
      "Licensed & fully insured",
    ],
    cta: "Get a Free Quote",
    featured: false,
  },
  {
    name: "Full-Service",
    badge: "Most Popular",
    tagline: "We come in and do the heavy lifting.",
    desc: "Don't lift a finger. Our crew comes inside, safely removes the items, and hauls everything away — digital waiver and supplies included.",
    features: [
      "In-home / on-site removal",
      "We do all the lifting",
      "Signed digital liability waiver",
      "Donation & recycling included",
    ],
    cta: "Get a Free Quote",
    featured: true,
  },
  {
    name: "Premium",
    badge: "White-Glove",
    tagline: "Maximum protection for high-value spaces.",
    desc: "Total care for luxury homes and sensitive jobs. Floor and door-jamb protection, shoe covers, a broom-clean finish, and extra crew — tailored to your property and custom quoted.",
    features: [
      "Full property protection",
      "Broom-clean / vacuum finish",
      "Extra crew when needed",
      "Guaranteed proper disposal",
    ],
    cta: "Request a Custom Quote",
    featured: false,
  },
];

// Safety is the backbone of the service — surfaced across the site.
export const SAFETY_POINTS = [
  {
    icon: "ShieldCheck",
    title: "Licensed & Insured",
    desc: "Fully licensed and carrying general liability coverage on every job — no risk to you.",
  },
  {
    icon: "HardHat",
    title: "Trained, Careful Crew",
    desc: "We protect your floors, walls, and doorways — booties, covers, and corner guards on premium jobs.",
  },
  {
    icon: "FileCheck",
    title: "Signed Before We Touch a Thing",
    desc: "A digital liability waiver is signed up front, so everyone's protected from the start.",
  },
];

export const ADDITIONAL_SERVICES = [
  "Hot Tub Removal",
  "Piano & Heavy Item Removal",
  "Estate Cleanouts",
  "Hoarder Home Assistance",
  "Donation Drop-Off (Eco-Friendly)",
  "Garage Door Removal",
  "Storage Unit Cleanouts",
  "Foreclosure Cleanouts",
];

// Cities served (Fox Valley / southwest Chicago suburbs, IL).
export const SERVICE_AREA_CITIES = [
  "Oswego",
  "Naperville",
  "Plainfield",
  "Aurora",
  "Plano",
  "Joliet",
  "Sugar Grove",
  "Yorkville",
];

// Data for the live Leaflet map on the Service Area page. `cities` are the
// glowing markers; `boundary` is the green service-area polygon (ordered
// clockwise, non-self-intersecting). Keyless — uses free CARTO dark tiles.
export const SERVICE_AREA = {
  center: { lat: 41.672, lng: -88.3 },
  zoom: 10,
  cities: [
    { name: "Oswego", lat: 41.6828, lng: -88.3512 },
    { name: "Naperville", lat: 41.748, lng: -88.1548 },
    { name: "Plainfield", lat: 41.627, lng: -88.204 },
    { name: "Aurora", lat: 41.7606, lng: -88.3201 },
    { name: "Plano", lat: 41.6628, lng: -88.5372 },
    { name: "Joliet", lat: 41.525, lng: -88.0817 },
    { name: "Sugar Grove", lat: 41.7614, lng: -88.442 },
    { name: "Yorkville", lat: 41.6412, lng: -88.4473 },
  ],
  boundary: [
    { lat: 41.7614, lng: -88.442 }, // Sugar Grove (NW)
    { lat: 41.748, lng: -88.1548 }, // Naperville (NE)
    { lat: 41.525, lng: -88.0817 }, // Joliet (SE)
    { lat: 41.6628, lng: -88.5372 }, // Plano (SW)
  ],
};

// Four-up value strip directly under the hero. Each one is a claim plus a
// route to the proof.
export const TRUST_BADGES = [
  {
    icon: "Star",
    title: "Service Worth Reviewing",
    sub: "We treat every job like it ends up on Google — because it does.",
    cta: "Our Reviews",
    href: SITE.social.google,
    external: true,
  },
  {
    icon: "ShieldCheck",
    title: "Licensed & Insured",
    sub: "Fully covered on every job, with a waiver signed before we start.",
    cta: "About Us",
    href: "/#about",
    external: false,
  },
  {
    icon: "Sparkles",
    title: "Know the Price First",
    sub: "Send photos, get a ballpark estimate before anyone shows up.",
    cta: "How It Works",
    href: "/#process",
    external: false,
  },
  {
    icon: "MapPin",
    title: `${SITE.city.replace(/^the /, "The ")} & Beyond`,
    sub: "Serving Fox Valley and the southwest Chicago suburbs.",
    cta: "Service Area",
    href: "/#service-area",
    external: false,
  },
];

// The real Junk Dept process, end to end (from owner discovery).
export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Send Us Photos",
    desc: "Snap a few pictures of the pile and tell us what you need gone. Takes under a minute.",
  },
  {
    n: "02",
    title: "Get Your Estimate",
    desc: "You get a ballpark price back fast, based on what you sent us. No pressure, no obligation.",
  },
  {
    n: "03",
    title: "Pick Your Time Slot",
    desc: "Choose a date and an arrival window that fits your schedule.",
  },
  {
    n: "04",
    title: "Sign the Waiver",
    desc: "A quick digital liability waiver gets signed before we touch a thing, so everyone's covered.",
  },
  {
    n: "05",
    title: "We Text on the Way",
    desc: "You get a message about 15 minutes out. No sitting around wondering where we are.",
  },
  {
    n: "06",
    title: "We Haul, You Pay",
    desc: "We confirm the final price on-site, load it up, and clean the space. Payment is due when the job is done.",
  },
];

// Payment terms, spelled out so nobody is surprised in the driveway.
export const PAYMENT_TERMS = [
  "Card or digital payment only. We don't take checks.",
  "Most jobs are paid in full once the work is finished.",
  "Larger jobs take a small deposit up front to cover crew, fuel, and disposal.",
  "Your invoice comes through Jobber, so you always have a record of it.",
];

// Sets expectations up front and saves everyone a wasted trip.
export const CANNOT_TAKE = [
  {
    label: "Hazardous materials",
    detail: "Paint, chemicals, solvents, and matches. Your county runs household hazardous waste drop-offs for these.",
  },
  {
    label: "Demolition work",
    detail: "We haul, we don't tear down. No shed teardowns or structure removal while our coverage is hauling-only.",
  },
  {
    label: "Tires (special handling)",
    detail: "We can take them, but they go to a tire facility that charges us, so they carry a higher price.",
  },
  {
    label: "Mattresses & box springs",
    detail: "We take these too. The transfer station charges extra for them, so they're priced a little higher.",
  },
];

// Eco / donation story, including the tax write-off documentation offer.
export const ECO_POINTS = [
  {
    icon: "HeartHandshake",
    title: "Donated, Not Dumped",
    desc: "Usable furniture and household goods go to local charities and families who need them.",
  },
  {
    icon: "Recycle",
    title: "Metal Gets Recycled",
    desc: "Appliances and scrap metal get pulled out and recycled instead of buried in a landfill.",
  },
  {
    icon: "FileText",
    title: "Paperwork for Your Write-Off",
    desc: "Ask for donation documentation and we'll send an itemized list with photos and estimated values for your taxes.",
  },
];

// Three differentiators for the "Why Junk Dept." section.
export const WHY_US = [
  {
    icon: "MessageSquare",
    title: "You Know the Price First",
    desc: "Send photos, get an estimate, and we confirm the price on-site before we lift a thing. No hourly games.",
  },
  {
    icon: "Clock",
    title: "On Time, Every Time",
    desc: "We show up in the window we promise and keep you posted the whole way.",
  },
  {
    icon: "Recycle",
    title: "Eco-First Disposal",
    desc: "We donate and recycle whatever we can before anything ever sees a landfill.",
  },
];

// Homepage FAQ accordion.
export const FAQS = [
  {
    q: `What areas does ${SITE.name} serve?`,
    a: `We serve ${SITE.city} and the surrounding area. Not sure if you're in range? Send us a photo and we'll let you know right away.`,
  },
  {
    q: "How does pricing work?",
    a: "Send us photos and a short description and we'll give you a ballpark estimate. We confirm the final price on-site before any work starts, so you always get to say yes before we begin. Estimates are only as good as the info we get, so the more you show us, the closer we land.",
  },
  {
    q: "What are the three service levels?",
    a: "Curbside is the cheapest: you leave it at the curb and we load it. Full-Service means our crew comes inside and does the lifting. Premium is white-glove care for high-value spaces, with floor and door protection, a broom-clean finish, and a custom quote.",
  },
  {
    q: "Do you offer same-day service?",
    a: "Yes, same-day removal is available depending on the schedule. The sooner you reach out, the better your odds of a same-day slot.",
  },
  {
    q: "How and when do I pay?",
    a: "Card or digital payment only, no checks. Most jobs are paid in full once the work is done. Larger jobs take a small deposit up front to cover crew, fuel, and disposal fees. Your invoice comes through Jobber so you have a record of it.",
  },
  {
    q: "Do I have to sign anything?",
    a: "Yes. A quick digital liability waiver gets signed before we touch anything. It takes about a minute and it protects both of us.",
  },
  {
    q: "What do you do with the junk?",
    a: "We donate usable items to local charities and recycle metal and appliances. The landfill is always our last resort. If you donate something, ask us for the paperwork and we'll send an itemized list with photos and estimated values you can use at tax time.",
  },
  {
    q: "Is there anything you won't take?",
    a: "We don't take hazardous materials like paint, chemicals, solvents, or matches, and we don't do demolition. We can take tires and mattresses, but disposal facilities charge extra for those, so they carry a higher price. If you're unsure about an item, just ask.",
  },
  {
    q: "Do you do demolition?",
    a: "Not right now. Our current coverage is for hauling only, so we can't tear down sheds or structures. We can absolutely handle awkward hauls, like a couch that won't fit back through the door.",
  },
];

/**
 * Real customer reviews only — paste them in from the Google Business Profile.
 * Leave this empty and the testimonials section renders labelled placeholder
 * cards instead. Never fill it with invented quotes.
 */
export const TESTIMONIALS: { quote: string; name: string; initials: string }[] =
  [];

// Keep these defensible — the business is young. Swap in real volume/rating
// numbers ("500+ Loads Hauled", "5★ on Google") once they actually exist.
export const STATS = [
  { value: "Free", label: "No-Obligation Quotes" },
  { value: "Same-Day", label: "Available" },
  { value: "100%", label: "Licensed & Insured" },
  { value: "Family", label: "Owned & Operated" },
];

export const VALUES = [
  {
    icon: "Clock",
    title: "On Time, Every Time",
    desc: "We respect your schedule and show up in the window we promise.",
  },
  {
    icon: "Sparkles",
    title: "Clean & Professional",
    desc: "We leave the space better than we found it — swept and tidy.",
  },
  {
    icon: "Recycle",
    title: "Eco-First Disposal",
    desc: "We donate and recycle before we ever consider the landfill.",
  },
];

export const TEAM = [
  /* TODO: add Crew Lead + Hauler photos to /public/images/team/ and set `photo` */
  {
    name: "Patrick Sullivan",
    role: "Founder & Lead Hauler",
    photo: "/images/team/patrick-sullivan.jpg",
  },
  { name: "Jahames Strickland", role: "Crew Lead", photo: null },
  { name: "Marek Olympia", role: "Hauler", photo: null },
];

/**
 * FORMSPREE SETUP:
 * 1. Go to https://formspree.io and create a free account
 * 2. Create a new form and copy your Form ID
 * 3. Replace FORMSPREE_FORM_ID below with your ID
 * 4. Formspree free tier: 50 submissions/month — upgrade if needed
 */
export const FORMSPREE_FORM_ID = "YOUR_FORM_ID_HERE";

// Arrival windows offered by the on-site scheduler. The customer picks a date
// (Mon–Sat) + one of these windows; the office confirms the exact time in Jobber.
export const TIME_SLOTS = [
  "8:00 AM – 10:00 AM",
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
];

export const SERVICE_TYPE_OPTIONS = [
  "Furniture Removal",
  "Appliance Hauling",
  "Garage/Basement Cleanout",
  "Construction Debris",
  "Yard Waste",
  "Commercial Cleanout",
  "Other",
];

export const REFERRAL_SOURCE_OPTIONS = [
  "Google",
  "Facebook",
  "Instagram",
  "Referral",
  "Drove by",
  "Other",
];
