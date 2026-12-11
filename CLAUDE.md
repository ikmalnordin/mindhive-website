# CLAUDE.md — mindhive.my website and marketing

This file tells Claude Code what the Mindhive website is for, what the agreed offers and prices are, and what to change. Everything under "Decided" comes from the owner (Ikmal Nordin). Do not change decided items. Items under "Open" need the owner's answer before you build on them.

## Business in one paragraph

Mindhive Intelligence (mindhive.my, Kuala Lumpur and Selangor) now leads with **Sales Map -> Build -> Run**, for businesses selling across multiple e-commerce platforms (e.g. Shopee, TikTok Shop, Shopify): a fixed-fee Map, then a Build that turns separate platform reports into one trusted sales number and the reporting built on top (royalties, commissions, customer insights), then ongoing Run. Excel Skills Training and the Spreadsheet Automation Sprint stay on the site but are secondary and much less prominent. The strongest proof is IMAN Publication: it sold through its website, Shopify, TikTok and Shopee, each with a different report format; royalty calculations took up to a month every semiannual cycle; Mindhive built them one source of truth, and the royalty run now takes under a minute (about 90% less manual work).

## Decided (pivot: Dec 2026)

### Core message
- Primary offer: **Sales Map -> Build -> Run**, for businesses selling across multiple e-commerce platforms.
- Lead story: IMAN Publication, "A month of royalty work, down to under a minute." Do not use "refreshed 4x daily" — use "up-to-date and always-available data".
- Use "Mindhive Intelligence" (not "Mindhive" alone) in titles and descriptors. Other companies are called Mindhive, so the bare name does not rank well.
- One primary call to action across the site: **"Book a Sales Map"**. No chatbot, GPT, or second booking path. WhatsApp stays as the fallback contact.
- Platform names (Shopee, TikTok Shop, Shopify, etc.) are examples of the category "multiple e-commerce platforms" — never imply a closed list.

### The offers
1. **Sales Map -> Build -> Run** (primary) — see "The Sales Map offer" below.
2. **Excel Skills Training** (secondary; basic to advanced; three levels: Foundations, Intermediate, Advanced)
3. **Spreadsheet Automation Sprint** (secondary)

### The Sales Map offer (primary — describe in prose, no prices unless confirmed)
1. **Map (1 week).** Your platforms, report formats and definitions, plus what you need to be able to answer. You get a go/no-go and a fixed quote, and you keep the map either way.
2. **Build.** Your platforms connected and standardised (returns, fees, payout timing), one source of truth, and the first output live (royalties, commissions or customer insights).
3. **Run.** More outputs added, and everything kept working as your platforms change.

`TODO (Ikmal): prices. Proposal being tested: Map about RM4,500, credited toward Build; Build about RM25k fixed; Run about RM2k/month. Do NOT publish these until confirmed.`

### Top nav structure (current)
**Sales Map | How it works | Case study | Training | Contact**, plus a sticky **Book a Sales Map** button. No dropdowns — "Training" is a single link to `/training/`.
- `404.html` mirrors the same flat nav (it already had no dropdowns, so this needed no special-casing).
- The old three-item nav (Training, Spreadsheet Automation, Contact with dropdowns) is superseded; `/training/`, `/excel-training/`, `/cohorts/`, `/hrd-corp-claims/`, `/automation-sprint/` and `/fmcg-case-study/` keep their own body content unchanged — only their nav and footer chrome, and cross-links, follow the new structure.
- Footer link groups: Sales Map (Sales Map, Case Study), Training (Training Hub, Excel Training, Open Cohorts, HRD Corp Claims), More (Spreadsheet Automation Sprint, FMCG Case Study), Get in Touch.

### Pricing display
No prices appear anywhere on the site unless the owner has explicitly confirmed a figure for publication. Every price-bearing line (hero CTAs, offer cards, rate card bullets, FAQ, WhatsApp prefilled messages) reads as scope-only, "shared on the booking call", or "Request a quote" instead of a number. This applies to the Sales Map (Map/Build/Run), training (open cohort, private self-pay, HRD Corp, 3-day programme), and the Automation Sprint (base price and the RM2,000 extras) alike.

