# Brian Miranda Law repository guide

## Project overview

Marketing and inquiry website for The Law Offices of Brian M. Miranda, Esq., LLC, a New Jersey law firm serving
individuals and families. Estate planning is the primary practice focus; English, Spanish, and Portuguese visitors should receive an equally credible experience. The business goal is to explain services clearly and help visitors begin a conversation with the firm. `BRAND.md` governs messaging.

This is one Nuxt application, not a monorepo. Public pages are prerendered;
Vercel also runs a small Nitro intake API. There is no staff login, role system,
visual CMS, client portal, visitor database, ORM, or migration workflow.

## Architecture and technology stack

- Node 24 and pnpm 11.24.0 are pinned in `package.json`, runtime files, and CI.
  Use the committed `pnpm-lock.yaml`; `pnpm-workspace.yaml` contains only `.`.
- Nuxt 4, Vue 3 Composition API, strict TypeScript, Nuxt Content 3, Zod 4,
  Tailwind CSS 4 through Vite, Nuxt Image, and `@lucide/vue`.
- Nuxt i18n, sitemap/robots, schema.org, OG images/Takumi, link checking,
  AI-ready output, and Vercel analytics are configured in `nuxt.config.ts`.
  Google Analytics is also initialized directly in `app/app.vue`.
- Content flow: Git-tracked YAML/Markdown → `content.config.ts` collections →
  `loadContentCollections()` / `assembleRepositoryContent()` in
  `lib/content/collections.ts` → typed `RepositoryContent`.
- `app/plugins/site-content.ts` loads collections once and provides
  `$repositoryContent`; Vue consumes `useSiteCopy()` and blog composables.
  `server/utils/repository-content.ts` uses the same loader. Configuration and
  test fixtures use the filesystem reader in `lib/content/load-repository.ts`,
  which feeds the same assembler. Do not create another content pipeline.
- Nuxt Content's native SQLite connector and browser query assets are content
  infrastructure, not a writable application database or visitor storage.

## Repository structure

| Path                                | Responsibility                                                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `content/site/`                     | Canonical English copy: shared identity/navigation, home, editorial pages, resources, legal policies, contact, previews, locations |
| `content/site/localization/`        | ES/PT overlays and `review.yml` release metadata                                                                                   |
| `content/blog/`                     | English Markdown articles and unpublished template                                                                                 |
| `lib/content/`                      | Zod models, assembly, localization, publication, locations, and route helpers                                                      |
| `lib/seo/`                          | Shared structured data and curated `llms.txt` generation                                                                           |
| `app/pages/`                        | Home, catch-all marketing/resource/legal resolver, blog, locations, and `/start` previews                                          |
| `app/components/`                   | Shared layout, typed sections, specialized page bodies, intake form                                                                |
| `app/composables/`                  | Copy, locale links, blog access, and page SEO                                                                                      |
| `app/assets/css/main.css`           | Global design tokens and primary styles                                                                                            |
| `server/api/`                       | Public intake endpoints and generated sitemap source                                                                               |
| `server/routes/`, `server/plugins/` | Generated `/agents.json` and runtime missing-page handling                                                                         |
| `public/`                           | Approved images, logos, icons, and other static assets                                                                             |
| `tests/unit/`, `tests/static/`      | Domain/helper tests and generated-output assertions                                                                                |
| `.agents/skills/`                   | Project workflows for design, content sections, and copy                                                                           |

Treat `.nuxt/`, `.output/`, `.vercel/`, `.data/`, and `dist` as generated/local
artifacts. Never edit their output to implement a source change.

## Development commands

Use `nvm use` (or another Node 24 manager), `corepack enable`, then
`pnpm install --frozen-lockfile`. No `.env` is required to develop/generate pages.

| Command                                   | Purpose                                                             |
| ----------------------------------------- | ------------------------------------------------------------------- |
| `pnpm dev`                                | Development server, normally port 3000                              |
| `pnpm prepare`                            | Regenerate Nuxt types/configuration                                 |
| `pnpm lint`                               | ESLint                                                              |
| `pnpm typecheck`                          | Nuxt/Vue/TypeScript checking; builds do not run this automatically  |
| `pnpm test`                               | Vitest unit tests                                                   |
| `pnpm format:check`                       | Repository Prettier check                                           |
| `pnpm exec prettier --check AGENTS.md`    | Focused check for this guide                                        |
| `pnpm check`                              | Lint, typecheck, unit tests, formatting in sequence                 |
| `pnpm generate`                           | Generate static output in `.output/public`                          |
| `pnpm test:static`                        | Test existing output; regenerate after source changes               |
| `pnpm verify`                             | `check`, generation, then static tests; implementation handoff gate |
| `pnpm verify:release`                     | `verify` plus translation approval gate                             |
| `pnpm build`                              | Build Nitro application and prerendered pages                       |
| `NITRO_PRESET=vercel pnpm build`          | Build Vercel deployment bundle                                      |
| `VERIFY_VERCEL_OUTPUT=1 pnpm test:static` | Also validate generated Vercel output after that build              |
| `pnpm preview`                            | Preview the most recent build output                                |

