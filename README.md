# Junk Dept. — Website

Marketing site for Junk Dept., a junk-removal company serving the Fox Valley and
the southwest Chicago suburbs. Built for ServiceFlowPro / ForgeIT Solutions.

Next.js 16 (App Router, Turbopack) + Tailwind v4, statically exported
(`output: "export"`).

> Read `AGENTS.md` before writing code — this Next.js version has breaking
> changes vs. older conventions.

## Run it

```bash
npm install && npm run dev
```

Dev server: http://localhost:3400 (also registered as the `junkdept` preview
config in the workspace `.claude/launch.json`).

`npm run build` emits the static site to `out/`.

## Shape of the site

One long-scroll landing page (`app/page.tsx`). The header and footer nav jump to
section anchors rather than routing. The standalone routes (`/services`,
`/about`, `/service-area`, `/book`, `/contact`) still exist and are kept in the
sitemap for SEO, they're just not in the main nav.

Homepage section order:

| # | Section | Anchor |
|---|---|---|
| 1 | Hero (split: hook / image) | `#top` |
| 2 | Four-up value strip | — |
| 3 | About / value prop | `#about` |
| 4 | Services grid + consultation band | `#services` |
| 5 | Three tiers + safety strip | `#tiers` |
| 6 | Process (6 steps) | `#process` |
| 7 | Why choose us | — |
| 8 | Testimonials + stats | — |
| 9 | Eco / donation / tax write-off | — |
| 10 | Gallery | — |
| 11 | Service area (city chips + Leaflet map) | `#service-area` |
| 12 | FAQ | — |
| 13 | Good to know (limits + payment terms) | — |
| 14 | Booking form | `#book` |
| 15 | Contact | `#contact` |
| 16 | Final CTA banner | — |

A sticky navy utility bar (location / hours / phone) sits above the white
header on `md` and up.

## Editing content

**Almost all copy lives in `lib/constants.ts`.** Services, tiers, process steps,
FAQs, payment terms, what-we-can't-take, eco points, service-area cities and map
coordinates, team, hours, and contact details are all data there. Prefer editing
that file over touching components.

## Design system

**Junk Dept's own brand palette — forest green, gold, cream — on the light,
card-based layout taken from the reference design.** The reference supplied the
*structure and typography only*; none of its navy/electric-green is used.

| Role | Token | Value |
|---|---|---|
| Headings, dark bands, footer | `jd-forest` / `jd-forest-deep` | `#1C4A2A` / `#122E1A` |
| CTA fill | `jd-gold` / `jd-gold-dark` | `#C49A35` / `#A07A20` |
| Accent as text on **light** | `jd-gold-ink` | `#7D5E13` |
| Accent as text on **dark** | `jd-gold-light` | `#D4AD55` |
| Tinted chip background | `jd-gold-wash` | `#F7EFDC` |
| Body copy | `jd-ink` / `jd-slate` | `#1A1A1A` / `#4A4A42` |
| Muted captions | `jd-steel` | `#6B6B5C` |
| Borders | `jd-line` | `#E2DBCC` |
| Alternate section bg | `jd-cream` | `#F5F0E8` |

Tokens are Tailwind v4 `@theme` variables in `app/globals.css`. The old
`brand-*` names are gone deliberately, so any stale class fails loudly instead
of silently rendering the wrong colour. Logos: `JUNKDEPT-BLACK.png` on light
surfaces, `JUNKDEPT-WHITE.png` on forest.

**Type:** Poppins throughout — 300 body, 600 headings and buttons. Sentence
case, not the old all-caps treatment.

**Shape:** 20px card radius (`.card-radius`), 8px buttons, plus one oversized
asymmetric corner on image frames (`.corner-br` / `.corner-bl`).

### The gold has three shades, and they are not interchangeable

`#C49A35` is a mid-tone, so it fails as small text against both extremes. Pick
by surface or you will reintroduce a contrast bug:

- **On white/cream → `jd-gold-ink`.** Plain gold is 2.6:1 on white.
- **On forest → `jd-gold-light`.** Plain gold is 3.9:1 on `jd-forest`.
- **Text sitting on a gold fill → `jd-forest-deep`**, not `jd-forest`. Deep is
  5.6:1; plain forest is only 3.9:1, and white would be 2.6:1.

Gold-on-forest-deep for buttons is the brand's original pairing, so the palette
solves this natively — the reference's own white-on-green buttons were 1.88:1.

