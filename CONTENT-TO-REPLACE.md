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

## Stats bar — removed
The hero's "9+ yrs / 12,000+ happy clients / 14 expert stylists / 4.8★ Google rating" row was fabricated and has been **removed entirely** rather than kept as placeholder. Add it back only with real numbers, once you have them.

## Images
All photos are stock images from Unsplash (hotlinked), used only to show how the layout looks with real photography. Replace every image with the salon's own:
- Hero background, About photo
- Bridal gallery (4 looks)
- Gallery grid (8 photos)
Ideally: real interior shots, real stylist/work photos, and (with client consent) real before/after or bridal shots.

## Services & pricing (script.js → SERVICE_CATEGORIES)
All service names, durations and "starting at ₹" prices are realistic placeholders based on market research, not this salon's actual price list. Confirm real services and prices with the owner before publishing.

## Stylist names (index.html, "Preferred stylist" dropdown in full booking)
Ananya, Divya, Sneha, Meher are placeholder names. Replace with real staff names, or remove the dropdown if the salon doesn't want clients picking a stylist online.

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

The site advertises **10:00 AM - 10:00 PM** in its Visit section, which is still plain text.
For the engine to match it, set this in the owner dashboard (Settings tab) for the `yourz`
business:

| Setting | Set to |
| --- | --- |
| Open | `10:00` |
| Close | `22:00` |
| Slot duration | `120` minutes |
| Slot capacity | `4` (= how many clients can be in chairs at once) |

Until those are saved the engine still generates 09:00-17:45 in 15-minute steps — and
because the site now shows the engine's real slots, **that is what a visitor sees**: 36
quarter-hour slots ending at 5:45 PM, not the six 2-hour slots the Visit section promises.
Confirmed live on 2026-12-26. Saving those four settings fixes the site and the engine in
one go.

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
