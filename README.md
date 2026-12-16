# Liberty Custom Builders

Homepage review build for South Tampa and coastal Pinellas. The homepage includes six residential service previews, a commercial overview, project galleries, the process, areas served, frequently asked questions and contact details. The About and Madison pages support homeowner review. A separate thank-you page is ready for JobTread configuration.

## Run locally

Use Node.js 24 and npm from the extracted project folder.

```sh
npm ci
npm run dev
```

## Verify and export

```sh
npm run build
npm run verify
npm run review
npm run preview
```

Astro builds the static site in `dist/`. The review script makes a single offline file named `Liberty-Preview.html` in the project folder. Open it directly in a browser with JavaScript enabled. It combines the homepage, About and The Madison into one file. The external forms, map, social profile and the current site's blog and privacy policy need internet access. The separate thank-you route is available in the Astro build at `/thank-you/`. Generate review files with the optional analytics variable unset.

## Design and content

The header uses a horizontal white treatment of the original shield, laurel and wordmark. The original stacked logo is retained in `public/images/liberty-logo.webp`. Source Sans Pro from the current site is paired with Cormorant Garamond in regular and italic. Font licenses are in `public/fonts/`. The proposed palette combines warm white (#FAF9F5), charcoal (#242620), stone (#EEECE5) and bronze (#85633F).

Images come from Liberty’s supplied project folder and existing site. The Madison collection preserves the existing floor-plan groupings and omits the single taped kitchen image. The gallery titles describe the spaces. They are not client names. The Cali photos came as one group, so no location assignments were inferred.

Edit the services, galleries, intake URLs and process in `src/data/liberty.ts`. The homepage composition lives in `src/pages/index.astro`. Shared navigation, footer and contact panels are in `src/layouts/Site.astro`. Motion, gallery navigation, swipe and dialog behavior live in `src/interactions.ts`. Brand and layout styles are in `src/styles/site.css`.

## Before going live

- Approve the homepage, service hierarchy and community wording. Verify office hours, general email, bathroom pricing, location coverage and any review quotes. Set `PUBLIC_CONTACT_EMAIL` only after confirmation.
- The client and subcontractor links open the supplied JobTread forms. Confirm whether the client account supports a completion redirect, or obtain the supported embed with a verified success callback. Point successful client submissions to `/thank-you/` on the final domain and validate with an authorized test lead. No form was submitted during development.
- Set `PUBLIC_GA4_ID` at build time once the property and consent configuration are ready. The current hooks report phone clicks, pricing views and intake opens. Wire the lead event to a verified successful submission. Opening a form is not counted as a conversion.
- Build dedicated service and city pages in the next batches. Verify the commercial project names and photos by location. Move the blog and privacy policy onto the new site, then check the full legacy URL redirect map before changing DNS. This review build leaves those existing links intact.
