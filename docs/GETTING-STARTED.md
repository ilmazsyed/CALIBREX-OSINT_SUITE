# Calibrex Quickstart — Your first hour

*A getting-started guide for new users.*

Calibrex Intelligence Studio watches world events from public sources and helps you
verify and report them. This takes you from your first sign-in to your first
dispatch — no prior training needed.

## Six steps

1. **Request access, then wait for activation.** On the sign-in page choose
   *Request access* and enter your details. Your account starts as **pending**;
   an administrator has to approve you. Until then you'll see an
   "awaiting activation" screen with a contact. Once approved, sign in normally.

2. **Start on Command.** Command is your home screen: a composite risk index and
   a live band for every monitor. Use the **Global / India / World** toggle to
   re-scope the whole picture, and fire a **Rapid Brief** straight from the top
   when something needs writing up.

3. **Work the Watch boards.** The **Watch** strip links every live board —
   Security, Markets, Business, Government, Politics, Signals, Earth, Conflict and
   Maritime. Markers are events, grouped by place and coloured by severity
   (critical / high / low). Feeds refresh every five minutes; new items are marked
   **NEW**. Click any item, then **Read** for the full article and
   **Visual intel** for its photos, video and satellite views.

4. **Research, verify and pivot.** Open **Intelligence Research** and search any
   place, group, vessel or event. Click **Verify** to see how widely it's
   confirmed — three or more independent outlets means corroborated. Take a
   domain, IP, email or name into **Link Analysis** to map connected
   infrastructure, and screen names in **Sanctions Screening**. **Pin** the
   reports you want to keep.

5. **Organise, then compile.** In the **Workbench**, add items — plus threats
   from the map — into a **Case**; Cases keep your notes and sources together and
   can export a court-ready evidence report with SHA-256 integrity hashes. In
   **Reports**, pinned reports become an editable, fully sourced draft you can
   audit, export and archive. Rapid Briefs land in **Briefs**.

6. **Set alerts and secure your account.** In **Watchlists**, add the terms you
   track — Calibrex checks every new report against them and alerts you from the
   bell in the header. In **Settings → Alert Delivery**, push high-severity alerts
   to Telegram or a webhook (optionally geofenced). Also in Settings: connect your
   own AI, edit your profile, and turn on **two-factor sign-in**.

## Read the intelligence correctly

Every record is an observation from a source or sensor, not automatically a confirmed event.

- **Source health:** distinguish live, cached, degraded and failed feeds. A cached result is not a fresh update; a failed feed is not evidence that an event did not happen.
- **Severity:** use Critical / High / Medium / Low to prioritise review. Severity is a triage label, not an attribution or probability score.
- **Convergence:** multiple streams reporting around one place can help prioritise research. Check whether the sources are independent, whether they refer to the same underlying event, and whether timestamps and locations match.
- **Corroboration:** open the source material, compare publication times and original reporting, and avoid counting syndicated copies as independent confirmation.
- **Social chatter:** treat posts, replies and inferred patterns as leads. Do not infer identity, coordination or intent from similarity or volume alone.
- **Evidence capture:** pin the original URL, record what was observed and when, keep analyst inference separate from source claims, and note what remains unknown.

## Atlas maps: practical controls

- **India · Full map** frames the entire country, including Jammu & Kashmir and Ladakh, for a national overview. Use layer toggles to isolate conflict, convergence, outages, maritime, aircraft, fires and natural events.
- **Near me** uses your device location only after you grant permission. It is optional; you can use the India view without location access.
- **Layer counts** are collected records, not necessarily unique incidents. A single event can appear in more than one stream.
- **Select a marker** to inspect its source, location, time and available details. Add it to a case, open the source, or start an investigation.
- **Infrastructure and assets** are separate overlays. Toggle them only when relevant to avoid clutter.
- **Weather radar** is a contextual layer, not proof of a security incident.

### Saved map views and time windows

