// =====================================================================
//  Cosmic Horizons 2027 — conference facts
//  Edit this file to update dates, people, links and contact details.
//  Everything on the site that is a "fact" comes from here.
// =====================================================================

export const conference = {
  edition: '3rd Annual',
  name: 'Cosmic Horizons Conference',
  shortName: 'Cosmic Horizons 2027',
  tagline: 'AI-Powered Insights into the Universe',
  dates: 'May 3–5, 2027',
  datesLong: 'Monday, May 3 – Wednesday, May 5, 2027',
  venue: 'University of Utah',
  building: 'Price Computing and Engineering Building',
  buildingFull: 'John and Marcia Price Computing and Engineering Building',
  address: '75 S Central Campus Dr, Salt Lake City, UT 84112',
  city: 'Salt Lake City, Utah',
  host: 'NSF-Simons AI Institute for Cosmic Origins (CosmicAI)',
  hostShort: 'CosmicAI',
  hostUrl: 'https://cosmicai.org',
  contactEmail: 'simon.g@utah.edu',
  // Set this to the submission URL (Indico / EasyChair / form) when it exists.
  // While it is empty, the site shows "link coming soon" instead of a button.
  abstractSubmissionUrl: '',
  // Set this when registration is live.
  registrationUrl: '',
  heroCredit: 'W. M. Keck Observatory / Adam Makarenko',
  // Location pinned on the Venue page map. Change to the building name/address once chosen.
  mapQuery: 'John and Marcia Price Computing and Engineering Building, 75 S Central Campus Dr, Salt Lake City, UT 84112',
};

// Dates shown to participants. `iso` is used for sorting and for
// marking past milestones; `label` is what people read.
export const keyDates: { iso: string; label: string; title: string; note?: string; highlight?: boolean }[] = [
  { iso: '2026-12-01', label: 'December 1, 2026', title: 'Speaker & abstract submission opens' },
  { iso: '2027-01-15', label: 'January 15, 2027', title: 'Abstract review begins' },
  { iso: '2027-01-20', label: 'January 20, 2027', title: 'Registration opens' },
  { iso: '2027-02-01', label: 'February 1, 2027', title: 'Abstract submission closes' },
  { iso: '2027-03-01', label: 'March 1, 2027', title: 'Accepted abstracts announced' },
  { iso: '2027-05-03', label: 'May 3–5, 2027', title: 'Cosmic Horizons Conference', note: 'University of Utah, Salt Lake City', highlight: true },
];

export type Person = { name: string; affiliation: string; role?: string };

// Leave a list empty to show "More details coming soon".
export const scientificCommittee: Person[] = [
  { name: 'Jeff Phillips', affiliation: 'University of Utah' },
  { name: 'El Kindi Rezig', affiliation: 'University of Utah' },
  { name: 'Ziad Al-Halah', affiliation: 'University of Utah' },
  { name: 'Kyle Dawson', affiliation: 'University of Utah' },
  { name: 'Marina Arnaudova', affiliation: 'NSF NOIRLab' },
  { name: 'Ilse Cleeves', affiliation: 'University of Virginia' },
  { name: 'Alex Garcia', affiliation: 'Harvard-Smithsonian Center for Astrophysics' },
];

export const localCommittee: Person[] = [
  { name: 'Jeff Phillips', affiliation: 'University of Utah' },
  { name: 'El Kindi Rezig', affiliation: 'University of Utah' },
  { name: 'Ziad Al-Halah', affiliation: 'University of Utah' },
  { name: 'Kyle Dawson', affiliation: 'University of Utah' },
];

export type Speaker = { name: string; affiliation: string; url: string; photo: string; bio: string };

