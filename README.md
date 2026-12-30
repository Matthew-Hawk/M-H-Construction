# M&H Construction website preview

Astro + TypeScript website, published on Hostinger at https://www.mandhconstructionbcs.com/ on November 7, 2026. See `DEPLOYMENT.md` for the hosting target and verification record.

## Run

Use Node 22.12+ (the bundled Codex runtime is Node 24). Install dependencies with `npm ci`, then `npm run dev`. Open the printed localhost URL. `npm run check` checks Astro/TypeScript; `npm run build` produces `dist/`; `npm run preview` serves that output.

On this computer, the default Node is older. Use the included PowerShell helper to select the bundled compatible runtime and disable Astro CLI telemetry:

```powershell
.\Start-Preview.ps1
.\Start-Preview.ps1 -Mode check
.\Start-Preview.ps1 -Mode build
.\Start-Preview.ps1 -Mode preview
```

If dependencies need reinstalling on this computer, run the installed npm CLI with the bundled runtime:

```powershell
& 'C:\Users\matth\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' 'C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js' ci
```

## Edit

- Business details and service copy: `src/data/site.ts`.
- Branding: `src/styles/tokens.css`; layout styles: `src/styles/global.css`.
- Page copy: `src/pages/`; shared layout: `src/layouts/BaseLayout.astro`.
- Redirects from removed pages: `public/.htaccess`. Add a line there whenever a published page is renamed or removed.
- Homepage hero: replace `src/assets/home-hero.webp` with a real project photo, and update `public/images/social-preview.jpg` (1200 × 630) to match.
- Structured data and link previews: `src/layouts/BaseLayout.astro`. Business facts, Facebook, and BBB links come from `src/data/site.ts`.
- Shared motion: `src/components/Motion.astro` and `src/styles/motion.css`. On page navigation, visible content elements fade individually in screen order from top to bottom, using 450 ms native opacity animations. Starts are spaced up to 65 ms apart, with the last start capped at 450 ms. Scrolling retains the separate 900 ms grouped opacity fades using IntersectionObserver. There is no entrance translation or zoom. Reduced-motion preferences and keyboard focus keep content immediately visible. An early bootstrap avoids a flash before sequencing; a CSS fallback exposes content if the enhancement script fails. No animation library or tracking is used.
- Logos: `public/images/brand/` (copied from owner-supplied originals).
- Project photographs: `src/assets/portfolio/`, selected from the owner-supplied Work Portfolio folder. Selections and original filenames are recorded in `docs/IMAGE_SOURCES.md`; shared photo data is in `src/data/portfolio.ts`.

## Preview behavior

The site allows search engine crawling and generates canonical URLs and a sitemap for the configured production domain. Project images use owner-supplied photographs. The founding year, BBB accreditation, and A+ rating come from the BBB profile linked in `src/data/site.ts`. No testimonials, licenses, insurance, warranties, or project details have been invented.

The inquiry form submits to the configured Formspree endpoint. Verify the recipient and test delivery and the Formspree dashboard before launch. No analytics, photo upload, booking, or marketing systems are enabled.

## Production follow-up

See `DEPLOYMENT.md` for publication details. End-to-end Formspree inbox delivery still needs verification, and the About page uses a project photo until a crew photo is available.
