# Calibrex Intelligence Studio

A live open-source intelligence web app: threat map, intelligence wires,
news research with corroboration checks, report building, dispatch, and
account management, watchlists with alerts, and daily trends. Every feed is
pulled from the web by the server. AI is optional: each user can connect
their own Claude, ChatGPT or Gemini account.

## Commercial readiness and pilot controls

- [Commercial release gates](docs/COMMERCIAL_READINESS.md)
- [Intelligence operations and enterprise acceptance baseline](docs/INTELLIGENCE_OPERATIONS_BASELINE.md)
- [Product packaging and scope](docs/PRODUCT_PACKAGING.md)
- [Security and privacy overview](docs/SECURITY_PRIVACY_OVERVIEW.md)
- [Customer pilot playbook](docs/CUSTOMER_PILOT_PLAYBOOK.md)
- [Support and service policy draft](docs/SUPPORT_AND_SERVICE_POLICY.md)

The admin workspace includes a commercial operations summary for account plans, trial lifecycle and pending licence requests. Its HTTP counters are process-local diagnostics, not billable usage metering. Billing remains manually administered; no payment gateway or automated invoice reconciliation is represented as implemented. Corporate workspaces now support shared investigations, evidence ledgers and entity registers with role-based access. This is an initial release candidate, not a completed enterprise tenancy certification; complete staging isolation, concurrency, offboarding, export/deletion and ownership-transfer tests before general availability.

## Collection cadence and freshness

- **Direct RSS / public social sources:** polled on a one-minute schedule by default (`DIRECT_REFRESH_MS` can increase this interval, but cannot lower it below 60 seconds). A source may publish later, throttle requests, or be temporarily unavailable; one-minute polling is not a guarantee that every event appears within one minute.
- **Provider/API enrichment and rotating keyword searches:** run on a five-minute cycle by default. Individual providers may impose their own latency, quotas and outages.
- **Per-source health:** the server retains each source's last successful state and timestamp so stale data can be distinguished from a fresh refresh. Failed pulls preserve last-good items rather than blanking the intelligence picture.

## What it pulls (direct sources polled every minute; API enrichment every 5 minutes)

| Group | Sources |
|---|---|
| Google News wires | 6 searches: SATP, FATF/FATP, Regional, Power Axis, Cyber, Kinetic |
| International news | BBC World, Al Jazeera, DW, France 24 |
| Indian news | India Today OSINT team (via a Google News search of indiatoday.in), The Hindu, Times of India, Hindustan Times, NDTV, The Indian Express, ThePrint, Greater Kashmir, PIB (Government of India releases) |
| South Asia | Dawn (Pakistan); SATP (South Asia Terrorism Portal) via its YouTube channel, its website through Google News, and reports citing SATP data; South Asian Voices (Stimson) |
| Defence & military | IDRW, Livefist Defence, ThePrint Defence, Naval News, Breaking Defense, The War Zone, Defense News, and an ORBAT / force-deployment news search |
| OSINT & analysis | Bellingcat, International Crisis Group, Long War Journal, War on the Rocks, The Diplomat, ACLED, CTC Sentinel (West Point), Jamestown Foundation |
| Cyber | CISA advisories, BleepingComputer, The Hacker News, The Record |
| OSINT social accounts | Bluesky: Bellingcat, Eliot Higgins, GeoConfirmed, OSINTtechnical, Damien Symon (satellite imagery, South Asia), Jaidev Jamwal (PLA order of battle), Institute for the Study of War, Rob Lee, Shashank Joshi; Telegram: OSINTdefender, osintlive (mirror of OSINT X accounts) |
| Hazards | USGS real-time earthquakes, GDACS disaster alerts |

Admins can switch any source off and add their own (RSS/Atom feeds, news searches such as `site:example.com`, public
Telegram channels, Bluesky or Mastodon accounts) under **User Management →
Sources**, with a live health check per source. X (Twitter) has no free feed;
a paid X-to-RSS service's address can be added as an RSS source.

Social posts are labelled "SOCIAL · UNVERIFIED" and never raise alerts on
their own. Headlines are rated by keyword, sorted into wires, and placed on
the map from the places they mention (built-in gazetteer, including Indian
states and districts). Research runs live Google News searches. **Verify**
counts how many independent outlets carry a matching story in the last 3
days (3+ = corroborated).

## Reading full articles

- **Read** (feed, research results, threat wire, alerts, watchlist matches)
  opens the full story in an in-app reader. The server fetches the page,
  resolves Google News links to the publisher, and extracts the text.
  Paywalled or script-only pages fall back to "Open original".
