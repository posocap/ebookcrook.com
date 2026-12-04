# ebookcrook.com — v1 front-end DRAFT (static)

Dec 3, 2026. **Not deployed, not pushed.** Ason sees this draft first; the
real v1 (Supabase backend, logins, email backend, commerce) comes after.

## Backend direction (Ason, Dec 3 evening — do NOT rebuild for it yet)

- **Supabase**, same pattern as peikoff.net: Supabase Auth with **FOUR
  providers (Ason, Dec 3 evening — not three): email/password, Google,
  Microsoft, GitHub** (Ason doesn't like Google much — the non-Google options
  matter; sign-in must offer all four). **Project created Dec 3 evening: org "Third Renaissance Books" (Free), project "ebookcrook", ref `ecbqbvicfamkiahapguk`, https://ecbqbvicfamkiahapguk.supabase.co, Healthy, us-east-2, Nano, Data API enabled. Dashboard: https://supabase.com/dashboard/project/ecbqbvicfamkiahapguk. AUTH STATUS Dec 3 ~19:20 CT: email, GitHub, Microsoft ENABLED; Google BLOCKED (peikoff.net Supabase project isn't in this account — waiting on Ason for the account / Client ID + Cloud Console callback). Do NOT show Google as a working sign-in option until it lands.** Auth/data layer builds on this project after Ason sees the draft.
- A D1 database named `ebookcrook` was created Dec 3 evening (uuid
  `b1ec0836-fdce-4e09-92ed-ed76f8643264`, verified live, 0 tables) — **HOLD:
  do NOT wire auth or data to D1**; Supabase is now the backend direction.
- This draft stays static as scoped: signup form submits nowhere yet,
  author form posts nowhere yet. Brief's Tech section already updated.

## Files

- `wrangler.toml` — Worker name `ebookcrook-com`, `main = src/index.js`,
  `compatibility_date = 2026-12-03`. D1 binding commented out until the
  ebookcrook D1 database exists.
- `src/index.js` — single self-contained Worker (no assets, no external
  requests, system fonts only). Reuses the v0 coming-soon Worker's palette,
  voice, footer legal line, and apex-301-to-www behavior.

## Routes (all return 200; unknown paths get a styled 404)

| Route | Page |
|---|---|
| `/` | Home — hero, Today's Heist grid, genre tiles, Join the Crew signup, author strip |
| `/heist` | Today's Heist — all 17 deals; Free / $0.99 / Under $2.99 + genre filters, price-verified timestamps, hide-content filter |
| `/free` | The Loot — free shelf + $0.99 shelf |
| `/browse` | Browse by genre (8 genres, counts + per-genre sections) |
| `/book/<slug>` | Book page — cover placeholder, author, blurb, reviews, prices by retailer, "Steal it" |
| `/authors` | For Authors — all 22 offerings, pricing TBD everywhere, "Break in" submit form |
| `/about` | How it works for readers and authors, legality note |

## Data rules enforced in the draft

- **4 real launch titles, real info only:** Post-socialist Capitalism
  ($2.99 promo, AuthorsXP deal ends Dec 11, 2026 — no invented list price
  or review count); Ninety-Three (FREE with email signup, links to
  3rdren.com); Calumet K and Monna Vanna (reprints, "Price coming soon",
  no price shown). Amazon links are Amazon *search* links for the title —
  no product URL invented. Apple/Kobo/B&N show "link coming soon".
- **13 sample deals, all marked SAMPLE** on the card and on the book page
  (invented titles/authors, $0.99/FREE prices with strikethrough list
  prices, Save % badges, review counts, Quick View blurbs, content ratings).
- **No ebookcrook price invented anywhere** — every offering on /authors
  is marked PRICING: TBD (24 TBD mentions).

## Signup (front-end only)

- Inline "Join the crew" form on Home + Lit Hub-style modal overlay
  (dimmed backdrop, email field, genre checkboxes, close X, auto-opens
  after ~8s on Home only, same pattern as 3rdren.com).
- Submits nowhere yet: on submit it shows "You're in the crew — the
  first Heist lands tomorrow morning." plus a draft note that the
  D1/email backend lands in v1 proper. The "Break in" author form on
  /authors likewise posts nowhere yet and says so on the page.

## What this draft does NOT do (v1 proper)

Logins/accounts (Supabase Auth: Google + GitHub + email, same pattern as
peikoff.net — planned once the project ref lands), Supabase data layer,
daily-email sending, author payments/commerce, wishlist persistence, real
retailer price verification, giveaways, merch shop, audiobook deals,
direct-download delivery. The D1 database `ebookcrook` exists but is on
HOLD — do not wire anything to it. Backup: no generic D1→BigQuery backup
exists (must be added explicitly); revisit backup for Supabase once the
project lands. The /authors page *lists* all 22 offerings; most are not
functional yet.

## Test

```sh
node --check src/index.js
node /tmp/v1-test.mjs   # harness: 16 route checks (status + key strings)
```

Result Dec 3: syntax OK, ALL PASS (16/16 routes; 17 deal cards on /heist;
HSTS on every 200/404; apex 301 to www; no strikethrough list price on
any real book page). Wrangler was not used (not installed) — the harness
imports the Worker module directly in Node 24 and calls its fetch handler.

## Deploy (only on Ason's approval)

Push to `posocap/ebookcrook.com` (Worker name already `ebookcrook-com`),
`wrangler deploy`, add routes `ebookcrook.com/*` and
`www.ebookcrook.com/*`. This folder is `worker-v1/` — do not confuse with
`worker/` (the v0 coming-soon source already deployed to main).
