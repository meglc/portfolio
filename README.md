# Megan Carlson — Portfolio

My personal site: who I am, what I've built, what I'm learning, and what I do for fun.

Built with [Next.js](https://nextjs.org) (App Router), TypeScript and plain CSS. No UI library, so every style is easy to find and change.

---

## Running it locally

```bash
npm install       # first time only
npm run dev       # start the dev server at http://localhost:3000
```

The page reloads automatically when you save a file.

Other commands:

| Command         | What it does                                            |
| --------------- | ------------------------------------------------------- |
| `npm run build` | Builds the production site. Run it before deploying to catch errors. |
| `npm start`     | Serves the production build locally.                    |
| `npm run lint`  | Checks the code for common mistakes.                    |

---

## How the project is organized

```
src/
├── content/          ← YOUR CONTENT. Most updates happen here.
│   ├── site.ts           name, intro, email, social links, nav menu
│   ├── projects.ts       projects (each gets its own page)
│   ├── learning.ts       courses, books, skills in progress
│   ├── hobbies.ts        hobbies
│   ├── about.ts          bio, experience, education, skills
│   └── types.ts          the shape of each content item
│
├── styles/
│   ├── theme.css         ← ALL colors, fonts, sizes, spacing (light + dark)
│   └── globals.css       base HTML styles + a few utility classes
│
├── app/              ← PAGES. Each folder is a URL.
│   ├── layout.tsx        wraps every page (header, footer, fonts, metadata)
│   ├── page.tsx          /            (home)
│   ├── about/            /about
│   ├── projects/         /projects
│   │   └── [slug]/       /projects/market-activity-prediction, /projects/…  (one per project)
│   ├── learning/         /learning
│   ├── hobbies/          /hobbies
│   ├── not-found.tsx     404 page
│   ├── icon.svg          browser tab icon
│   ├── sitemap.ts        /sitemap.xml (automatic)
│   └── robots.ts         /robots.txt  (automatic)
│
├── components/       ← REUSABLE BUILDING BLOCKS
│   ├── layout/           SiteHeader, SiteFooter, NavLink, ThemeToggle
│   ├── cards/            ProjectCard, LearningCard, HobbyCard
│   └── ui/               Button, Badge, Card, Section, PageHeader,
│                         TagList, ProgressBar, SocialLinks, Icons, SmartLink
│
└── lib/              small helpers (theme script, class-name joiner)

public/               static files served as-is (resume.pdf, images)
```

**The big idea:** content, styling and layout are kept separate.

- To change **what the site says**, edit a file in `src/content/`.
- To change **how it looks everywhere**, edit `src/styles/theme.css`.
- To change **how one page or component is laid out**, edit its `.tsx` file and the `.module.css` file next to it.

Every component's styles live in a `*.module.css` file beside it. Class names in those files only apply to that component, so changing one can't break another.

---

## Common tasks

### Fill in the placeholders

Search the project for **`TODO`**. It marks every placeholder: GitHub and LinkedIn URLs, email, domain, location, and the sample projects, hobbies and experience.

### Add your resume

Put your PDF at `public/resume.pdf` (exact name). The "Resume" buttons already link to it.

### Add a project

Add an entry to the `projects` array in `src/content/projects.ts`:

```ts
{
  slug: "my-new-project",            // URL: /projects/my-new-project
  title: "My New Project",
  summary: "One or two sentences for the card.",
  description: ["Paragraph one.", "Paragraph two."],
  highlights: ["Something impressive"],   // optional
  status: "in-progress",              // "completed" | "in-progress" | "planned"
  date: "2026",
  tech: ["TypeScript", "Next.js"],
  links: { live: "https://…", repo: "https://github.com/…" },  // optional
  image: { src: "/projects/my-new-project.png", alt: "Screenshot of …" }, // optional
  featured: true,                     // optional: show on the home page
},
```

Its card and its own page are created automatically. For a screenshot, put the image in `public/projects/`.

> Keep at least one project in the list. Next.js needs one to build the project pages.

### Add something you're learning, or a hobby

Add an entry to `src/content/learning.ts` or `src/content/hobbies.ts`. Learning items are grouped by `status` automatically, and the home page's "Right now" section picks them up too. Add `progress: 40` to show a progress bar.

### Change colors, fonts or spacing

Edit `src/styles/theme.css`. Light mode values are at the top, dark mode values under `[data-theme="dark"]`. For example, change `--color-accent` in both blocks to give the whole site a new accent color.

To change fonts, swap the `Geist` imports in `src/app/layout.tsx` for any font from [Google Fonts](https://fonts.google.com) via `next/font/google`.

### Add a new page

1. Create a folder in `src/app/`, e.g. `src/app/reading/page.tsx`. The folder name becomes the URL (`/reading`).
2. Copy the structure of `src/app/hobbies/page.tsx` as a starting point: a `PageHeader`, then one or more `Section`s.
3. Add it to the `navigation` list in `src/content/site.ts` so it appears in the header and footer.

### Add a new kind of content

Follow the pattern used for hobbies:

1. Describe its shape in `src/content/types.ts`.
2. Create a content file, e.g. `src/content/reading.ts`.
3. Create a card in `src/components/cards/`.
4. Create a page that lists the cards.

### Add a new component

Create `src/components/ui/MyThing.tsx` and `MyThing.module.css` next to it, then import it where you need it:

```tsx
import { MyThing } from "@/components/ui/MyThing";
```

`@/` is a shortcut for `src/`.

### Add an icon

Paste the SVG contents into `src/components/ui/Icons.tsx` (24×24 icons from [lucide.dev](https://lucide.dev) or [simpleicons.org](https://simpleicons.org) work well), then use it with `<Icon name="yourIcon" />`.

---

## How a few things work

**Light/dark mode.** `src/lib/theme.ts` contains a tiny script that runs before the page appears. It applies the visitor's saved choice, or their system setting, by setting `data-theme="dark"` or `"light"` on the `<html>` tag. `theme.css` swaps colors based on that attribute. `ThemeToggle.tsx` flips the attribute and saves the choice.

**Active nav link.** `NavLink.tsx` highlights the link for the page you're on. Pages are pre-built before anyone visits, so the link renders plain first, then the highlight is applied in the browser. That's what the `<Suspense>` wrapper is for.

**Static pages.** Every page is built ahead of time into plain HTML, which makes the site very fast and cheap to host. `generateStaticParams` in `projects/[slug]/page.tsx` tells Next.js which project pages to build.

**`SmartLink`.** Internal links use Next.js's fast client-side navigation. External links and files open in a new tab. Email links open the email app. Buttons and social icons all use this, so you never have to think about it.

---

## Deploying to Vercel

1. Create an empty repository on GitHub, then push this project:
   ```bash
   git add -A
   git commit -m "Portfolio site"
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On [vercel.com](https://vercel.com), choose **Add New → Project**, import the repository and click **Deploy**. No settings need to change.
3. Every `git push` to `main` redeploys the site automatically.
4. Once you know your URL (or connect a custom domain under **Settings → Domains**), set `url` in `src/content/site.ts`. It's used for link previews and the sitemap.

---

## Ideas for later

- Screenshots for each project (`image` field)
- A blog or notes section, written in Markdown/MDX
- A link-preview image (`src/app/opengraph-image.tsx`)
- Animations and interactive touches
- Analytics (Vercel Analytics is one line to add)
