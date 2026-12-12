# Francis Vinoth — Portfolio

Personal portfolio of **Francis Vinoth**, software developer and MCA student at SRM Institute of
Science and Technology, with a creative side in video editing and event coordination.

A single-page site with a dark neon theme and 3D objects that move as you scroll. It is
pre-rendered to static HTML, so it can be hosted for free on Vercel and indexed by Google.

---

## Contents

- [Sections of the site](#sections-of-the-site)
- [Tech stack](#tech-stack)
- [Run it locally](#run-it-locally)
- [Editing the content](#editing-the-content)
- [Files: resume, certificates, images](#files-resume-certificates-images)
- [Contact form (email)](#contact-form-email)
- [Name intro animation](#name-intro-animation)
- [3D scroll animation](#3d-scroll-animation)
- [SEO and Google](#seo-and-google)
- [Deploying to Vercel](#deploying-to-vercel)
- [Project structure](#project-structure)
- [Troubleshooting](#troubleshooting)

---

## Sections of the site

| #   | Section                         | What it shows                                                                                                   |
| --- | ------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| —   | **Hero**                        | Animated name intro, typing role, tagline, "View Projects" and "Download Resume", GitHub / Instagram / LinkedIn |
| 01  | **About**                       | Profile photo, short bio, focus tags, counters (Projects, Tech Skills, Certificates Won)                        |
| 02  | **Skills**                      | Two groups: Technical Skills and Creative Skills                                                                |
| 03  | **Projects**                    | Compact project cards (left-aligned grid, room for more) with a GitHub link                                     |
| 04  | **Experience**                  | Internships, the LiveWires club creative division, leadership roles and the Best Outgoing Student Award         |
| 05  | **Academics**                   | Timeline: HSC → BCA → MCA                                                                                       |
| 06  | **Resume**                      | Download the PDF or preview it on the page                                                                      |
| 07  | **Certificates & Achievements** | Auto-scrolling carousel of 17 certificates with filters and a full-size viewer                                  |
| 08  | **Contact ("Let's Talk")**      | Contact details and a message form that sends an email                                                          |

---

## Tech stack

| Area         | Used                                                                     |
| ------------ | ------------------------------------------------------------------------ |
| Framework    | React 19 + TanStack Start (TanStack Router), pre-rendered to static HTML |
| Build tool   | Vite 7 (configured through `@lovable.dev/vite-tanstack-config`)          |
| Styling      | Tailwind CSS 4, `tw-animate-css`, custom glass / neon utilities          |
| Icons        | lucide-react                                                             |
| 3D           | three.js + @react-three/fiber                                            |
| Contact form | FormSubmit (formsubmit.co), no backend needed                            |
| Hosting      | Vercel (static)                                                          |

---

## Run it locally

Requirements: **Node.js 20+** and npm.

```bash
cd francis-vinoth-studio
npm install        # first time only
npm run dev        # http://localhost:8080
```

Other commands:

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `npm run dev`    | Development server with hot reload               |
| `npm run build`  | Production build → static site in `dist/client/` |
| `npm run lint`   | ESLint + Prettier checks                         |
| `npm run format` | Auto-format all files with Prettier              |

> Run the commands **inside the `francis-vinoth-studio` folder** — that is where `package.json`
> is. Running them in a parent folder fails.

---

## Editing the content

**Almost everything on the site comes from one file: [`src/data/site.ts`](src/data/site.ts).**
Edit it, save, and the page updates. You do not need to touch the components.

| What to change                            | Where in `site.ts`                        |
| ----------------------------------------- | ----------------------------------------- |
| Site address (for Google and previews)    | `siteUrl`                                 |
| Name, typing roles, tagline, description  | `profile`                                 |
| Email, phone, GitHub, Instagram, LinkedIn | `contact`                                 |
| Resume file                               | `resume`                                  |
| Skills                                    | `skills.technical`, `skills.creative`     |
| Projects                                  | `projects`                                |
| Experience / clubs / awards               | `experience`                              |
| Education timeline                        | `education`                               |
| Certificates                              | `certificates` (uses the `cert()` helper) |

The About counters are calculated automatically (number of projects, technical skills and
certificates), so they stay correct when you add items.

### Add a project

Add an object to `projects`:

```ts
{
  title: "Trip Management System",
  tagline: "Plan and track trips",                 // optional
  desc: "Two or three lines about what it does and your role.",
  stack: ["Java", "MySQL"],
  github: "https://github.com/francisvinoth-res/trip-management-system",
  image: "/projects/trip-management.png",          // optional, file in public/projects/
  imageFit: "cover",                                // "contain" for logos, "cover" for screenshots
},
```

Cards are laid out three per row on desktop, two on tablets and one on phones.

### Add an experience item

Add an object to `experience`. `kind` picks the icon: `"work"` (briefcase), `"creative"`
(clapperboard), `"leadership"` (people) or `"award"` (trophy). Use `period: "Current"` to get the
green "Current" badge.

### Add a certificate

1. Prepare two images (see [image sizes](#image-sizes)) named with a short slug, e.g.
   `java-course-2026.jpg`:
   - `public/certificates/java-course-2026.jpg` (full size)
   - `public/certificates/thumbs/java-course-2026.jpg` (card preview)
2. Add an entry to `certificates`:

   ```ts
   cert("java-course-2026", {
     title: "Java Programming",
     org: "Organisation name",
     year: "2026",
     category: "professional",   // "professional" | "prize" | "participation"
     url: "https://…/verify/…",  // optional: verification link or a PDF in public/certificates/
     urlLabel: "Verify",         // optional button text
   }),
   ```

The filter buttons and counts update on their own.

---

## Files: resume, certificates, images

Everything inside `public/` is published as-is from the site root, e.g.
`public/Francis_Vinoth_Resume.pdf` → `https://<your-site>/Francis_Vinoth_Resume.pdf`.
On Vercel these files are served from its global CDN together with the site, so no separate
file storage is needed (the free plan includes 100 GB of bandwidth per month).

| File                           | Location                                    |
| ------------------------------ | ------------------------------------------- |
| Resume PDF                     | `public/Francis_Vinoth_Resume.pdf`          |
| Certificate images (full size) | `public/certificates/<slug>.jpg`            |
| Certificate previews (cards)   | `public/certificates/thumbs/<slug>.jpg`     |
| Certificate PDFs               | `public/certificates/<slug>.pdf`            |
| Project images                 | `public/projects/`                          |
| Link preview image (1200×630)  | `public/og-image.jpg`                       |
| Browser tab icon               | `public/favicon.svg`                        |
| Profile photo                  | `src/assets/profile.webp` (bundled by Vite) |

To replace the resume, overwrite `public/Francis_Vinoth_Resume.pdf` with the new file (same name).

The original full-resolution certificate photos are kept **outside** the project in
`d:\projects\portfolio\originals` so they are not uploaded.

### Image sizes

Large phone photos make the site slow. Before adding images, resize them:

| Image                 | Size                         | Target file size |
| --------------------- | ---------------------------- | ---------------- |
| Certificate full size | max 1600 px on the long side | < 500 KB         |
| Certificate preview   | 680 × 460 px (cropped)       | < 80 KB          |
| Project image         | about 800 px wide            | < 200 KB         |

Use lowercase file names with dashes and no spaces (`poster-making-2026.jpg`, not
`New Doc 01-19-2026.jpg`). Any image tool works (e.g. squoosh.app); the project also has
`sharp` installed, which was used for the existing images.

---

## Contact form (email)

The "Let's Talk" form posts to **FormSubmit** (`https://formsubmit.co/ajax/<email>`), which
forwards each message to **francisvinoth1115@gmail.com**. The visitor's email is set as
reply-to, so you can answer directly from Gmail. A hidden honeypot field filters simple spam bots.

**One-time activation:** the first message sent from the live site triggers an activation email
from FormSubmit to the inbox above. Click the link in it once; after that every message is
delivered. Check the spam folder if it does not show up.

To change the receiving address, edit `contact.email` in `src/data/site.ts`.

---

## Name intro animation

When the page loads, the name **FRANCIS VINOTH** is "rendered" like a clip on a video-editing
timeline, mixing the two sides of the profile (code + video):

1. Letters flip up out of a blur as flickering green **code glyphs** (`{ } < > # $ 0 1 ...`).
2. A neon **playhead** with a running **timecode** (`00:00:00:00`, 24 fps) sweeps across a
   timeline track under the name (desktop only).
3. Each letter the playhead passes **snaps into the real letter** with a pop and a glow
   ("VINOTH" in the neon gradient).
4. The whole name flashes a soft glow, then the role line, tagline, buttons and social icons
   rise in one after another and the role starts typing. The 3D objects fade in last.

The whole intro takes about 2.5 seconds. It lives in `AnimatedName` in
[`src/components/Hero.tsx`](src/components/Hero.tsx) (timings: `P0` = playhead start, `PD` =
sweep length) and the `fv-*` classes in [`src/styles.css`](src/styles.css).

- The heading is real text (`<h1>` "FRANCIS VINOTH"), so Google and screen readers read the name
  normally. The glyphs and timecode are decoration only.
- Visitors with **"reduce motion"** enabled see the name straight away with no animation.

---

## 3D scroll animation

The 3D layer lives in [`src/components/three/Scene3D.tsx`](src/components/three/Scene3D.tsx)
and is mounted by [`src/components/Background3D.tsx`](src/components/Background3D.tsx).

Each object is pinned to a page section and drifts through the screen with a parallax lag
while it rotates:

| Section      | Object                 | Theme                | Scroll effect                          |
| ------------ | ---------------------- | -------------------- | -------------------------------------- |
| Hero (left)  | Film reel + film strip | Video editing        | Reel spins, frames run along the strip |
| Hero (right) | `</>` code brackets    | Software development | Rotate and tilt                        |
| Skills       | Code editor window     | Software development | Code lines type themselves out         |
| Projects     | Clapperboard           | Video editing        | Clapper opens and snaps shut           |
| Experience   | Database stack         | Software development | Disks spread apart and spin            |
| Certificates | Film strip wave        | Video editing        | Frames run in the other direction      |

Plus small neon particles floating at different depths.

How it behaves:

- three.js is **loaded only in the browser, after the page appears** (separate ~250 KB gzipped
  file), so it does not slow the first load or affect Google.
- On phones the objects are smaller, fainter and kept at the screen edges.
- Visitors with **"reduce motion"** enabled in their system, and devices without WebGL, get the
  normal site without the 3D layer. Errors in the 3D layer never break the page.

To move an object, change the `section`, `at` (0 = top of section, 1 = bottom), `side`,
`inset` or `scale` props of its `<Anchor>` in `Scene3D.tsx`. Colours are the `NEON` / `ELECTRIC`
/ `VIOLET` constants at the top of that file (matching the theme in `src/styles.css`).

---

## SEO and Google

Already built in:

- Page title, description and author meta tags
- Canonical URL
- Open Graph / Twitter tags with a custom preview image (`public/og-image.jpg`) for WhatsApp,
  LinkedIn, X, etc.
- JSON-LD **Person** structured data (name, job title, education, skills, and links to GitHub,
  Instagram and LinkedIn)
- `robots.txt` and `sitemap.xml`, generated at build time from `siteUrl`
  (see `seoFiles()` in [`vite.config.ts`](vite.config.ts))
- Pre-rendered HTML, so all text is readable without JavaScript
- Optimised images, lazy loading, favicon

**Important:** `siteUrl` in `src/data/site.ts` must match the real address of the site
(currently `https://francisvinoth-studio.vercel.app`). If Vercel gives a different address or you add
a custom domain, update it and redeploy.

### Getting into Google search

1. Open [Google Search Console](https://search.google.com/search-console) → **Add property** →
   **URL prefix** → enter the site address.
2. Verify with the **HTML file** method: download the file Google gives you, put it in `public/`,
   commit, push, wait for the deploy, then click **Verify**.
3. **Sitemaps** → submit `sitemap.xml`.
4. **URL Inspection** → enter the home page URL → **Request indexing**.
5. Link the site from your GitHub profile, LinkedIn "Contact info" and Instagram bio. Links from
   your own profiles help Google connect the name "Francis Vinoth" to this site.

It usually takes a few days to a couple of weeks to appear for a search of your name.

---

## Deploying to Vercel

The build is a static site; [`vercel.json`](vercel.json) already tells Vercel what to do
(`npm run build`, output folder `dist/client`, long-term caching for images).

**First deploy**

1. Commit and push the project to GitHub
   (`https://github.com/francisvinoth-res/francis-vinoth-studio`).
2. Sign in to [vercel.com](https://vercel.com) with GitHub → **Add New… → Project** → import the
   repository.
3. If `package.json` is not at the top of the repository, set **Root Directory** to
   `francis-vinoth-studio`.
4. Leave the other settings as they are and click **Deploy**.
5. Check the address Vercel shows. If it differs from `siteUrl`, update `siteUrl`, push again.

**Updating the site afterwards:** commit and push to the main branch — Vercel rebuilds and
publishes automatically in about a minute.

**Custom domain (optional):** Vercel → Project → Settings → Domains. After adding it, set
`siteUrl` to the new domain.

---

## Project structure

```
francis-vinoth-studio/
├── public/                      # Published as-is (resume, certificates, images, favicon)
│   ├── Francis_Vinoth_Resume.pdf
│   ├── certificates/            # Full-size certificate images + PDFs
│   │   └── thumbs/              # Card previews
│   ├── projects/                # Project images
│   ├── og-image.jpg             # Link preview image
│   └── favicon.svg
├── src/
│   ├── data/site.ts             # ← ALL site content lives here
│   ├── assets/profile.webp      # Profile photo
│   ├── components/
│   │   ├── Hero.tsx  About.tsx  Skills.tsx  Projects.tsx  Experience.tsx
│   │   ├── Academics.tsx  Resume.tsx  Certificates.tsx  Contact.tsx
│   │   ├── Navbar.tsx  Footer.tsx  Cursor.tsx
│   │   ├── Background3D.tsx     # Loads the 3D layer in the browser only
│   │   ├── three/Scene3D.tsx    # The 3D objects and scroll animation
│   │   └── ui/                  # Generic UI components (shadcn)
│   ├── routes/
│   │   ├── __root.tsx           # HTML shell, fonts, favicon
│   │   └── index.tsx            # The page: section order + SEO tags + structured data
│   ├── styles.css               # Theme colours and custom utilities
│   └── router.tsx, start.ts, server.ts, lib/   # Framework setup
├── vite.config.ts               # Static pre-render build + robots.txt / sitemap.xml
├── vercel.json                  # Vercel build settings
└── package.json
```

To reorder or remove a section, edit the list in `Index()` inside `src/routes/index.tsx`
(and the links in `src/components/Navbar.tsx`).

---

## Troubleshooting

| Problem                              | Fix                                                                                    |
| ------------------------------------ | -------------------------------------------------------------------------------------- |
| `npm run dev` says no `package.json` | You are in the wrong folder — `cd francis-vinoth-studio` first.                        |
| Resume / certificate shows 404       | Check the file name in `public/` matches `site.ts` exactly (case-sensitive on Vercel). |
| Contact form messages not arriving   | Click the FormSubmit activation email (check spam).                                    |
| 3D objects not visible               | The browser has "reduce motion" on or no WebGL; the rest of the site still works.      |
| Google preview shows old image/text  | Previews are cached; use LinkedIn Post Inspector or wait for the cache to refresh.     |
| Lint shows `␍` (CR) errors           | Line endings; `.prettierrc` uses `endOfLine: auto`, run `npm run format` if needed.    |
