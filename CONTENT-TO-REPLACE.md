# Redesign, 27 Dec 2026: read this first

The home page was rebuilt (ivory, espresso and deep rose; Hedvig Letters Serif and Anek Latin, both
self-hosted in `fonts/`). Where older notes below disagree with this section, this section wins.

- **Booking** is one pop-up flow: service, stylist, date and time, details, review. It opens from any
  Book button, and from the `#booking` link. The separate Quick Request form is gone; WhatsApp links remain.
- **Several services in one booking.** The total time decides which starts are offered. The engine still
  stores only the first slot, so a 5-hour bridal booking does not block the next slots for other customers.
- **Nothing is called "booked" until the engine answers 201.** 409 returns the customer to the time step with
  the nearest free times. If the engine is down, she is told it is not booked and offered WhatsApp.
- **The reference** (`YZ-` plus six characters) is the end of the booking's `_id` in the engine.
- **Customer notes are not saved by the engine** (it has no field). The last screen asks her to send them on WhatsApp.
- **Stylists** are in `TEAM` in script.js, with the services each one does. That matching was guessed from
  their job titles. Correct it, and add portraits and experience.
- **Slot capacity is 5 per stylist in the engine**, so one named stylist can be booked five times in the same slot.
  Fix in the engine before a real salon uses it.
- **If staff are added in the dashboard**, the engine starts refusing "Any available stylist" bookings (400).
- **Deposit and cancellation wording** is neutral. Add the salon's real rules.
- `images/*-s.webp` are 600px copies for phones. Replace them along with the full-size files.

## Follow-up pass, same day: crop fix, reviews, contact, motion
- **Fixed a real image-crop bug.** The gallery's last tile ("Sectioning before a cut") was being
  squeezed into a 2.07:1 box from a square photo, cutting off most of it top and bottom. Removed that
  one-off layout rule; it's a plain square tile like the rest now.
- **"What clients say" had no example content**, which reads badly in a sales pitch even though it's
  honest. Added three clearly-labelled **example reviews** (`EXAMPLE_REVIEWS` in script.js, dashed
  border, captioned "Example reviews shown for this demo") so the section isn't empty. They are not
  real client feedback. Once `REVIEWS` has the salon's own (solid border, see the comment above it),
  the example ones should come out.
- **Added a small contact form** inside the Visit section (name + message → opens WhatsApp with that
  text prefilled). No backend; same wa.me pattern the booking flow already uses. The phone, email,
  WhatsApp link and Instagram were already there above it.
- **Added motion**: the hero fades/slides in on load (pure CSS, no JS dependency), and the Feat,
  Bridal, Gallery, Stylists and Reviews cards reveal on scroll via a small IntersectionObserver, with a
  4-second fallback that force-reveals anything still hidden (so a slow or failed observer never hides
  content). All of it is neutralised under `prefers-reduced-motion`, settling straight to the visible
  end state, matching how the rest of the site already handles that.

## Second follow-up: stylist photos and a redesigned testimonial card
- **Stylist cards (`TEAM` in script.js) now accept a photo.** Each entry has an `img` field. All four
  are now filled in (`team-ananya`, `team-divya`, `team-sneha`, `team-meher` — AI-generated
  illustrative portraits, fictional people, plain black T-shirts, 800×1000) and show inside the
  arched mirror shape. Set an entry's `img` back to `null` to fall back to the lettered placeholder.