### Rate card (internal reference only — do not publish these figures on the site)
| Offer | Price |
|---|---|
| Open cohort training (scheduled dates, mixed companies) | RM1,200 per person per day; runs only if at least 5 people register |
| Private training, self-pay | RM6,000 per day, 5–20 people |
| Private training, HRD Corp claimable | No listed price. "Request a quote" |
| 3-day Training Programme, private | RM15,000 |
| Spreadsheet Automation Sprint | RM4,999 |
| Extra report or source (after the Sprint) | RM2,000 each |
| Train + Automate bundle | RM9,999 (1 private training day + Sprint). The HRD Corp variant is a quote |
| Per-head pricing for private sessions | None |

### Sprint scope (use this exact scope everywhere)
- Included: 1 report or workflow, up to 3 source files, automated in Google Sheets, handover walkthrough, 15 days of fixes.
- "Fixes" means correcting errors in what was delivered. Changes or new sources count as extras at RM2,000 each.
- Not included: more reports, extra sources, databases, dashboards outside Google Sheets.

### Cohort rules (put on the cohort page)
- Runs when 5 people have registered; registration closes 7 days before the date.
- If it does not reach 5: move registrants to the next date or refund in full.
- Collect payment or a deposit at registration. Set a seat cap.

### Parked (remove from main nav and homepage, keep pages live for search, handle enquiries by quote)
GenAI deployment, large data warehousing projects, OneGo, Whizzard, Smart Tahfiz, the Data and AI training tracks. Keep Hikmah Tech (tanyalahustaz.com) as a single "also built" proof line, not a main offer.

### Second case study: FMCG manufacturer (anonymized)
- Client: anonymized. Refer to only as "a multinational FMCG manufacturer" — no product category, no name, no internal system name (never "Smart Data Engine" or any other prior-company product name; describe the system generically, e.g. "an automated data consolidation engine").
- No attribution to the founder's prior company appears anywhere on this page. Do not add any card, sentence, or note about who built the system or when — the owner has explicitly decided against any such trace.
- Facts to use, verbatim, no invented numbers beyond these:
  - Consolidated 20+ sources (sales and inventory data).
  - Before: about an hour a day spent manually consolidating sources.
  - After: as soon as reports arrive (email or other delivery methods), they are ingested, consolidated, cross-referenced, and calculated into action metrics. Data cleaned within seconds gives real-time visibility across hundreds of sales outlets. This qualitative "within seconds" framing is owner-approved for this case study specifically — it is not the same as a precise headline figure; Iman's specific "5 seconds" result stays reserved for Iman's case only and must not be used here.
  - What this unlocked (analyzable within seconds): detailed sales measures by chain, product groupings, and sales reps; achievement against daily targets (also by granular sections); automated forecasts; inventory position; out-of-stock alerts; inventory location (warehouse vs. in transit), including an auto-updated ETA for when in-transit stock arrives.
- No real client photos/screenshots exist or may be used (confidential client, and this predates Mindhive so no such assets exist). The "Under the Hood" section's Sales Visibility and Inventory Visibility cards use illustrative mock dashboards built natively in HTML/CSS/SVG (`.mock-dashboard`, `.mock-stat`, `.mock-chart`, `.mock-table`) with two generic, non-identifying stock-style images (`grocery.jpg`, `tissue.jpg` — a shopping-cart logo and a tissue-box photo, neither naming a real brand) standing in for a chain logo and a product photo, plus illustrative numeric figures (stat tiles, and three Month/Quarter/Half-Year product tables). None of this is real client data. Every mock dashboard is labeled "Illustrative mockup — not actual figures."
- Page must include a visible confidentiality line ("Client name withheld for confidentiality"), not just a code comment.
- Nav: see "Top nav structure" below — this page is reached from the Spreadsheet Automation dropdown and from a line "Read the FMCG automation case study" directly under the existing "Read the Iman Publication case study" line in the homepage's Spreadsheet Automation Sprint card. Footer is untouched (lists itself only, same as every other page lists itself in its own footer).
- Page lives at `/fmcg-case-study/`.

## Website state (as of 29 Nov 2026 — historical, superseded by the Dec 2026 pivot above)

