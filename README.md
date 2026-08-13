# Riya Suthar — Portfolio

A multi-page React portfolio built with Vite, React Router, Tailwind CSS and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Structure

- `src/pages/` — one file per route (Home, About, Skills, Experience, Projects, ProjectDetails, Contact, NotFound). Each page is independent — redesigning one does not affect the others.
- `src/components/` — shared, reusable UI (Navbar, Footer, Button, ProjectCard, SkillCard, PageHeader, SectionTitle, SocialLinks, Loader, BackToTop).
- `src/data/` — all content lives here (`projects.js`, `skills.js`, `experience.js`). Add a project, skill or role by editing these files — no page code changes needed.
- `src/styles/` — `global.css` holds shared primitives (buttons, tags, footer, loader, timeline). Each page also has its own CSS file (`home.css`, `about.css`, etc.) for page-specific styling.
- `src/routes.jsx` — the single place every URL is mapped to a page component.
- `src/App.jsx` — app shell only (Navbar, Footer, Loader, scroll-to-top, back-to-top) — no page content.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/skills` | Skills |
| `/experience` | Experience |
| `/projects` | Projects |
| `/projects/:id` | Project Details (dynamic, reads from `data/projects.js`) |
| `/contact` | Contact |
| `*` | 404 Not Found |

## Notes

- Placeholder links are used for GitHub (`github.com/riyasuthar17`), LinkedIn, email and project "Live Demo" buttons — swap these for real URLs in `src/data/projects.js` and the relevant components once available.
- Project mockups are stylised placeholders (initials on a gradient panel) rather than real screenshots — drop real images into `src/assets/images/` and swap them into `ProjectCard.jsx` / `ProjectDetails.jsx` when ready.