// Confirmed invited speakers. Photos live in public/images/speakers/ (400×400 squares).
export const invitedSpeakers: Speaker[] = [
  {
    name: 'Francisco Villaescusa-Navarro',
    affiliation: 'Center for Computational Astrophysics, Flatiron Institute',
    url: 'https://franciscovillaescusa.github.io/',
    photo: 'images/speakers/villaescusa.jpg',
    bio: 'Cosmologist working at the intersection of numerical simulations and artificial intelligence. He is the main architect of the Quijote simulations, co-leads the CAMELS project, is part of the founding team of DREAMS, and is developing AI agents designed to act as research partners across scientific disciplines.',
  },
  {
    name: 'Kate Storey-Fisher',
    affiliation: 'Kavli Institute for Particle Astrophysics and Cosmology (KIPAC), Stanford University',
    url: 'https://kstoreyf.github.io/',
    photo: 'images/speakers/storey-fisher.jpg',
    bio: 'Kavli Fellow studying the large-scale structure of the universe. She develops data-science and statistical methods to constrain cosmological parameters and understand the galaxy–halo connection; her work includes the Quaia quasar catalog, built from Gaia and WISE data.',
  },
  {
    name: 'Mikhail Yurochkin',
    affiliation: 'Institute of Foundation Models, MBZUAI',
    url: 'https://moonfolk.github.io',
    photo: 'images/speakers/yurochkin.jpg',
    bio: 'Staff AI Scientist and LLM Data Team lead at the MBZUAI Institute of Foundation Models (Silicon Valley Lab). He works on large language models (pre- and post-training, data quality, reasoning, evaluation, routing and efficient inference) and previously led the Statistical LLM group at the MIT-IBM Watson AI Lab.',
  },
];

// `h` = display height in px, tuned so logos look balanced next to each other.
export type Logo = { name: string; logo: string; url: string; h: number };

// Logo strip at the bottom of every page, shown as rows in this order.
export const partnerGroups: { label: string; logos: Logo[] }[] = [
  {
    label: 'Organized by CosmicAI · Funded by the NSF and the Simons Foundation',
    logos: [
      { name: 'NSF-Simons AI Institute for Cosmic Origins (CosmicAI)', logo: 'images/logos/cosmicai.png', url: 'https://cosmicai.org', h: 72 },
      { name: 'U.S. National Science Foundation', logo: 'images/logos/nsf.png', url: 'https://www.nsf.gov', h: 72 },
      { name: 'Simons Foundation', logo: 'images/logos/simons.png', url: 'https://www.simonsfoundation.org', h: 52 },
    ],
  },
  {
    label: 'CosmicAI partner institutions',
    logos: [
      { name: 'The University of Texas at Austin', logo: 'images/logos/ut-austin.png', url: 'https://www.utexas.edu', h: 40 },
      { name: 'University of Virginia', logo: 'images/logos/uva.png', url: 'https://www.virginia.edu', h: 58 },
      { name: 'University of Utah', logo: 'images/logos/utah.png', url: 'https://www.utah.edu', h: 40 },
      { name: 'NSF National Radio Astronomy Observatory', logo: 'images/logos/nrao.png', url: 'https://public.nrao.edu', h: 42 },
      { name: 'NSF NOIRLab', logo: 'images/logos/noirlab.png', url: 'https://noirlab.edu/public/', h: 52 },
      { name: 'University of California, Los Angeles', logo: 'images/logos/ucla.png', url: 'https://www.ucla.edu', h: 30 },
      { name: 'New York University', logo: 'images/logos/nyu.png', url: 'https://www.nyu.edu', h: 58 },
    ],
  },
  {
    label: 'With support from',
    logos: [
      { name: 'UVA AI Research Initiative', logo: 'images/logos/uva-ai.png', url: 'https://www.virginia.edu', h: 30 },
      { name: 'Next Generation Very Large Array (ngVLA)', logo: 'images/logos/ngvla.png', url: 'https://ngvla.nrao.edu', h: 54 },
      { name: 'North American ALMA Science Center (NAASC)', logo: 'images/logos/naasc.png', url: 'https://science.nrao.edu/facilities/alma', h: 42 },
    ],
  },
];

// Newest first.
export const pastEditions = [
  {
    year: '2026',
    title: '2nd Annual Cosmic Horizons Conference',
    place: 'Hosted by NSF NRAO · Charlottesville, Virginia · July 14–16, 2026',
    url: 'https://science.nrao.edu/science/meetings/2026/cosmic-horizons-conference-2026/',
  },
  {
    year: '2025',
    title: '1st Annual Cosmic Horizons Conference',
    place: 'Hosted by UT Austin · Avaya Auditorium, Austin, Texas · May 6–8, 2025',
    url: 'https://sites.utexas.edu/cosmic-horizons/',
  },
];

export const nav = [
  { href: '', label: 'Home' },
  { href: 'call-for-abstracts/', label: 'Call for Abstracts' },
  { href: 'dates/', label: 'Dates' },
  { href: 'speakers/', label: 'Speakers' },
  { href: 'program/', label: 'Program' },
  { href: 'registration/', label: 'Registration' },
  { href: 'venue/', label: 'Venue & Travel' },
  { href: 'organizers/', label: 'Organizers' },
];

/** Prefix a site-relative path with the deployment base (e.g. /2027/). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}