There are no application database commands. Use Node 24 before diagnosing
native SQLite binding errors; run `pnpm prepare` if generated types/config are
missing. Avoid repository-wide `pnpm format` for a small documentation edit.

## Engineering conventions

- Keep marketing copy in focused YAML documents, presentation in Vue, and shared
  domain contracts in `lib/content/schema.ts`. Each YAML document contains its
  payload directly, without an extra filename wrapper. Do not author HTML in YAML.
- Components use PascalCase filenames, typed `<script setup lang="ts">`, and
  Nuxt auto-imports. Composables and library modules use kebab-case filenames.
  `~/` addresses `app/`; `~~/` addresses the repository root. Re-export domain
  types through `app/types/content.ts` instead of maintaining parallel shapes.
- Editorial sections are the strict `narrative`, `checklist`, `cards`, and
  `steps` union. Keep `PageSectionRenderer.vue` exhaustive. New types require a
  schema, inferred type, renderer, focused component, validation tests, and a
  real approved content consumer. Do not weaken validation to accept bad data.
- Reuse `PageShell` for breadcrumbs, hero, SEO, FAQ schema, and final CTA.
  Preserve specialized About, contact, resource, legal, and preview renderers.
  About uses explicit `layout.template: about` and validated section IDs.
- Use `NuxtLink` for internal routes and `<a>` for external/contact links.
  Reuse `useSiteLocale()` and `app/data/routes.ts` for locale/contact URLs.
- `getPublicRoutes()` in `lib/content/schema.ts` supplies the content route
  catalog. `lib/content/page-routes.ts` adds published blog routes through
  `getPublicPageRoutes()` and includes preview/shell routes through
  `getSitePageRoutes()`. Preserve their indexing/prerender distinction; derive
  routes and counts rather than creating another registry.
- `usePageSeo()` owns canonical/hreflang/robots/social metadata. Shared schema
  builders live in `lib/seo/schema.ts`. Preserve legacy `/post/*` redirects,
  generated sitemap, `/agents.json`, and curated `llms.txt` behavior.
- Follow the current homepage's “Quiet Authority” design: DM Serif Display,
  Manrope, graphite/paper/sand, restrained teal and gold. Reuse semantic CSS
  variables and existing components; shared styles belong in `main.css`
  (some focused components already have scoped styles). Preserve keyboard
  behavior, visible focus, reduced motion, and responsive image treatment.
- Use approved root-relative assets from `public/`. Missing `image`,
  `heroImage`, or `logo` references are rejected during content parsing.
  Prettier uses two spaces, double quotes, semicolons, and an 80-column target.

## Business rules and localization

- Preserve approved facts, credentials, services, policies, testimonials,
  locations, and the English offer “Free Initial Consultation.” Copy changes
  follow `BRAND.md`; review/test flags alone do not establish owner/legal approval.
  Municipality pages describe service areas, not additional physical offices.
- English is canonical. ES/PT overlays use `entries: [{ path, source, value }]`
  relative to the matching document. Every translatable string needs exactly
  one nonblank entry; stale `source`, unknown paths, and duplicates fail assembly.
  Refresh both languages with English edits using reviewed wording; do not merely
  update `source` to disguise a translation that no longer matches the meaning.
- Routes, contact facts, asset paths, and structural metadata remain shared.
  Public English URLs are unprefixed; Spanish/Portuguese use `/es` and `/pt`.
  Variants are `en-US`, `es-US`, and `pt-BR`.
- `content/site/localization/review.yml` must track every required public page.
  Record approval truthfully; `verify:release` requires approved locale/page
  statuses. All statuses were marked approved at this inspection; do not assume
  newly changed wording inherits that approval.
- Blog remains English-only. Use `content/blog/post-template.md.example`.
  Filename and slug must match; published posts require `reviewed: true` and
  `publishedAt`. Drafts cannot be reviewed. `updatedAt` cannot precede
  `publishedAt`; optional hero image and alt text must be supplied together.
- `/start/{en|es|pt}` and their `/what-happens-next` routes are non-submitting,
  non-indexed previews outside i18n routing and sitemap inclusion. The contact
  form is a separate live inquiry feature; previews are not a secure portal.

## Security and environment

- Public `GET /api/intake-token` issues a non-cacheable HMAC timing token;
  `POST /api/intake` validates an inquiry and forwards plain-text email via Resend.
  Follow Nitro filename/method conventions and existing Zod validation/errors.
