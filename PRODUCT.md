# Miranda Law

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

New Jersey individuals, couples, parents, and families who need estate-planning
guidance. They may be responding to a life change, reviewing an existing plan,
or trying to understand which documents they need before contacting an attorney.
Visitors should not need prior legal knowledge to use the website.

English-, Spanish-, and Portuguese-speaking visitors are core audiences. Each
language should offer an equally credible and intentional experience.

## Product Purpose

Help visitors understand their estate-planning options and take a clear step
toward contacting Miranda Law for a Free Initial Consultation. Success means
visitors understand how the firm can help and know how to begin a conversation.

The website supports the firm's service; it does not create an estate plan or
provide a secure client portal. The confirmed product brief and codebase are for
an existing marketing and inquiry website, not a self-service legal application.

## Positioning

Miranda Law is The Law Offices of Brian M. Miranda, Esq., LLC, a New Jersey law
firm whose primary practice focus is estate planning. Its positioning combines
personal attorney guidance, plain-language explanations, and communication in
English, Spanish, and Portuguese.

The central promise is “Make things easier for the people you love.” Explain
how planning supports a visitor's family, wishes, and decisions rather than
presenting legal documents as the end goal. Do not turn this positioning into
claims of exclusive capabilities or guaranteed outcomes.

## Operating Context

- Visitors can learn about wills, trusts, powers of attorney, and health care
  directives; review the attorney profile; and use educational resources.
- Visitors can contact the office by phone, text, WhatsApp, email, or the general
  inquiry form. The office handles initial intake and scheduling; an inquiry is
  not a confirmed appointment or representation agreement.
- The general inquiry form asks how to reach the visitor, their preferred reply
  method, and a general description. It directs visitors away from confidential,
  highly sensitive, urgent, or time-sensitive submissions.
- The firm has a Warren office. Municipality pages describe service areas, not
  additional physical offices. Current contact details and geographic wording
  belong in `content/site/shared.yml` and related approved content.
- Content is maintained through Git-tracked YAML and Markdown, not a visual CMS.
  `AGENTS.md` and `README.md` describe the implementation and authoring workflow.

## Capabilities and Constraints

- Public marketing and resource pages support English, Spanish, and Portuguese.
  English is canonical; Spanish and Portuguese are reviewed overlays. Blog
  articles currently remain English-only.
- The site includes service pages, a location directory, educational resources,
  published articles, legal policies, and a contact experience. A resource route
  does not by itself establish that every possible resource or video is available.
- `/start/{locale}` questionnaire and follow-up pages are non-submitting,
  non-indexed previews. They must not be presented as an active client workflow.
- Public pages are prerendered. The Nitro inquiry API forwards email through
  Resend and depends on server-only provider configuration. There is no local
  inquiry-payload database; email providers and inboxes still retain submissions.
- There is no staff login, authorization-role system, document-upload workflow,
  or secure client portal. Do not imply that a visitor can complete legal intake
  or establish representation through the site.
- Vercel is the sole supported production host, as confirmed by the owner.
  The remaining GitHub Pages workflow is legacy.
- The existing Nuxt application and validated content pipeline are established
  technical constraints. Preserve them unless a task explicitly changes them.

## Brand Commitments

- Preserve the Miranda Law identity and approved firm facts. `BRAND.md` remains
  authoritative for positioning, messaging, voice, and audience; this record
  summarizes product truth rather than replacing that guide.
- Use clear, reassuring, competent, warm, direct, practical language. The client
  is the protagonist and Miranda Law is the knowledgeable guide.
- Explain legal terminology and connect services to why they matter. Avoid
  fear-based tactics, artificial urgency, exaggerated consequences, and
  unsupported claims.
- Preserve “Free Initial Consultation” as the approved English offer. Do not
  infer other fees, availability, response guarantees, or service commitments.
- Credentials, testimonials, results, services, locations, policies, and
  translations require appropriate owner/legal review. Existing flags or test
  expectations are not independent evidence of that review.

## Evidence on Hand

- `BRAND.md`: the established positioning and messaging guide.
- `content/site/`: current firm identity, contact details, service descriptions,
  attorney profile, location records, resources, and legal policies.
- `content/site/localization/`: Spanish/Portuguese overlays and review metadata.
- `content/blog/`: current English articles and the unpublished article template.
- `public/`: existing firm logos, attorney portrait, website imagery, and article
  images. Preserve approved assets and their factual meaning.
- `docs/testimonial-approval-request.md`: required provenance, permission, and
  translation approval for testimonials. Do not fabricate proof or assume an
  existing quote establishes publication permission.

## Product Principles

1. Make estate planning understandable before asking visitors to act.
2. Help visitors begin a personal conversation through their preferred channel.
3. Give English, Spanish, and Portuguese audiences equal consideration.
4. Preserve factual accuracy and make the limits of inquiry and representation
   clear.
5. Keep content editable through the existing validated repository workflow.

## Accessibility & Inclusion

Use plain language for visitors without legal training. Preserve keyboard access,
visible focus, semantic structure, readable content, reduced-motion behavior,
and usability on phones, tablets, and desktops. Language switching must preserve
access to relevant content rather than treating translated audiences as secondary.
Do not claim a formal accessibility certification that has not been established.

## Open Decisions

- Provider/inbox retention details and the intake operations runbook are not
  documented in this repository. Do not invent retention periods or infer live
  delivery acceptance from a successful build.

Product brief confirmed by the owner on 2026-12-07. Workflow preferences are
stored separately in `.impeccable/config.json`.
