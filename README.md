# SEE CULTURE by Sarah Kim

Static site built with Astro. Foundations and studies live as Markdown files. There is no CMS and no database.

## Open locally

Install [Node.js](https://nodejs.org/) if `node` is not already available, then from this folder:

```bash
npm install
npm run dev
```

Open the local address Astro prints, usually [http://localhost:4321](http://localhost:4321).

To build a static copy:

```bash
npm run build
npm run preview
```

## Add a Foundation

1. Copy an existing file in `src/content/foundations/`, for example `08-audit-methods.md`.
2. Rename the copy. The filename becomes the URL slug: `09-example-title.md` is published at `/foundations/09-example-title`.
3. Update the frontmatter:
   - `title`
   - `number` (`"09"`)
   - `summary` — one line for the index
   - `thinkers` — list of names
   - `keyWorks` — list of `{ title, author, year, link }`
   - `relatedStudies` — list of study slugs, such as `01-dvd-to-streaming`
4. Replace `<!-- write-up -->` with the Markdown body.

## Add a Study

1. Copy `src/content/studies/01-dvd-to-streaming.md`.
2. Rename the copy. `02-example-object.md` is published at `/studies/02-example-object`.
3. Update the frontmatter:
   - `title`
   - `object` — name shown on the index
   - `number`
   - `question` — one line for the index
   - `date`
   - `lens` — foundation number or slug, such as `"04"` or `04-media-archaeology-and-materialism`
   - `image` — optional path, such as `/media/images/example.jpg`
   - `closingQuestion` — optional question shown in the pale panel
4. Write the audit under these headings, in this order:

```md
## Store

## Transmit

## Forget

## Act

## Evolve
```

Place images in `public/media/images/`, video in `public/media/video/`, and audio in `public/media/audio/`.

## Pages

- `/` — statement and two entry points
- `/foundations` — foundation index
- `/foundations/[slug]` — one foundation
- `/studies` — study index
- `/studies/[slug]` — one object audit
- `/about` — bio and contact
