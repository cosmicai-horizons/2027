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
export const scientificCommittee: Person[] = [];

export const localCommittee: Person[] = [
  { name: 'Jeff Phillips', affiliation: 'University of Utah' },
  { name: 'Simon Gonzalez', affiliation: 'University of Utah' },
];

export const invitedSpeakers: Person[] = [];

export const partners: { name: string; logo: string; url: string }[] = [
  { name: 'NSF-Simons AI Institute for Cosmic Origins', logo: 'images/logos/cosmicai.png', url: 'https://cosmicai.org' },
  { name: 'Simons Foundation', logo: 'images/logos/simons.png', url: 'https://www.simonsfoundation.org' },
  { name: 'NSF National Radio Astronomy Observatory', logo: 'images/logos/nsf-nrao.jpg', url: 'https://public.nrao.edu' },
];

export const pastEditions = [
  {
    year: '2026',
    title: '2nd Annual Cosmic Horizons Conference',
    place: 'Hosted by NSF NRAO · Charlottesville, Virginia · July 14–16, 2026',
    url: 'https://science.nrao.edu/science/meetings/2026/cosmic-horizons-conference-2026/',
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