- After every refresh the server reads the articles behind the most serious
  new reports, adding a summary and placing them on the map when only the
  article body names the location.
- AI answers read up to six full articles behind the sources on screen, and
  the reader can summarise any single article with AI.
- The reader only fetches public web addresses (local and private networks
  are refused) and caches results for 6 hours.

## Chatter, deep-web & Signals

The feed engine gains API providers (each flows into the map, wires,
watchlists, verify and visual intel like any other source) and a new
telemetry screen. All keyless; admins can switch any off in Sources.

- **Reddit chatter** — public subreddits (worldnews, geopolitics, CredibleDefense,
  cybersecurity), flagged unverified social.
- **Ransomware leak sites** — ransomware.live recent victims (clear-web view of
  dark-web leak posts) into the Cyber wire.
- **CISA Known Exploited Vulnerabilities** — CVEs being exploited now.
- **GDELT** — global media firehose filtered to conflict/security themes.
- **Crisis & advisories** (RSS): ReliefWeb (UN OCHA), WHO Disease Outbreak News,
  US State Dept travel advisories.

**Signals** screen (`server/signals.js`, keyless public telemetry — not comms
interception):
- **Aircraft (ADS-B)** — OpenSky transponder positions over South Asia, the Gulf
  and the Middle East, emergency squawks first.
- **Space weather** — NOAA SWPC planetary K-index and alerts (affects GPS/HF radio).
- **Public attention** — most-read English Wikipedia articles yesterday.

Set `DISABLE_SIGNALS=true` to turn the loop off, or `SIGNALS_FIXTURE=path.json`
for testing. Not built: interception of private/cellular/radio communications
(illegal and needs hardware) and Tor/.onion crawling.

## Markets & Reserves

## Markets & Reserves

A quantitative dashboard alongside the news engine. The server pulls free,
keyless data every 10 minutes:

- **Commodities** (Stooq): WTI and Brent crude, gold, silver, natural gas, copper.
- **Forex** (ECB via Frankfurter): USD against INR, EUR, GBP, JPY, CNY, AED, RUB and more.
- **Indices** (Stooq): S&P 500, Nasdaq, Nifty 50, FTSE.
- **Crypto** (CoinGecko): Bitcoin, Ethereum.
- **Reserves** (World Bank): total foreign-exchange and gold reserves by
  country — official annual figures, not live.

Each quote shows the latest value, daily change and a 30-point sparkline.
Data is delayed (not a trading terminal) and some sources may throttle a
cloud server — the dashboard flags any that failed this cycle. Set
`DISABLE_MARKETS=true` to turn the loop off, or `MARKETS_FIXTURE=path.json`
for testing.

Vessel (AIS) tracking is not included: reliable live ship data needs a keyed
API. The OSINT Tools screen links to MarineTraffic and other trackers.

## Visual Intel

## Visual Intel

- **Visual Intel dashboard** (sidebar): every photo and video gathered from
  the last 48 hours of reporting in one grid, filterable by type (photos,
  video, social posts), severity, wire and words, with a full-screen viewer.
  A **Satellite watch** row shows the latest NASA daily pass over each top
  threat location.
- **Visual intel button** on every feed item, threat card, map pin, Threat
  Wire, alert, research result and watchlist match: opens that story's
  collection with two tabs:
  - *Photos & video*: pictures and video from the feed item and from the
    articles themselves (lead image, captioned photos, embedded YouTube/Vimeo,
    Telegram and Bluesky post media).
  - *Satellite*: NASA VIIRS true colour (latest daily pass and 7 days
    earlier), NASA heat/fire detections, and Esri high-resolution reference
    imagery of the area, plus links to NASA Worldview, FIRMS, Sentinel Hub EO
    Browser, Zoom Earth and Google Maps satellite.
- Where it comes from: RSS media tags and inline images, Telegram channel
  previews, Bluesky's public API (which, unlike its RSS, includes images),
  YouTube feeds, and the article pages read by the server.
- Limits: satellite imagery is free daily imagery (about 375 m per pixel),
  good for smoke, fires, floods and burn scars but not for vehicles or
  buildings; the high-resolution layer is archival, not current. Map points
  are the centre of the named place, not the exact incident. Images come
  through the server's media proxy (public addresses only, images only).

## OSINT Tools & Infrastructure Recon

- **Tool directory** (OSINT Tools screen): a curated toolkit distilled from
  awesome-osint, the OSINT Framework and awesome-osint-repos, grouped by what
  you start with (domain, IP, email, username, phone, maps/satellite, images,
  companies, crypto, and directories/automation). Sites open in a new tab and
  carry your search term where they support it; command-line tools are marked
  as GitHub projects to run on your own machine.
