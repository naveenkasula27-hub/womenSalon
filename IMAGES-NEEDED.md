# Images needed for this site

**Status (2026-12-26): filled.** Every slot below now has an AI-generated demo photo in
`images/`, made to this exact brief — see `images/README.md` for the file list and what's
still missing. This spec stays as a reference: it's what any future image swap (the real
salon's own photography) should still match in size, shape and subject.

Every photo on the site originally was a **hotlinked Unsplash URL**. Hotlinks are fine for a
pitch demo but not for a live client site: they can change or disappear, they slow the page,
and they tie the client's site to a third party's uptime.

**14 image slots, 12 distinct photos** (two are reused across sections).

Save them into `images/` with the filenames below, then the swap is a one-line change per
slot in `index.html` / `script.js`.

---

## 1. Hero background — 1 image

| | |
| --- | --- |
| File | `images/hero.jpg` |
| Used in | `index.html:48` (`<img class="hero-bg">`) |
| Size | **1920 x 1080** (2560 wide if you have it) |
| Shape | Landscape 16:9 |
| Subject | Wide view of the salon floor — chairs, mirrors, warm light. Room, not a face. |

**Important:** text sits on top of this image, so the middle-left must be **calm and
uncluttered**. A busy or high-contrast centre makes the headline unreadable. Slightly
underexposed is better than bright.

---

## 2. About section — 1 image

| | |
| --- | --- |
| File | `images/about.jpg` |
| Used in | `index.html:70` |
| Size | **1200 x 900** |
| Shape | Portrait-ish 4:3 |
| Subject | A stylist mid-work on a client — hands in frame, genuine, not posed at camera. |

This is the trust shot. It should look like a real person working, not a stock model.

---

## 3. Bridal looks — 4 images

Shown as cards with a name and description under each. **Portrait orientation, same crop for
all four**, or the row looks uneven.

| File | Look | What it should show |
| --- | --- | --- |
| `images/bridal-golden-hour.jpg` | Golden Hour Bride | Warm bronze tones, soft curled finish |
| `images/bridal-kanjeevaram.jpg` | Kanjeevaram Classic | Rich traditional colour, gajra-ready hair |
| `images/bridal-minimal-glow.jpg` | Minimal Glow | Barely-there base, natural dewy finish |
| `images/bridal-reception.jpg` | Evening Reception | Deeper tones, built for photographs |

| | |
| --- | --- |
| Used in | `script.js` — `BRIDAL_LOOKS` |
| Size | **800 x 1000** each |
| Shape | Portrait 4:5 |

Face and hair must both be visible — these sell the makeup *and* the hairstyling. Crop tight
enough that detail survives on a phone.

---

## 4. Gallery grid — 8 images

| | |
| --- | --- |
| Files | `images/gallery-1.jpg` … `images/gallery-8.jpg` |
| Used in | `script.js` — `GALLERY_IMAGES` |
| Size | **1000 x 1000** each |
| Shape | **Square 1:1** — the grid crops to square, so anything else loses its edges |

Aim for a spread, not eight of the same thing:

| # | Suggested subject |
| --- | --- |
| 1 | Finished haircut, side profile |
| 2 | Hair colour result — balayage or global |
| 3 | Bridal or party makeup close-up |
| 4 | Stylist working, hands in frame |
| 5 | Salon interior detail — station, mirror, products |
| 6 | Nail art / finished manicure |
| 7 | Blow-dry or styling in progress |
| 8 | Happy client, finished look |

---

## Summary

| Section | Count | Size | Shape |
| --- | --- | --- | --- |
| Hero | 1 | 1920 x 1080 | 16:9 landscape |
| About | 1 | 1200 x 900 | 4:3 |
| Bridal | 4 | 800 x 1000 | 4:5 portrait |
| Gallery | 8 | 1000 x 1000 | 1:1 square |
| **Total** | **14** | | |

---

## Before you source these — please read

**Do not scrape photos from other salons' websites or Instagram.** Salon photos are
copyrighted by the salon or the photographer who took them, and the people in them have not
consented to appear in someone else's advertising. Using them on a client site exposes you
and the client to a takedown or a bill, and it is the same line we already drew on the
pricing: calibrate against the market, never copy their material.

Safe sources:

| Source | Notes |
| --- | --- |
| **Unsplash / Pexels** | Free, commercial use allowed. What the demo already uses. |
| **Freepik / Adobe Stock** | Paid, wider Indian-market choice — worth it for bridal. |
| **A real shoot** | The right answer for a paying client. Two hours on the salon floor. |

**For a real client, insist on their own photos.** Stock bridal shots are visibly not Indian
salon work, and a prospective bride notices. For the pitch demo, stock is fine.

---

## Technical notes

- **Format:** export **WebP** where you can (30–50% smaller than JPEG at the same quality),
  keeping a JPEG fallback. Plain JPEG at quality 70–80 is acceptable.
- **Weight:** keep each file **under 200 KB**; hero under 400 KB. Fourteen unoptimised
  photos will easily cost 15 MB and make the site feel slow on mobile data.
- **Alt text:** every image needs a real description for screen readers and for SEO. Write
  what is in the photo, not "salon image".
- **Hero `loading`:** the hero must NOT be lazy-loaded; everything below it should be.
- **Three sizes per photo:** gallery, bridal and team photos need `name.webp` (full size),
  `name-s.webp` (600px wide) and `name-xs.webp` (400px wide). Phones load the `-xs` file, so
  replacing only the big one leaves the old photo showing on mobile. Also `about` + `about-s`,
  `hero` + `hero-m` (1200) + `hero-s`. Browsers cache images for 7 days: use a new filename
  when swapping a photo that visitors may already have seen.