- **The home hero photo was swapped** for a wider AI-generated shot (`images/hero-working`, 1920×1080,
  a stylist blow-drying a seated client's hair) — also fictional, made alongside the stylist portraits.
  The previous hero photo (`gallery-7`) is still in `images/` if you want it back.
- **Testimonial cards were redesigned**: each now has a circular avatar (photo or a lettered
  placeholder), a 5-star row, and the quote under a decorative quotation mark, instead of plain text.
  `REVIEWS` and `EXAMPLE_REVIEWS` entries take the same optional `img` field (currently `null` on all
  of them) plus `rating` (defaults to 5). **Avatar photo spec: square, ~400×400, head-and-shoulders,
  cropped tight enough to read well at 52px.**
- Both fall back cleanly with no photo, so this never blocks a build — add images whenever they're
  ready.

---

# Replace before sending to a real salon owner

This is a **demo pitch site** for a fictional salon ("Yourz Women's Salon & Spa", Tarnaka, Hyderabad).
Everything below is placeholder and must be swapped for the real salon's details before this is presented as "their" site.

## Identity
- [x] Salon name set to **Yourz** (Women's Salon & Spa) — checked, as of this name no clash with a real salon was found. Confirm your final pick before launch and update everywhere if it changes.
- [ ] Logo mark (currently a simple SVG) → real logo if they have one

### Contact details now point to UnityWebWorks (deliberate, while this is a pitch demo)
The invented salon contact details are gone. Every way of getting in touch now reaches
UnityWebWorks, so anyone who finds this demo and enquires reaches us, not a dead number:

- Area/city: **Tarnaka, Hyderabad** (title, meta description, hero eyebrow, footer)
- Address: Street No. 5, Manikeshnagar Colony, Tarnaka, Hyderabad, Telangana 500017
- Phone / WhatsApp: **+91 77290 69137** (hero, bridal CTA, floating button, visit section,
  and `WHATSAPP_NUMBER` in script.js)
- Email: hello@unitywebworks.com
- Instagram: instagram.com/unitywebworks · Map embed and Maps link: the Tarnaka address

**When this is sold to a real salon, all of the above must be swapped for theirs** — these are
UWW's own details, not the salon's, and leaving them on a client's live site would send that
salon's customers to us. The footer says plainly that it is a demo and that enquiries reach
UnityWebWorks; update that line too at handover.

## Stats bar — fabricated numbers removed, honest ones added back
The hero's original "9+ yrs / 12,000+ happy clients / 14 expert stylists / 4.8★ Google rating" row was fabricated and was removed entirely. A new stats row now sits in the hero, but every number in it is computed from the site's own menu at load time (`SERVICE_CATEGORIES.length`, total service count) or is a fact about the booking rules already in `script.js` (open hours, slot length) — nothing invented, nothing about the business itself (client counts, years open, ratings). Still replace "10–10" / "2 hr" if the dashboard's hours or slot length change; the category/service counts update themselves.

## Images — AI-generated demo photos (as of 2026-12-26), not yet the real salon
Every photo was originally a hotlinked Unsplash stock photo. These have been replaced with 15 **AI-generated** images (`images/`, JPEG + WebP), made to the exact briefs in `IMAGES-NEEDED.md`:
- `hero.jpg` / `about.jpg` — salon interior, a stylist at work
- `bridal-golden-hour` / `bridal-kanjeevaram` / `bridal-minimal-glow` / `bridal-reception` — the 4 bridal looks
- `gallery-1` through `gallery-8` — the 8 original gallery subjects
- `gallery-9-updo` — a bonus 9th gallery photo (an updo in progress), added because none of the original 8 showed that kind of work

**These are illustrative, not real** — not photographs of an actual salon, its staff, or its clients. They are a large step up from generic stock (the style, lighting and subjects were brief-written for this exact site) but they are still not the real Yourz. Before a real client goes live, replace `images/` with genuine photography of their premises, staff and work — ideally with client consent for any before/after or bridal shots.

**Three bonus photos were generated but deliberately not used**: `male-stylist-blowdry`, `male-stylist-haircut`, `male-stylist-haircolor` (also in the delivered set, under `salon-working-photos/` if you kept that folder). The About section and USP row both claim **"Female staff only"** — using male-stylist photos would contradict the page's own words. If the real salon has male stylists, drop that claim first, then those photos become usable.

## Services & pricing (script.js → SERVICE_CATEGORIES)
All service names, durations and "starting at ₹" prices are realistic placeholders based on market research, not this salon's actual price list. Confirm real services and prices with the owner before publishing.

## Stylist names (index.html, "Preferred stylist" dropdown in full booking)
Ananya, Divya, Sneha, Vikram are placeholder names (Meher, a 5th stylist, was removed later — see
"Eighth follow-up" below — so the team grid sits as a clean 4-up row; Sneha now also covers nails).
Replace with real staff names, or remove the dropdown if the salon doesn't want clients picking a
stylist online.

## Reviews — emptied
The `REVIEWS` array in `script.js` is now **empty on purpose** (no fabricated 5-star reviews or ratings). The Reviews section shows an honest "none added yet" placeholder instead. Add real reviews (with permission, e.g. copied from Google/Instagram) as `{ initials, location, text }` entries — never invent fake ones for a real business.

## Booking behavior (by design, no backend)
Both booking flows (Quick Request and Full Appointment Booking) end by opening a pre-filled WhatsApp message to the salon's number — there is no live calendar, no real slot-blocking, and no database. This matches how most Indian salon chains actually operate: a lead form plus a human callback/WhatsApp confirmation, not live booking. If the client later wants true real-time slot booking with staff calendars, that is a separate, bigger build (e.g. integrating a booking engine or building one with n8n + a calendar).

## Booking endpoint — tested live 2026-12-25
`POST booking.unitywebworks.com/api/yourz/bookings` works: the `yourz` tenant exists
("Yourz Salon"), a real booking came back **HTTP 201** and was readable again through
`/bookings/by-phone/`. Field names and the 12h -> 24h time conversion all match what the
engine expects. **Two test bookings (27 Dec, 11:30 am, named "TEST BOOKING - ignore")
are sitting in the dashboard and should be deleted.**

### Hours — the dashboard is now the single source of truth
The booking step asks the engine for the real slots of the chosen date
(`GET /api/yourz/available-slots?date=…`) and renders what comes back, greying out anything
already `full`. **So hours, slot length and capacity are now set in the dashboard only** —
there is nothing to mirror in script.js. The `TIME_SLOTS` list that remains in script.js is
a fallback, shown only when the engine can't be reached (offline, 5xx, blocked), together
with a line telling the visitor the exact slot will be confirmed by message. Keep it roughly
in step with the dashboard so that fallback isn't misleading.

The site advertises **10:00 AM - 10:00 PM** in its Visit section. The engine now agrees —
these were written to the `yourz` business record on 2026-12-26:

| Setting | Value |
| --- | --- |
| Open | `10:00` |
| Close | `22:00` |
| Slot duration | `120` minutes |
| Slot capacity | `5` (left as it was = chairs working at once) |

Verified live the same day: `/api/yourz/available-slots` returns exactly six slots, 10:00 am
through 8:00 pm. Site and engine match.

Owner login for this tenant is **hello@unitywebworks.com** at
`booking.unitywebworks.com/dashboard`. There is no password-reset route in the engine and
passwords are bcrypt-hashed, so a forgotten one has to be replaced in the database, not
recovered.

Also still empty for this tenant: **services and staff**, so the dashboard has no catalogue
to filter bookings by.

Note: four services run longer than one 2-hour slot (balayage 3.5h, smoothening and keratin
3h, bridal 4-5h). The engine books them into a single slot, so the chair is really occupied
past the next slot's start. With capacity 4 that is absorbed in practice, but a salon running
several long services at once would need per-service durations, which the engine does not
have yet.

## Originality note
All service names/prices, bridal look names, stylist names and reviews on this site are original — written for this demo, not copied from any real salon's site, menu or review. Prices were re-set on 2026-12-25 against a printed 2026 price list from a Hyderabad women's salon, so the menu sits at real local market rates (₹30 upper-lip threading up to ₹9,999 bridal package) rather than invented numbers. **Calibrated, not copied:** the reference was used to judge what each kind of service costs in this market. No competitor's service names, menu wording, descriptions, images, package contents or business details were reproduced, and the reference salon is not named anywhere on the site.

The menu covers 10 categories / 58 services. Category coverage was decided by looking at what competing Hyderabad salons actually offer (so nothing obvious is missing), but every service name, duration and line of description here was written from scratch, and prices were set to market level rather than lifted line by line — no competitor's wording, descriptions, images or package contents were copied.

## Third follow-up: a ratings strip and a scrolling highlights ticker
- **Added a stats + ticker section** between the hero and the services list (`STATS` and
  `TICKER` in script.js). `STATS` is four number cards — Google rating, happy clients,
  Justdial rating, bookings completed — all **made-up placeholder figures**, flagged on-page
  ("Example ratings shown for this demo") the same way the example reviews are. Replace them
  with the salon's real numbers once it has public ratings/review counts to show.
- `TICKER` is a plain list of short, true facts already stated elsewhere on the site (hours,
  all-women team, free bridal trial, walk-ins, location) that scrolls continuously left in a
  dark strip, duplicated once in the markup for a seamless loop (the second copy is
  `aria-hidden`). It's decorative motion, not new information, and like the rest of the
  site's animation it goes still under `prefers-reduced-motion` rather than disappearing.

## Fourth follow-up: ticker gap, a wide-screen image crop, services redesign
- **Fixed the ticker's empty gap** on wide screens: it was only duplicated once, so on a
  screen wider than ~1750px the two copies ran out before the strip looped, leaving a
  blank space. `layoutTicker()` in script.js now measures the real row width at runtime and
  duplicates it exactly as many times as needed to fill any screen width, keeping scroll
  speed constant (re-run on resize and once fonts finish loading).
- **Fixed a real crop bug** in "Your first five minutes are a chat": its photo had a flat
  `min-height:440px`, so on a wide monitor the image box became very wide and short,
  cropping away most of the photo's top and bottom. It's now `min-height:clamp(320px,40vw,620px)`,
  which scales with the column instead of staying fixed — looks the same as before at normal
  desktop widths, much less cropped above ~1600px.
- **Redesigned the services section**: the category list and the service list now sit in
  proper card panels (rounded corners, border, background), and the active category gets a
  highlighted background with a left accent bar instead of a plain underline.
- **Service rows no longer "push" in**: switching category used to fade *and* slide rows up
  (translateY). They now just fade in place, so a category switch reads as a plain content
  swap rather than new rows pushing up from below.

## Fifth follow-up: rebranded unisex for a different prospect
- Rebuilt for a **unisex family salon** pitch, not the all-women salon this started as.
  Changed everywhere: `<title>`, meta description, header tagline, hero line, footer, and
  the "A stylist or barber either way" line in "Your first five minutes" (was "Women on
  every chair" / "All our staff are women"). The ticker's "All-women team" became "For men
  and women".
- Added a **Men's grooming** category in `CATS` (script.js): Beard Trim & Shape, Classic
  Shave. Service count on the hero went 58 → 60 — recount and update that string if more
  services are added later.
- Added a 5th `TEAM` member, **Vikram** (Barber & Grooming Specialist, `does:['hair','grooming']`),
  with no photo (`img:null`, same lettered-mirror fallback the other four used before their
  portraits existed). Replace with a real name/photo once the real salon is known.
- Everything else (the other 4 stylists, bridal/saree/makeup content, reviews, gallery
  photos) is unchanged and was not re-checked for unisex fit — it was already gender-neutral
  except where noted above.

## Sixth follow-up: competitor-research pass (Spin Salon, The Blow Studio, Vurve Salon)

Added several sections/features copied in spirit from three competitor sites, all with placeholder
data only (no real images added — those are coming from the client separately):

- **Reviews** (`EXAMPLE_REVIEWS` in script.js) now show a relative time ("3 weeks ago") like a real
  review platform. A 4th example review (men's grooming) was added. Still dashed-border/"example".
- **Stats** (`STATS`) now pair each rating with an example review count ("Google rating · 128
  reviews") — replace both with the salon's real numbers.
- **A second ticker row** (`PRODUCTS` in script.js, `#brandTrack` in index.html) scrolls generic
  product-category labels ("Professional hair colour", "Organic skin treatments" etc.) — these are
  NOT real brand names, just placeholders. Swap for the salon's actual product brands once confirmed,
  or remove the row if they don't want to advertise suppliers.
- **Highlight ticker icons**: `TICKER` items are now `[iconKey, text]` pairs rendered with small
  inline SVGs (`TICK_ICONS`/`tickIcon()`), not just text.
- **"Why clients keep coming back"** section (`#whyH`/`.whyGrid`): a 3-up promise triptych (Looks
  right / Feels right / Priced right). Pure copy, no new content needed.
- **Gift card section** (`#gift`): a CSS-only gift card visual plus a WhatsApp CTA ("Ask about a
  gift card"). No real purchase flow — explicitly marked as a sample feature.
- **Blog teaser** (`#blog`): three example post titles with non-functional "Read more — blog coming
  soon" links. Replace with real posts once there's a live blog.
- **Two new named services**: "Nanoplastia Smoothening" (treatments) and "Gold Radiance Facial"
  (skin), matching the tiered/branded-treatment naming style competitors use.
- **Pre-Groom Package** added to `grooming` (haircut + beard + clean-up + mani-pedi bundle), to
  mirror the existing bridal packages now that the site is unisex.
- Total service count is now 63 (was 60) — hero copy updated.
- A few headings got an italicized accent word (`<em class="accent">`), a cheap typographic flourish
  borrowed from Vurve Salon's style, no extra image/motion needed.

## Seventh follow-up: real images for the unisex rebrand

The user supplied a set of 10 AI-generated photos (made separately, outside this repo) for
the unisex content added in the sixth follow-up. They replaced placeholders/lettered avatars:

- **Hero image replaced**: `images/hero-working.webp` now shows a male client getting a
  haircut and a female client getting a blow-dry, side by side — matches the unisex copy.
  Alt text updated to match.
- **Vikram now has a real portrait** (`team-vikram.webp`), same as the other four stylists —
  no more lettered-mirror fallback.
- **8 new gallery photos** added to `WORK` in script.js, tied to real services: beard trim,
  men's cut in progress, Pre-Groom Package, men's textured crop, women's blowout, Gold
  Radiance Facial, men's scalp massage, women's haircut in progress. See
  `images/README.md` for the full file list and what each one is.
- Square gallery crops were center-cropped from the source images (Pillow) to match the
  gallery's existing 1:1 aspect ratio.
- `images/README.md`'s old note about not using male-stylist photos (because the site used
  to say "Female staff only") is now marked historical/outdated — the site is unisex.
