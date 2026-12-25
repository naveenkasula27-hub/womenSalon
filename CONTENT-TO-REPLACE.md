# Replace before sending to a real salon owner

This is a **demo pitch site** for a fictional salon ("Yourz Women's Salon & Spa", Banjara Hills, Hyderabad).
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

Two mismatches found, neither fixed yet:
- **Opening hours disagree.** The engine generates 15-minute slots from **09:00 to 17:45**
  for this tenant; the site advertises 10:00 AM - 8:00 PM and offers slots up to 7:00 PM.
  The API does not reject a slot outside its own hours, so a 7:00 PM booking is saved as a
  real appointment at a time the engine thinks the salon is shut. Fix one side or the other.
- **Services and staff are empty** in the engine for this tenant, so bookings arrive with
  free-text service names and the dashboard has no catalogue to filter by.

## Originality note
All service names/prices, bridal look names, stylist names and reviews on this site are original — written for this demo, not copied from any real salon's site, menu or review. Prices are realistic-but-invented, deliberately spread from very low (₹25 threading) to high-end (₹19,999 bridal package) so the price list looks like a real salon's, not a flat placeholder list.

The menu covers 10 categories / 56 services. Category coverage was decided by looking at what competing Hyderabad salons actually offer (so nothing obvious is missing), but every service name, duration, price and line of description here was written from scratch — no competitor's wording, descriptions, images, package names or price points were copied.