- Choose a time window (6 hours, 24 hours, 3 days, 7 days or all available) to narrow dated map observations. Records without a timestamp remain visible; do not interpret them as recent.
- Save the current map centre and zoom as a named view. Saved views are synchronised to your signed-in operator account when the server is reachable, with a browser-local fallback when it is not. They are not shared with other members of a corporate workspace. If the account sync indicator says “Saved on this device only”, the latest changes have not reached the server.
- Reopen a saved view from the Saved views selector. Remove an obsolete view using its name in the saved-view list.
- The time filter affects the visible map layers, attention queue and displayed counts; it does not delete or modify collected records.

### Link-analysis graph controls

- Use **Find entity in graph** to visually emphasise matching node labels or types. Non-matching nodes are dimmed, not deleted.
- Choose Organic, Hierarchical, Circular, Grid or Centrality layout to reorganise the graph.
- **Lock layout** prevents automatic re-layout when new pivots are added; use Fit graph to bring the current network into view.
- These controls change the visual presentation only. They do not establish that two entities are the same person or that a relationship is causal.

## A repeatable analyst workflow

1. **Triage:** scan Command and the Atlas attention queue. Note the update time and source health.
2. **Scope:** choose India or global framing, then enable only the layers relevant to the question.
3. **Inspect:** open the highest-priority markers and read the underlying source, not just the map label.
4. **Corroborate:** compare independent sources, time windows, geography and primary documents. Record contradictions.
5. **Investigate:** pivot entities and infrastructure, review public chatter as unverified leads, and keep claims separate from inference.
6. **Capture:** add material to a case with source URL, timestamp, analyst note and confidence rationale.
7. **Act:** create a brief, set a watchlist or alert, and assign a human follow-up.

## Every screen at a glance

| Screen | What it does |
|---|---|
| Command | Composite risk index + a band per monitor, scoped Global / India / World. |
| Security Dashboard | Live map, wire feed and headline counts, with hazard overlays. |
| Earth Watch | NASA natural-event and disaster overlays on a map. |
| Conflict Watch | Conflict hotspots aggregated from the live wires. |
| Maritime | Shipping incidents plus the OFAC sanctioned-vessel registry. |
| Markets & Reserves | Global markets, yield curve and the crisis/stress engine. |
| Signals | Aircraft map, space weather and attention; aircraft watches. |
| Visual Intel | All photos, video and satellite imagery in one gallery. |
| Research | Live news search, verification and pinning. |
| Link Analysis | Pivot a domain / IP / email / name into connected infrastructure. |
| Sanctions Screening | Screen names and vessels against the OFAC lists. |
| Social Footprint | Gated username footprint across public profile sites. |
| Workbench | Search, timeline and organise findings into Cases; evidence export. |
| Briefs & Reports | Rapid Briefs and compiled, audited, sourced briefs. |
| Watchlists | Track terms and get in-app and pushed alerts. |
| Trends | Daily volume by topic, severity and place. |
| OSINT Tools | A curated toolkit plus built-in domain/IP recon. |
| Subject Lookup | Gated phone/username lookups (only if your provider enables it). |
| Settings | AI, profile, two-factor, text size and alert preferences. |

## Optional: connect your own AI

In **Settings → AI Connection** you can link your own Claude, ChatGPT or Gemini
account. AI buttons then appear to draft reports, summarise searches and explain
verification — always from the sources on your screen. It's optional, and
Calibrex works fully without it.

## Tips

- **Treat leads as leads.** Social posts are flagged unverified, and images can be old or recycled. Confirm before you publish.
- **Use Read, not just the headline.** The full article opens inside Calibrex.
- **Gated tools need an agreement.** Social Footprint is off until an admin enables it, and each use is logged.
- **Comfortable text is on** by default (Settings → Display); turn on larger text there too.
- **Works on your phone** — a bottom nav bar gives you Home, Research, Watch and Report; swipe left/right to move between screens.
- **Install it as an app** — from Settings, add Calibrex to your home screen for a full-screen PWA that updates itself.