- **Infrastructure Recon** (built in, no key, no external worker): enter a
  domain or IP tied to a threat actor's site and Calibrex gathers, from public
  sources, in one view:
  - subdomains from Certificate Transparency (crt.sh)
  - DNS records (A, AAAA, MX, NS, TXT via DNS-over-HTTPS)
  - domain registration (RDAP): registrar, dates, status, registrant org
  - hosting / IP ownership (RDAP): network, organisation, country, abuse contact
  - reputation flags (abuse.ch URLhaus)
  - Wayback Machine snapshot, plus one-click links to VirusTotal, Shodan,
    urlscan.io, AbuseIPDB, GreyNoise and more.
  It looks up **infrastructure, not people**: emails, usernames and phone
  numbers are rejected. Sources can be incomplete or rate-limited; the panel
  says so and links out to confirm.

## Subject Lookup (Phase 3, OFF by default)

Investigating individuals carries legal duties (in India, the DPDP Act 2023),
so this is disabled for everyone until the admin turns it on, and it is built
to stay on the safe side of the line:

- **Off by default.** Admin switches it on globally, then grants it per user
  in User Management. Non-granted users see a locked screen.
- **Usage agreement on every lookup.** A granted user must read and accept the
  Acceptable Use Agreement for each search — the tick resets after every one —
  and cannot proceed until they do. Each acceptance is recorded (who, the
  agreement version, and a timestamp) in the audit log.