- Server-only variables: `RESEND_API_KEY`, `RESEND_FROM_EMAIL` (verified sender),
  and optional `RESEND_TO_EMAIL` (code has a firm-inbox default). They are read
  through `process.env`, not public runtime configuration. Missing required
  delivery configuration returns 503. Never put their values in content/client code.
- Preserve field limits, empty honeypot, signed token validation, minimum
  completion time, expiry, and rate limiting in `server/utils/intake-protection.ts`
  and `server/api/intake.post.ts`. Tokens are anti-abuse measures, not authentication.
- No local inquiry persistence exists; email providers/inboxes still retain
  submitted data. Preserve confidentiality/relationship warnings in approved
  contact/legal copy. Do not introduce sensitive questionnaire collection casually.
- Current limitations: rate limits are process-local and trust forwarded IP
  headers; tokens are not single-use; handlers have no explicit origin check.
  Do not describe these as durable distributed abuse protection.
- c15t controls GA4 and Vercel Web Analytics through Analytics permission.
  Marketing permission controls Google Ads inquiry and call conversion tracking.
  The footer opens consent preferences, and the intake form accepts any consent
  choice. Keep policy descriptions aligned with actual behavior and obtain
  owner/legal direction for policy changes.

## Testing and verification

- For implementation changes, run `pnpm verify`; for release, also require
  `pnpm verify:release`. Runtime/deployment changes additionally need the Nitro
  and Vercel build checks above. Generation alone does not prove type correctness.
- Static tests cover localized routes, metadata, schema, assets, previews,
  contact/About behavior, offer wording, and publication rules. Unit tests include
  content hashes and fixed content/roster expectations. Review intentional copy
  changes before updating expectations; never refresh snapshots just to hide a failure.
- For UI work, check homepage and affected routes at 1440×900, 768×1024, and
  390×844, including navigation, language switching, focus, image crops, console,
  and reduced motion. Build checks do not prove browser behavior or live email delivery.
- Inspection baseline (2026-12-07): lint and typecheck passed; unit tests had
  30 passes and one ES/PT content-hash failure in `tests/unit/content-schema.test.ts`.
  Repository formatting also flagged `public/favicon-embed.html` and
  `public/site.webmanifest`. Re-run to establish the current baseline. No
  application fix was made here.

## Deployment and common pitfalls

- Vercel is the sole supported production host (owner confirmed 2026-12-07).
  `vercel.json` configures `NITRO_PRESET=vercel pnpm build` and `.vercel/output`;
  Nitro functions target Node 24. Static-only `.output/public` hosting cannot
  execute either intake endpoint. Production activation needs provider settings
  and live delivery verification; local configuration is not deployment evidence.
- Preserve runtime real 404/noindex handling in `server/plugins/missing-page.ts`;
  do not replace it with a blanket SPA success fallback.
- `.github/workflows/ci.yml` checks lint, types, generation/static tests, and
  Nitro/Vercel builds, but omits unit tests, formatting, and translation release
  approval. A green CI run does not replace `verify` or release review.
- `.github/workflows/deploy-pages.yml` is a legacy workflow, not a supported
  deployment path. It still uploads `dist` to GitHub Pages; `dist` is an ignored
  local symlink, not a tracked deployment contract. Removing or disabling this
  workflow is separate follow-up work; do not deploy this application to Pages.
- Older instructions drift: `.github/copilot-instructions.md` says static-only
  and references `#site-content` instead of `$repositoryContent`; the copy skill
  references absent `content/site.yml`; section verification lists obsolete route
  counts. Follow actual sources described above while retaining their valid guardrails.
- README overstates blog validation: there is no review-date field and images
  are optional. Use `lib/content/blog.ts` for the actual contract. Its runtime
  description also omits the timing-token route.
- Missing operational documentation: committed environment example, intake
  activation/delivery runbook, provider/inbox retention details, and handler/provider
  integration tests. These are follow-up gaps, not implemented requirements.

## Documentation map

- `README.md`: setup, content authoring, localization, routes, publication, verification.
- `BRAND.md`: authoritative audience, positioning, messaging, and voice.
- `content.config.ts`, `lib/content/{schema,collections,localization,blog}.ts`:
  executable content contracts; prefer these over stale prose about validation.
- `nuxt.config.ts`, `vercel.json`, `.github/workflows/`: routing/build/CI contracts.
- `docs/testimonial-approval-request.md`: evidence, permission, and translation
  approval needed for testimonials.
- `.agents/skills/design-miranda-law-pages/SKILL.md`: visual/page composition;
  read its design references for UI work.
- `.agents/skills/build-miranda-law-sections/SKILL.md`: schema-backed sections.
- `.agents/skills/storybrand-copy-editor/SKILL.md`: copy review; read `BRAND.md`
  fully when applying it, and use the split current content tree.

One root guide covers this tightly coupled application; no nested guides are
needed unless future subsystems acquire distinct workflows.
