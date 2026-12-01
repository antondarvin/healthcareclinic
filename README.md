# Northwind Dental — landing page

A responsive, frontend-only landing page for a fictional dental clinic. Built as a
demonstration; every name, review, qualification, contact detail and statistic is
**placeholder content** and must be replaced with verified information before launch.

## Design direction — "Porcelain & Pine"

- **Concept:** a calm, precise, premium dental studio, grounded in dentistry's real
  materials — porcelain, enamel and healthy gum tones.
- **Palette:** porcelain `#F5F6F2`, enamel `#DCE7DF`, pine `#17332A`, gum `#D98C93`
  (used sparingly), with a darker `#9A4F58` for small accent text so it passes WCAG AA.
- **Type:** Fraunces (display) + Hanken Grotesk (body), loaded from Google Fonts.
- **Motif:** the dental arch — used as the hero composition, the logo mark and the
  doctor portrait frames.
- **Restraint:** one orchestrated hero animation; hairline rows instead of a grid of
  identical rounded cards.

## Stack

React 19 · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React

## Run locally

> **Important:** On this machine the original working folder lives inside OneDrive,
> and `npm install` hangs there because the sync client fights the thousands of
> files in `node_modules`. The runnable copy therefore lives outside OneDrive at
> `C:\Users\anton\Projects\porcelain-pine-dental`.

```bash
cd C:\Users\anton\Projects\porcelain-pine-dental
npm install        # already done
npm run dev        # http://localhost:5173
npm run build      # production build to dist/
npm run typecheck  # tsc --noEmit
```

To keep the project inside OneDrive anyway, add `node_modules` and `dist` to the
OneDrive exclusions (or point them elsewhere); otherwise install to a local path.

## Project structure

```
src/
  components/
    layout/      Navbar, Footer
    sections/    Hero, TrustStrip, About, Services, Doctors, WhyChooseUs,
                 Appointment, Testimonials, Faq, Contact
    ui/          Button, Logo, SectionIntro
    visuals/     ArchImage (photo/illustration frame)
    visuals/art/ StudioScene, TrayScene, PortraitPlate
  data/site.ts   All placeholder content and copy lives here
  data/images.ts Optional photography loader (see Imagery)
  lib/           cn() class helper, motion variants
  index.css      Tailwind import + design tokens (@theme)
```

## Imagery

Image generation is not available in this environment, so the hero, About and doctor
slots ship with hand-drawn SVG artwork in the site palette
(`src/components/visuals/art/`). These are editorial illustrations, not photographs;
the doctor portraits are deliberately abstract so they can never be mistaken for
real, identifiable clinicians.

To use real photography, drop files into `src/assets/images` with these names — the
photographs replace the illustrations automatically, with no code change:

| File | Slot |
| --- | --- |
| `hero.*` | hero arch |
| `about.*` | About |
| `doctor-1.*`, `doctor-2.*`, `doctor-3.*` | doctor portraits |

`.png`, `.jpg`, `.jpeg`, `.webp`, `.avif` and `.gif` are all picked up.

## Form behaviour

The appointment form is **front-end only**. It validates inline (name, email, phone,
treatment, future date, time, consent), moves focus to the first invalid field, and
simulates submission with a success state. Nothing is sent anywhere — wire it to a
real endpoint before launch.

## Content to replace before launch

- `src/data/site.ts` — clinic name, phone, email, address, hours.
- Doctor names, roles, qualifications and photography.
- Patient testimonials (need real, consented quotes).
- Trust statistics.
- `public/robots.txt` and `public/sitemap.xml` — replace `example.com`.
- Favicon and Open Graph image.

## Accessibility & quality

- Semantic landmarks, one `h1`, logical heading order, skip link.
- Visible focus states, labelled form fields, `aria-invalid` + `aria-describedby`.
- `prefers-reduced-motion` respected (CSS and Framer Motion).
- Lighthouse (desktop): Accessibility 100 · Best Practices 100 · SEO 100.
- No console errors; no horizontal overflow at the tested viewport.