The homepage and `/services` pass an automated AA contrast sweep with **zero
failures**, desktop and mobile. Re-run it after any palette edit.

## Business rules baked into the copy

From the owner discovery call (see
`Notes/Work/ForgeIT Solutions/ServiceFlowPro/Clients/Junk Dept/Discovery & Site Spec.md`):

- **No hard prices anywhere.** The pricing model doesn't exist yet. Everything is
  "get an estimate" / "custom quote". Don't reintroduce "From $XX".
- **No demolition.** Current insurance covers hauling only. Don't add copy that
  implies teardowns, and don't list "Shed Demolition" as a service.
- Estimates are a **ballpark from photos**, confirmed on-site before work starts.
  Copy must not promise a locked-in price sight-unseen.
- Hazardous materials (paint, chemicals, solvents, matches) are refused. Tires
  and mattresses are accepted at a **higher** price (disposal fees).
- Payment is **digital only, no checks**, due on completion, with a deposit on
  larger jobs.

## Integrations

- **Booking → Jobber Work Request embed** (`components/ui/JobberBooking.tsx`).
  This is LIVE. Patrick's embed snippet drops a work request straight into his
  Jobber account, which already owns scheduling, the digital waiver, and
  invoicing. Config is in `JOBBER` in `lib/constants.ts`. No API keys — the
  snippet is public by design. His form opens with a **zip-code qualifier**.

  Three things to know if you touch it:
  1. The snippet reads `clienthub_id` / `form_url` off its own `<script>` tag
     via `document.currentScript`, so the tag is built by hand rather than with
     `next/script`.
  2. Injection is guarded by a `data-jobber-init` attribute set **synchronously**.
     React StrictMode double-invokes effects in dev and the script is async, so
     an "is there an iframe yet?" check races and yields two stacked forms.
  3. The target div must stay `className`-free. Jobber adds its own classes to
     it; React overwrites `className` on re-render and would strip them. Sizing
     lives in `globals.css`.

  Jobber sizes the iframe purely from a postMessage the form sends. In practice
  it posts one early `40px` then goes quiet, collapsing the form to a sliver, so
  `globals.css` sets a `min-height: 600px` floor (min-height beats a smaller
  inline height, and Jobber can still grow it). **Tune that floor if the form
  ever clips mid-flow** — the iframe is `overflow:hidden`, so too small clips
  rather than scrolls.

- **Superseded:** the custom `BookingForm.tsx` + `jobber-lead` Supabase Edge
  Function (`JOBBER-INTEGRATION.md`, `supabase/`) were built before we had
  Patrick's embed. `BookingForm.tsx` is now unmounted and the Edge Function was
  never credentialed. Delete both once the embed is confirmed in production.
- **Contact form → Formspree.** Set `FORMSPREE_FORM_ID` in `lib/constants.ts`.
  Also demo-mode until then.
- **Service-area map** uses Leaflet with keyless CARTO tiles. No API key.

## Before go-live

- [x] Booking wired to Patrick's live Jobber Work Request embed (2026-07-22).
- [ ] Confirm the Jobber embed renders on the **production domain** — it was
      only verified on `localhost:3400`, and embed providers sometimes gate on
      referrer.
- [ ] Submit one real test request end-to-end and confirm it lands in Patrick's
      Jobber inbox.
- [ ] `FORMSPREE_FORM_ID` set (contact form is still DEMO MODE).
- [x] `SITE.url` — real production domain (`https://getjunkdept.com`).
- [ ] `SITE.address` — empty.
- [ ] `SITE.social` — Facebook / Instagram / Google links are placeholders.
- [x] Real photography: hero rotates real job photos, gallery has a before/after
      slider + two job shots, about uses the demolition haul (all in
      `public/images/jobs/`). Swap the hero for the truck render when final.
- [x] `STATS` claims made defensible (free quotes / same-day / licensed /
      family-owned) — restore volume and rating numbers once earned.
- [ ] Lock CORS on the `jobber-lead` function to the production domain.
- [ ] **Testimonials are empty.** `TESTIMONIALS` in `lib/constants.ts` ships as
      an empty array and the section renders labelled placeholder cards. Paste
      in real Google reviews. Never seed it with invented quotes.

## Not built yet

The **AI auto-quote** (upload photos → ballpark estimate) is the flagship
differentiator in the spec but is not on the site. `components/ui/AIQuote.tsx`
is an unmounted scaffold from an earlier pass.
