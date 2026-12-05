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
- `data.js`: concise project and experience descriptions.
- `styles.css`: responsive layout and light/dark color tokens.
- `index.html`: metadata and early theme initialization.

Images are imported from `assets/`. The capstone thumbnail is the supplied concept illustration, identified as such on the page. HOM-E is presented as in development.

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

The packaging script retains previous generated assets for visitors who still have cached HTML. Legacy assets and 3D resources are also retained, but the redesigned page does not load the old animation runtime.

## Contact and theme

The contact form uses the existing EmailJS service, template, and public browser key. Its public configuration is not a server secret. Do not place private API credentials in frontend source. The form reports delivery success or failure and provides a direct email link.

The initial theme follows the device preference unless a visitor has saved a choice. The toggle persists that choice locally. The page supports keyboard navigation and reduced-motion preferences.

## Verification

Build with `npm run build:pages`, then run `npm run preview`. Check both themes at desktop and mobile widths; test navigation, project/experience disclosures, and required contact fields. Do not submit test messages to the live email service.
