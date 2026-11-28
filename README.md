# Cosmic Horizons 2027 — conference website

Live site: **https://cosmicai-horizons.github.io/2027/**

3rd Annual Cosmic Horizons Conference · May 3–5, 2027 · University of Utah, Salt Lake City.
Organized by the NSF-Simons AI Institute for Cosmic Origins (CosmicAI).

The site is built with [Astro](https://astro.build) (a static site generator) and is deployed to
GitHub Pages automatically: **every push to `main` publishes the site within about a minute** (see the *Actions* tab).

## Updating content

| What you want to change | Where |
|---|---|
| Dates, contact email, submission / registration links, committees, speakers, logos | `src/config.ts` (one file, plain data) |
| Text on a specific page | `src/pages/<page>/index.astro` (home page: `src/pages/index.astro`) |
| Colors, fonts, spacing | `src/styles/global.css` |
| Images and logos | `public/images/` (originals in `assets/original/`) |

Common edits:
- **Open abstract submission:** set `abstractSubmissionUrl` in `src/config.ts`. The "coming soon" box on the Call for
  Abstracts page turns into a *Submit an abstract* button.
- **Open registration:** set `registrationUrl` in `src/config.ts`.
- **Add committee members / invited speakers:** add `{ name: '…', affiliation: '…' }` entries to the lists in
  `src/config.ts`. Empty lists show "More details coming soon".

Small edits can be made directly on github.com (open the file → pencil icon → *Commit changes*).

## Running locally

```sh
npm install
npm run dev      # http://localhost:4321/2027/
npm run build    # production build into dist/
```

## Planning notes

`docs/website-outline.md`: the content plan, what is confirmed and what is still to be decided.

Banner image credit: W. M. Keck Observatory / Adam Makarenko.
