# Andy Orozco Castro · Developer Portfolio

[English](README.md) | [Español](README.es.md)

![Vue 3](https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Languages](https://img.shields.io/badge/Languages-ES%20%2F%20EN-24527a)

A bilingual developer portfolio focused on backend and full-stack engineering. The Vue SPA combines an anchored home page with four standalone project case studies.

[View the portfolio](https://portfolio-andy-orozco.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/andy-orozco) · [GitHub](https://github.com/andyorozcoo)

## Features

- Professional experience, four project case studies, and a skills explorer organized into seven categories.
- Case studies with individual contributions, architecture diagrams, and product visuals. MatchGo includes six on-demand demos.
- A 13-photo university carousel, an academic timeline with document viewers, and downloadable CVs in Spanish and English.
- Section navigation with deep links, browser history, and an active section indicator.
- An ES/EN selector on desktop and mobile, with keyboard controls and support for reduced motion.

## Stack and architecture

The site uses **Vue 3** single-file components with the Composition API, **Vue Router**, **Vite**, **Tailwind CSS**, and **Simple Icons**. Vercel serves the static build. The portfolio has no application server or database.

| Path | Responsibility |
| --- | --- |
| `src/views/HomeView.vue` | Composes the one-page experience and its section anchors |
| `src/views/ProjectCaseStudyView.vue` | Shared, lazy-loaded view for all four case studies |
| `src/components/` | Layout, page sections, media viewers, diagrams, and interactive controls |
| `src/data/` | Experience, project, and skill records, including stable IDs and asset references |
| `src/i18n/` | Reactive language state and Spanish and English translation catalogs |
| `src/router/` | Case study routes, legacy redirects, hash navigation, and scroll restoration |
| `public/` | Public images, videos, CVs, and SEO assets |
| `docs/` | Technical decisions, QA evidence, and outstanding checks |

The case studies are available at `/proyectos/cr-homes-realty`, `/proyectos/beto-y-mas`, `/proyectos/matchgo`, and `/proyectos/cima`. Each links back to `/#proyecto` and to adjacent studies when available.

The custom i18n module defaults to Spanish, restores the selected language from local storage when available, and falls back to Spanish for missing translations. Both languages share the same route and section IDs. The browser updates the document language, title, and description and sets the canonical URL for the current page. The initial HTML contains the Spanish home metadata and shared social preview.

## Performance, accessibility, and security

- **Loading.** HTML preloads the responsive WebP portrait using the same image candidates and sizing as the Hero. Image dimensions reserve layout space, and secondary images use lazy loading where appropriate. Experience, Skills, and Contact chunks are requested when their parents mount. Case studies load on navigation, viewers load on demand, and each MatchGo video source is attached only after the visitor requests it.
- **Motion.** Entrance animations use a shared intersection observer and CSS transforms and opacity. Carousels pause when out of view or when the document is hidden. The skills track batches geometry measurements and keeps the current animation when its geometry is unchanged.
- **Accessibility.** The layout uses semantic sections and a skip link, with visible focus and keyboard controls. Modal dialogs use the native `dialog` element with Escape handling and focus restoration. Alternate text and control labels follow the selected language. Motion effects respond to `prefers-reduced-motion`.
- **Security and privacy.** The Vercel configuration declares `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `X-Frame-Options: DENY`. Effective response headers remain a deployment check. Treat every file in `public/` as directly downloadable and resolve the outstanding publication permissions in the security notes before release.

## Run locally

Use Node.js **20.19+ on the 20.x line or 22.12+**, as required by the locked Vite version, and npm.

```sh
npm ci
npm run dev
```

Use the local URL printed by Vite. To build and serve the production output locally:

```sh
npm run build
npm run preview
```

## Update content

1. Edit experience, project, or skill records in `src/data/`. Academic timeline records are in `src/views/HomeView.vue`.
2. Add or update matching entries in `src/i18n/locales/es.js` and `src/i18n/locales/en.js`, including captions and accessible labels. Keep translation keys, section IDs, and interpolation parameters consistent.
3. Keep public images optimized and their dimensions accurate. If the Hero portrait candidates change, update its `srcset` and `sizes` alongside the preload in `index.html`.
4. Build the site, review both languages in preview, and run `git diff --check`.

## Deployment and Git workflow

Import the repository into Vercel as a Vite project. Use `npm run build` as the build command and `dist` as the output directory. The [Vercel configuration](vercel.json) defines security headers and targeted rewrites for legacy URLs and case study deep links. The sitemap lists the home page and the four case studies.

Open a pull request from `feature/PP-*` to `dev`. Include the build result and the relevant preview checks in the review. Confirm required asset permissions, then promote `dev` to `main` for deployment on Vercel.

## Technical notes

- **Performance.** [Historical baseline](docs/performance/baseline.md), [validation and optimization](docs/performance/pp-65-validation.md), [image guidelines](docs/performance/image-guidelines.md), [animation guidelines](docs/performance/animation-guidelines.md), and [modular loading](docs/performance/modular-loading.md).
- **Quality.** [Release validation](docs/qa/release-validation.md), [internationalization](docs/qa/internationalization-validation.md), [accessibility](docs/qa/accessibility-validation.md), [links and resources](docs/qa/links-resources-validation.md), [security and privacy](docs/qa/security-privacy-validation.md), and [SEO](docs/seo/validation.md).

## Author

**Andy Orozco Castro** is a Backend & Full Stack Developer based in Costa Rica. His work spans web applications, REST APIs, databases, and software architecture. Connect on [LinkedIn](https://www.linkedin.com/in/andy-orozco) or explore his work on [GitHub](https://github.com/andyorozcoo).