Kept for history; the homepage, nav and footer described here were the pre-pivot state and no longer match the live site after the Sales Map pivot.
Observed from the live site; check against the repo, since this was read from the public pages only.
- Pages: index.html, training.html, excel-training.html, data-training.html, ai-training.html. The old .html Excel page is a noindex redirect to /excel-training/.
- Homepage nav: Services, Training, Products, Why Us, Contact. Hero is generic ("Practical Data & AI for businesses ready to move").
- No prices anywhere. HRD Corp Claimable badges are repeated, but the claim process has little detail; the copy says claims go through a registered training partner.
- Contact uses a Gmail address. Client logos appear twice and the second set has no alt text.
- The "Book a Free Consultation" buttons showed no link when read. Verify they work.
- WhatsApp is the main CTA (wa.me/60166078728 with a prefilled message).

## Tasks, in order

**Phase 1 (do first)**
1. Verify the "Book a Free Consultation" buttons work; fix if not.
2. Rewrite the homepage hero (Iman headline, two CTAs: "Request a training quote" and "Book an Automation Sprint").
3. Replace the services and products sections with two offer cards (scope, CTA — no price).
4. No prices on the site. Every offer, including HRD Corp training, shows "Request a quote" only.
5. Replace the Gmail address with an address on the company domain (ask the owner for it; do not invent one).
6. Remove the duplicate logo set; add alt text to logos.
7. Update the nav to: Training, Automation Sprint, Case Study, Contact.

**Phase 2**
8. New page: Spreadsheet Automation Sprint (scope block above, extras — no price).
9. New page: Iman case study (problem, what they tried, what fixed it, result, quote).
10. New page: open cohorts (dates, seats, rules above — no price).
11. Bundle section (no price).
12. HRD Corp explainer: "what happens after you request a quote", step by step, accurate to the owner's registration status.
13. Update links from old .html redirect URLs to final URLs.
14. Update footer, title and meta (final wording after the SEO audit).

**Phase 3**
15. Apply the owner's SEO audit findings (not yet received).
16. Write the WhatsApp prefill messages: one for training quotes (ask for number of people), one for the Sprint (ask for number of files and time the report takes).

## Writing rules

- Never invent numbers, clients, testimonials, dates or results. If a fact is missing, leave a clearly marked placeholder like `[CONFIRM: ...]` and list it for the owner.
- The "5 seconds" figure must be defined precisely before it is published (whole workload, or a specific report refresh). Until then, do not state it as a general promise. Present it only as Iman's case-study result.
- Do not promise the Iman result for the RM4,999 Sprint, which is a smaller job.
- Get Iman's permission before naming them or using the figure. The named testimonial on the site is from "IMAN Media Group"; confirm it is the same client as Iman Publication.
- Plain language for the Sprint (outcome first), not "data warehousing". Reserve "data warehouse" for the bigger follow-on project.
- Training and Sprint have different buyers: HR or L&D (training) and finance, operations or owner (Sprint). One message covers both.
- Default language is English. Provide Malay versions of social posts and headline copy when asked.
- Stats on the site (10+ organisations trained, 100% recommended, 95% rated 4–5 stars) need a sample size or method line before more weight is put on them.

## Open items (ask the owner)

### From the Sales Map pivot (Dec 2026)
- Booking link (`BOOKING_URL`) — currently reuses the existing Cal.com consultation calendar in `script.js` as a placeholder.
- Prices for Map, Build and Run (or confirm "shared on the booking call").
- IMAN Publication's confirmation of the 90% and RM80k figures, and that "IMAN Media Group" (named testimonial) is the same client as "IMAN Publication" (case study).
- Confirm the Method wording (homepage "How we make the numbers trustworthy" section) and the Sales Map FAQ answers.
- Day-by-day outline of the Map week, for `/sales-map/`.

### Carried over
- Are open cohorts in person (KL or Selangor) or online, and what is the seat cap and first date?
- Can cohort seats be claimed through HRD Corp, or are cohorts self-pay only? Until confirmed, label cohorts "self-pay" and send claim enquiries to the quote route.
- Is there a RM3,000 per person open-cohort price for the 3-day programme, or single-day cohorts only?
- Final SEO audit results.
- Monthly support retainer price (not set).

## Channels (context for copy)

Facebook is the only channel with real reach (about 8.5k followers, on a personal profile; a Facebook Page is planned). LinkedIn (company page and the founder's personal profile) is for buyer trust. Threads is low priority (repurpose only). WhatsApp Business closes sales. Success metric for the first 90 days: qualified WhatsApp enquiries per week.
