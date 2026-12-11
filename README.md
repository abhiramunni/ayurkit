# AyurKit — Everyday Ayurveda, Made Simple

Find your dosha, follow one simple daily routine, and keep twelve home remedies at hand. No account, no cloud, no audience — everything stays on your device.

**Live:** https://abhiramunni.github.io/ayurkit/

## What it does

- **Find your dosha** — a 9-question quiz about your body and habits, scored into Vata (air), Pitta (fire) and Kapha (earth). The result drives the rest of the app: a three-arc balance wheel, per-dosha bars, and a "what suits you" link to the food guide. Retaking replaces the old result.
- **Eat for your dosha** — a balance wheel from your quiz result plus three food cards (favour / go easy on) for Vata, Pitta and Kapha.
- **Today's routine (Dinacharya)** — ten small steps on a sunrise-to-sleep timeline, 5:30 AM to 10 PM, with a progress ring, a "next step" line and a "now" marker based on the time of day. Ticks reset every morning.
- **Twelve home remedies** — golden milk, ginger tea, ajwain water, tulsi tea, CCF tea, sesame-oil massage, nasya, lemon-honey water, tulsi steam, triphala, nutmeg milk and coriander water. Each has exact measures, steps and a caution, in a detail sheet. Search by problem, filter by dosha, star the ones you use.
- **Sleep & digestion log** — log last night's hours (stepper) and this morning's digestion (Light / Okay / Heavy). One entry per day; saving again updates it. A 6-night chart with a 7.5-hour target line, a per-day list, and a plain-words verdict.
- **December season card** — Hemanta (early winter) guidance: warm cooked food, sesame oil, early dinner. Noted against the 11th World Ayurveda Congress opening in Bhubaneswar this week.
- **Six plain-language guides** — doshas in one minute, agni (digestion), warm water, abhyanga, eating with the seasons, and when to see a doctor.
- **Settings** — copy a plain-text summary, remove sample data (your own entries survive), two-tap erase-all.

Seeded with a completed Vata-dominant quiz (5/2/2), 4 of 10 routine steps done today, and 6 mornings of sleep/digestion (7.1 h average, 4 of 6 mornings light) so every feature is visible on first open; remove the samples in one tap.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/gold/terracotta), Fraunces + Inter, cinematic intro animation with tap-to-skip (quick version on return visits), 3-step onboarding tour, Ken Burns photography, and inline SVG icons only — no emoji.

## Privacy

LocalStorage only. There is no account, no server, and no sync. Clearing this browser's data erases the log, so copy your summary out if it matters to you.

## Health note

Ayurveda is a traditional system of wellness. Nothing here is medical advice, a diagnosis, or a treatment. Home remedies are for everyday, minor complaints only. If you are ill, pregnant, on medication, or a symptom persists, see a qualified doctor or Ayurvedic practitioner.

## Tech

Single self-contained `index.html` (no backend, no build step). Photos are AI-generated warm-editorial images embedded as local files. Tested headless with jsdom — see `qa-test.js`.

## QA

- 73/73 headless jsdom assertions pass; `node --check` clean; zero uncaught JS errors.
- 2 real bugs found & fixed pre-publish: a `dominant()` helper lost in an edit (broke every render after the quiz), and a scroll fallback that re-threw in jsdom — replaced with a guarded scroll helper.
Verified live: https://abhiramunni.github.io/ayurkit/ renders (intro, hero, Vata result, routine 4 of 10, both photos).