- **Editable agreement.** The admin edits the agreement text in User
  Management (paste your lawyer's wording). Editing it changes its version, so
  everyone must accept the new text on their next lookup.
- **Purpose + audit.** Every search requires a stated purpose and optional
  case reference, and is written to an immutable audit log the admin can view.
- **Daily limit** per user (default 25).
- **Phone lookup:** offline metadata only — country, line type, validity —
  plus search links. No owner name, no private data.
- **Username lookup:** builds candidate profile URLs across ~25 platforms for
  the analyst to open and verify. Calibrex does **not** mass-query sites, and
  every result is labelled an unverified lead, not an identification.
- Deliberately excluded: owner identification, breach passwords, and
  Google-account mapping.

Consult a lawyer on your DPDP basis and customer agreement before enabling it.

## Watchlists, alerts and trends

## Watchlists, alerts and trends

## Watchlists, alerts and trends

- **Watchlists**: each user saves up to 25 terms (names, places, groups,
  vessels). New reports that match raise an in-app alert (bell in the
  header) and on the Watchlists screen. (Email digests are built in but
  switched off; they only appear if `RESEND_API_KEY` and `EMAIL_FROM` are
  ever set.)
- **Trends**: daily report counts per wire, severity and place, kept for 90
  days. History builds up from the day you deploy.
- **Custom feeds**: admins add any RSS/Atom feed in User Management, test
  it, and choose which wire it feeds (or let keywords decide).

## Optional AI

Admins can switch AI on or off for everyone (User Management). When on,
each user connects their own account in **Settings → AI Connection**:

1. Choose Claude, ChatGPT or Gemini.
2. Click **Connect**. The recommended path signs in through OpenRouter
   (one login for all three; no key to copy). Alternatively paste an API key
   from Anthropic, OpenAI or Google, with step-by-step links shown.
3. Pick a model and click **Test connection**.

AI buttons then appear in Research (summarise), Verify (explain), Report
Generator (draft), Threat Wire (situation summary) and Rapid Brief. The AI
only sees the sources on screen and cites them as [1], [2]. Keys are
encrypted at rest (`AI_ENCRYPTION_KEY`) and never sent to the browser. Set
`PUBLIC_URL` to your Render address so the OpenRouter sign-in returns to
the right place.

## Accounts

- New operators request access on the sign-in page; accounts start as
  **pending** until an admin activates them.
- Admins can **Activate**, **Suspend**, **Reactivate**, reset passwords,
  grant admin, and delete accounts in **User Management**.
- Suspended users see "Suspended by Calibrex. Contact your provider for
  re-access." with the provider contact you set.
- The first admin is created from the `ADMIN_EMAIL` / `ADMIN_PASSWORD`
  environment variables on first start.

## Deploy on Render

1. Push this repository to GitHub.
2. In Render: **New → Blueprint**, pick the repository. Render reads
   `render.yaml` and creates the web service (Starter plan) with a **1 GB
   persistent disk** mounted at `/var/data`.
3. Enter `ADMIN_EMAIL` and `ADMIN_PASSWORD` (8+ characters) when prompted.
   Leave `PUBLIC_URL` blank for now.
4. When the deploy finishes, copy the service address (e.g.
   `https://calibrex-osint-studio.onrender.com`) into the `PUBLIC_URL`
   environment variable and save; it redeploys.
5. Open the service URL and sign in with your `ADMIN_EMAIL` / `ADMIN_PASSWORD`.
   Every push to `main` redeploys automatically.

### Storage: disk vs. database

- **Default (this Blueprint): a persistent disk.** Accounts, reports,
  settings and the audit log are kept in a JSON file store on the disk at
  `/var/data`. It survives restarts and deploys and never expires. A disk
  needs a paid instance (Starter), pins the service to one instance, and the
  service does not sleep.
- **Prefer managed Postgres?** Remove the `disk:` block and `DATA_DIR` from
  `render.yaml`, set the plan to `free`, and uncomment the database block plus
  the `DATABASE_URL` env var at the bottom of the file. The app uses Postgres
  whenever `DATABASE_URL` is set and the disk-backed file store otherwise.
  (Render's free Postgres expires after 30 days; upgrade it before then.)

Notes:
- Back up the data occasionally: use **User Management → Backup & restore →
  Download backup** (one click, no shell needed). It downloads the whole
  dataset as one JSON file. Restore the same way. Keep backups private — the
  file contains password hashes and encrypted AI keys.
- To reset the admin password: set `ADMIN_PASSWORD_RESET=true` with a new
  `ADMIN_PASSWORD`, redeploy, then remove `ADMIN_PASSWORD_RESET`.

## Run locally

```
npm install
ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=changeme123 npm run dev
```

Opens the client on http://localhost:5173 with the API on :3000. Without
`DATABASE_URL`, data is stored in `./data/db.json`.

```
npm test          # feeds, sources, article reader, watchlists, trends, AI prompts
npm run typecheck
npm run build && npm start
```

## Repository layout

- `server/` Express API: accounts, admin, feeds engine (`feeds.js`), source
  catalogue (`sources.js`), article reader (`article.js`), visual intel and
  satellite imagery (`visuals.js`), infrastructure recon (`recon.js`),
  gazetteer, subject lookups (`subject.js`, off by default),
  markets & reserves (`markets.js`), API providers (`providers.js`),
  signals telemetry (`signals.js`),
  watchlists and trends (`watch.js`), optional AI (`ai.js`)
- `client/` React + Tailwind + Leaflet web client
- `claude-artifact/` the earlier Claude artifact version (not deployed)


## Geospatial source network

The Earth Watch screen includes a provider registry with operational health, freshness, coverage, attribution and limitations. It distinguishes live collectors from credential-gated integrations, imagery services and reference datasets. See [Geospatial Source Network](docs/GEOSPATIAL_SOURCE_NETWORK.md) and the authenticated `GET /api/geospatial/sources` endpoint. A listed provider is not assumed to be active unless its collector reports a successful refresh.

## Intelligence fusion and investigations

The hardening branch now includes a first structured intelligence layer (`server/intelligence.js`): observation normalisation, review-only social pattern candidates (similar text, shared public URLs and hashtag bursts), candidate event grouping and multi-dimensional alert prioritisation. The Chatter Tracker surfaces these pattern review leads. It also adds a user-scoped Investigations workspace with research objectives, questions, hypotheses, source-linked evidence and analyst notes. APIs: `/api/intelligence/patterns`, `/api/intelligence/event-candidates`, and `/api/investigations`. These are initial foundations, not yet a full graph database, semantic multilingual narrative engine, immutable evidence vault or collaborative case-management system. See `INTELLIGENCE_ARCHITECTURE.md` for semantics and release gates.


### Public social intelligence without new API credentials

The current collection model does not require X API tokens. It uses the public connectors already supported by the application (Bluesky, Telegram public channel previews, Mastodon RSS, existing Reddit search/provider integrations, and configured RSS/search sources). Cross-source pattern signals are review leads only; they do not prove coordination, attribution, automation or truth. The product does not scrape X or bypass platform access controls, and it does not claim comprehensive X coverage.


### Configurable alert rules and investigation revision history

- Alert rules are stored per authenticated user and can be created, edited, enabled/paused and deleted. Rules filter by intelligence category, minimum severity, keyword ANY/ALL logic and an explicit opt-in for unverified social observations.
- The live preview endpoint evaluates enabled rules against the current collection snapshot. Matches are triage candidates, not verified incidents; outbound push/webhook delivery is not implied by rule matching.
- Investigation updates retain up to 100 prior revisions per case with the prior case snapshot, actor user ID, timestamp and evidence/note counts. This is application-level revision history, not tamper-proof/WORM evidence custody or an independent audit ledger.
