# Karthigan Uthayan — Portfolio

React portfolio deployed at https://karthiu.github.io/.

## Development

Use Node.js 22.12+ or 24 LTS.

```sh
npm ci
npm run dev
```

The editable application is in `app/`:

- `main.jsx`: page sections, theme, navigation, project disclosures, and contact form.
- `data.js`: concise project descriptions, professional roles, and a separate design-team history.
- `styles.css`: responsive layout and light/dark color tokens.
- `index.html`: metadata and early theme initialization.
- `SpaceScene.jsx` and `space-renderer.js`: the original space scene, recolored for each theme and loaded separately after the page renders.

Images are imported from `assets/`. The supplied group photo accompanies the About section; the hero contains only the introduction and standalone 3D artwork. The capstone thumbnail is the supplied concept illustration, identified as such on the page. HOM-E is presented as in development.

Experience rows reuse the original company and student-team icons, including images recovered from the old bundle into `assets/brands/`. CliniScripts uses an initials badge. About includes the summer 2027 graduation date; technology topics remain in project tags rather than a separate section.

The résumé links in the header and hero use `assets/Karthigan-Uthayan-Resume.pdf`, the December 2026 robotics version. Replace that file and rebuild to update the downloadable résumé.

## Build and deploy

```sh
npm run build:pages
```

This creates a minified production build in `dist/`, then copies its HTML and hashed assets to the repository root. GitHub Pages serves the root of `master`; commit both source changes and generated output, then push to `master`.

```sh
git add app assets index.html scripts package.json package-lock.json vite.config.js README.md .gitignore .nojekyll
git commit -m "Update portfolio"
git push origin HEAD:master
```

The packaging script retains previous generated assets for visitors who still have cached HTML. The original `space/scene.gltf` and its binary are imported into a separate Three.js module; the old animation runtime is not loaded. The transparent canvas sits within the hero without visible labels or controls and automatically completes one orbit every 30 seconds, matching the original animation. It pauses when offscreen or in a hidden tab and respects reduced-motion preferences. Pointer dragging and keyboard controls remain available: arrows rotate, Space pauses or resumes, and Home resets. A static visual fallback keeps the page usable if WebGL is unavailable.

The space artwork is adapted from [space boi](https://sketchfab.com/3d-models/space-boi-f6a8c6a6727b4f2cb020c8b50bb2ee60) by [silvercrow101](https://sketchfab.com/silvercrow101), licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Colors and presentation are modified; the original license is retained in `space/license.txt` and credit is accessible in the page footer.

## Contact and theme

The contact form uses the existing EmailJS service, template, and public browser key. Its public configuration is not a server secret. Do not place private API credentials in frontend source. The form reports delivery success or failure and provides a direct email link.

The initial theme follows the device preference unless a visitor has saved a choice. The toggle persists that choice locally. The page supports keyboard navigation and reduced-motion preferences.

## Verification

Build with `npm run build:pages`, then run `npm run preview`. Check both themes at desktop and mobile widths; test navigation, project/experience disclosures, and required contact fields. Do not submit test messages to the live email service.
