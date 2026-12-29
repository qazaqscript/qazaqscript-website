# QazaqScript website

- Build the site with Vue and Nuxt and keep the published output statically generated.
- Keep all user-facing website copy in Kazakh.
- Use the QazaqScript text wordmark in `public/fonts/nauryz-red-keds.ttf` for headings and branding only.
- Use the self-hosted `@fontsource-variable/manrope` package for body text with a 16px base size.
- Use `@tabler/icons-vue` for icons. Keep reusable header links and platform actions in Vue components.
- Put global design tokens and reset rules in `app/assets/scss`; use scoped SCSS at the end of Vue components.
- Format the project with Prettier (`npm run format`, `npm run format:check`).
- The language is still in development. Avoid copy that suggests downloads or documentation are already available.
- The landing page uses the original Vanta CLOUDS effect with speed set to `0.45`, a dark overlay, and capped pixel ratio for lower GPU use.
