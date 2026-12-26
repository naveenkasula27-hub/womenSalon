// ============ DATA (placeholder — replace with real salon data) ============
const WHATSAPP_NUMBER = "917729069137"; // UnityWebWorks business WhatsApp — demo enquiries reach us, not a salon

// UnityWebWorks' general-booking engine (booking.unitywebworks.com) — this
// salon is registered there under the slug "yourz". It owns the real booking
// record, the owner dashboard, and all WhatsApp/email automation.
const BOOKING_API_URL = "https://booking.unitywebworks.com/api/yourz/bookings";
const SLOTS_API_URL = "https://booking.unitywebworks.com/api/yourz/available-slots";

// "11:30 AM" -> "11:30" (24h), the format the booking engine expects.
function to24Hour(time12) {
  const m = time12.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return time12;
  let hour = parseInt(m[1], 10);
  const isPM = m[3].toUpperCase() === "PM";
  if (isPM && hour !== 12) hour += 12;
  if (!isPM && hour === 12) hour = 0;
  return String(hour).padStart(2, "0") + ":" + m[2];
}

// Saves the booking into the salon's general-booking record, which triggers its
// own WhatsApp/email confirmation automatically.
//
// The booking step reads /available-slots and greys out full slots, but that is
// a snapshot: a slot can fill between the grid being drawn and Confirm being
// pressed. The engine re-checks capacity and answers 409 then — returning the status
// lets the caller say so instead of showing a confirmation for a booking that
// was never saved. Any other failure (network, 5xx) is non-blocking: the
// WhatsApp deep link stays the visible fallback.
async function sendBookingToServer({ name, phone, email, service, date, time, stylist }) {
  try {
    const res = await fetch(BOOKING_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: name,
        customer_phone: phone,
        customer_email: email || "",
        service_name: service,
        staff_name: stylist && stylist !== "Any available stylist" ? stylist : "",
        appointment_date: date,
        appointment_slot: to24Hour(time),
      }),
    });
    return { ok: res.ok, status: res.status };
  } catch {
    return { ok: false, status: 0 }; // offline / blocked — fall through to WhatsApp
  }
}

// Prices are placeholders for this demo — see CONTENT-TO-REPLACE.md — but they are
// calibrated against a printed 2026 price list from a Hyderabad women's salon, so the
// menu sits at real local market rates instead of invented ones. Calibrated, not
// copied: no other salon's service names, wording or price list is reproduced here.
// Durations are how long each service realistically takes on a salon floor.
const SERVICE_CATEGORIES = [
  { id: "hair", label: "Hair Styling", items: [
    { name: "Fringe / Bangs Trim", duration: "15 min", price: 199 },
    { name: "Dry Haircut & Finish", duration: "30 min", price: 299 },
    { name: "Haircut & Blow-Dry Style", duration: "60 min", price: 699 },
    { name: "Blow-Dry & Styling", duration: "45 min", price: 399 },
    { name: "Traditional / Party Hairstyle", duration: "60 min", price: 999 },
    { name: "Braided Updo", duration: "45 min", price: 799 },
    { name: "Root Touch-Up", duration: "75 min", price: 699 },
    { name: "Global Hair Colour", duration: "150 min", price: 1599 },
    { name: "Balayage & Highlights", duration: "210 min", price: 3499 },
  ]},
  { id: "treatments", label: "Hair Treatments", items: [
    { name: "Hair Spa", duration: "45 min", price: 899 },
    { name: "Anti-Dandruff Treatment", duration: "45 min", price: 1199 },
    { name: "Anti Hair-Fall Treatment", duration: "60 min", price: 1499 },
    { name: "Hair Oil Head Massage", duration: "30 min", price: 499 },
    { name: "Hair Smoothening", duration: "180 min", price: 5999 },
    { name: "Hair Botox Treatment", duration: "90 min", price: 4999 },
    { name: "Keratin Treatment", duration: "180 min", price: 4999 },
  ]},
  { id: "skin", label: "Skin & Facial", items: [
    { name: "Express Clean-Up", duration: "30 min", price: 449 },
    { name: "Classic Facial", duration: "60 min", price: 899 },
    { name: "De-Tan Treatment", duration: "45 min", price: 349 },
    { name: "Brightening Facial", duration: "60 min", price: 1499 },
    { name: "Hydra Facial", duration: "75 min", price: 2999 },
    { name: "Instant Glow Mask", duration: "20 min", price: 399 },
  ]},
  { id: "makeup", label: "Makeup", items: [
    { name: "Day Makeup (Base + Eyes)", duration: "45 min", price: 1499 },
    { name: "Party Makeup", duration: "60 min", price: 2499 },
    { name: "Engagement Makeup", duration: "90 min", price: 4999 },
    { name: "HD Airbrush Makeup", duration: "90 min", price: 6499 },
    { name: "Makeup Trial", duration: "90 min", price: 1999 },
    { name: "One-to-One Makeup Lesson", duration: "90 min", price: 2499 },
  ]},
  { id: "drape", label: "Saree & Draping", items: [
    { name: "Saree Draping", duration: "30 min", price: 749 },
    { name: "Saree Pre-Pleating", duration: "30 min", price: 749 },
    { name: "Draping + Hairstyle", duration: "60 min", price: 1599 },
    { name: "Lehenga & Dupatta Setting", duration: "30 min", price: 799 },
  ]},
  { id: "bridal", label: "Bridal", items: [
    { name: "Bridal Trial", duration: "120 min", price: 2499 },
    { name: "Bridal Makeup & Hair", duration: "240 min", price: 7999 },
    { name: "Reception Makeup & Hair", duration: "180 min", price: 6499 },
    { name: "Bridal Beauty Package", duration: "300 min", price: 9999 },
  ]},
  { id: "nails", label: "Nails", items: [
    { name: "Nail Art (per nail)", duration: "10 min", price: 99 },
    { name: "Classic Manicure", duration: "45 min", price: 499 },
    { name: "Classic Pedicure", duration: "60 min", price: 599 },
    { name: "Spa Manicure & Pedicure", duration: "90 min", price: 1399 },
    { name: "Gel Polish Upgrade", duration: "45 min", price: 749 },
    { name: "Nail Extensions", duration: "90 min", price: 2799 },
  ]},
  { id: "waxing", label: "Waxing & Threading", items: [
    { name: "Upper Lip Threading", duration: "5 min", price: 30 },
    { name: "Eyebrow Threading", duration: "10 min", price: 50 },
    { name: "Full Face Threading", duration: "25 min", price: 249 },
    { name: "Full Arms Waxing", duration: "30 min", price: 449 },
    { name: "Full Legs Waxing", duration: "45 min", price: 599 },
    { name: "Full Body Waxing", duration: "90 min", price: 2499 },
  ]},
  { id: "brows", label: "Brows, Lashes & Piercing", items: [
    { name: "Ear Piercing (pair)", duration: "15 min", price: 299 },
    { name: "Brow Shaping & Tint", duration: "30 min", price: 499 },
    { name: "Lash Lift & Tint", duration: "60 min", price: 1799 },
    { name: "Eyelash Extensions", duration: "120 min", price: 2999 },
    { name: "Semi-Permanent Brows", duration: "150 min", price: 8999 },
  ]},
  { id: "wellness", label: "Wellness", items: [
    { name: "Head, Neck & Shoulder Massage", duration: "30 min", price: 549 },
    { name: "Foot Reflexology", duration: "45 min", price: 699 },
    { name: "Back Clean-Up", duration: "45 min", price: 799 },
    { name: "Full Body Polish", duration: "60 min", price: 2499 },
    { name: "Pre-Bridal Body Ritual", duration: "120 min", price: 4999 },
  ]},
];

const BRIDAL_LOOKS = [
  { name: "Golden Hour Bride", desc: "Warm bronze tones, soft curled finish", img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=70" },
  { name: "Kanjeevaram Classic Bride", desc: "Rich traditional colour, gajra-ready hairstyling", img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=70" },
  { name: "Minimal Glow Bride", desc: "Barely-there base, natural dewy finish", img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=70" },
  { name: "Evening Reception Bride", desc: "Deeper tones built to hold up in photographs", img: "https://images.unsplash.com/photo-1601121141461-9d6e9d7fcb63?auto=format&fit=crop&w=600&q=70" },
];

// Captions match the 8 gallery subjects in IMAGES-NEEDED.md, so when the real
// photos come in they drop into the same slots with the same labels.
const GALLERY_IMAGES = [
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=70", caption: "Finished Haircut" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=500&q=70", caption: "Colour & Balayage" },
  { src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=500&q=70", caption: "Bridal Makeup" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=500&q=70", caption: "Our Stylists at Work" },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=500&q=70", caption: "Salon Interior" },
  { src: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=500&q=70", caption: "Nail Art" },
  { src: "https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=500&q=70", caption: "Styling in Progress" },
  { src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=70", caption: "Happy Client" },
];

// One emoji per SERVICE_CATEGORIES id, used on the service tabs/cards. Purely
// decorative, so a missing id just shows nothing rather than breaking.
const CATEGORY_ICONS = {
  hair: "💇‍♀️", treatments: "🧖‍♀️", skin: "🧴", makeup: "💄", drape: "🥻",
  bridal: "👰", nails: "💅", waxing: "🪡", brows: "👁️", wellness: "🌿",
};

// Left empty on purpose: no invented reviews or star ratings. Add real ones here
// as { initials: "A.B.", location: "...", text: "..." } once the salon has actual
// client reviews to show (e.g. copied from Google/Instagram with their permission).
const REVIEWS = [];

// Fallback only. The booking step asks the engine for the real slots of the
// chosen date (hours, slot length and capacity all come from the owner's
// dashboard). This list is what shows if the engine can't be reached, so keep it
// in step with the dashboard: open 10:00, close 22:00, 2-hour slots, last start
// 8:00 PM so the appointment still finishes by closing.
const TIME_SLOTS = ["10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM", "8:00 PM"];

// Asks the engine which slots exist on this date and which are already full.
// Returns null on any failure so the caller can fall back to TIME_SLOTS rather
// than show an empty grid.
async function fetchAvailableSlots(date) {
  try {
    const res = await fetch(`${SLOTS_API_URL}?date=${encodeURIComponent(date)}`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    return data
      .filter(s => !s.isPast)
      .map(s => ({
        // "10:00 am" -> "10:00 AM", the format to24Hour() and the WhatsApp
        // message already use everywhere else on this page.
        label: String(s.time12 || s.time).toUpperCase(),
        full: Boolean(s.full),
      }));
  } catch {
    return null;
  }
}

// Escapes user-typed text before it is inserted via innerHTML, so a name/phone/notes
// field containing HTML (e.g. "<img onerror=...>") renders as plain text, not markup.
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

// ============ NAV ============
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// ============ REVEAL ON SCROLL ============
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ============ SERVICES SECTION ============
const serviceTabsEl = document.getElementById("serviceTabs");
const serviceGridEl = document.getElementById("serviceGrid");
let activeCategory = SERVICE_CATEGORIES[0].id;

function renderServiceTabs() {
  serviceTabsEl.innerHTML = SERVICE_CATEGORIES.map(cat =>
    `<button class="tab-btn ${cat.id === activeCategory ? "active" : ""}" data-cat="${cat.id}"><span class="tab-icon" aria-hidden="true">${CATEGORY_ICONS[cat.id] || ""}</span>${cat.label}</button>`
  ).join("");
  serviceTabsEl.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderServiceTabs();
      renderServiceGrid();
    });
  });
}

function renderServiceGrid() {
  const cat = SERVICE_CATEGORIES.find(c => c.id === activeCategory);
  serviceGridEl.innerHTML = cat.items.map((item, i) => `
    <div class="service-card reveal" style="transition-delay:${Math.min(i, 6) * 40}ms">
      <div class="service-icon" aria-hidden="true">${CATEGORY_ICONS[cat.id] || "✨"}</div>
      <h4>${item.name}</h4>
      <p>${cat.label}</p>
      <div class="service-meta"><span>${item.duration}</span><span>₹${item.price}+</span></div>
    </div>
  `).join("");
  // Cards are injected after the page's own IntersectionObserver has already
  // run its one-time querySelectorAll, so they need to be handed to it here —
  // otherwise every tab switch after the first would skip the reveal animation.
  serviceGridEl.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

renderServiceTabs();
renderServiceGrid();

// Honest numbers only: counted from SERVICE_CATEGORIES itself, so this can
// never drift from the menu as it's a demo and may be edited.
const statCategoriesEl = document.getElementById("statCategories");
const statServicesEl = document.getElementById("statServices");
if (statCategoriesEl) statCategoriesEl.textContent = String(SERVICE_CATEGORIES.length);
if (statServicesEl) statServicesEl.textContent = String(SERVICE_CATEGORIES.reduce((sum, c) => sum + c.items.length, 0));

// ============ BRIDAL SECTION ============
document.getElementById("bridalGrid").innerHTML = BRIDAL_LOOKS.map((look, i) => `
  <div class="bridal-card reveal" style="transition-delay:${i * 60}ms">
    <img src="${look.img}" alt="${look.name} bridal makeup look" loading="lazy">
    <div class="label"><b>${look.name}</b><span>${look.desc}</span></div>
  </div>
`).join("");
document.querySelectorAll("#bridalGrid .reveal").forEach(el => io.observe(el));

// ============ GALLERY ============
document.getElementById("galleryGrid").innerHTML = GALLERY_IMAGES.map(({ src, caption }) => `
  <div class="gallery-item reveal">
    <img src="${src}" alt="${caption} — Yourz salon work sample" loading="lazy">
    <span class="gallery-caption">${caption}</span>
  </div>
`).join("");
document.querySelectorAll("#galleryGrid .reveal").forEach(el => io.observe(el));

// ============ REVIEWS ============
document.getElementById("reviewsGrid").innerHTML = REVIEWS.length
  ? REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">★★★★★</div>
      <p>"${escapeHtml(r.text)}"</p>
      <div class="review-author">
        <div class="avatar">${escapeHtml(r.initials.split(".")[0])}</div>
        <div><b>${escapeHtml(r.initials)}</b><span>${escapeHtml(r.location)}</span></div>
      </div>
    </div>
  `).join("")
  : `<div class="review-empty">Real client reviews will go here — none added yet.</div>`;

// ============ QUICK SERVICE DROPDOWN ============
const qServiceSelect = document.getElementById("qService");
SERVICE_CATEGORIES.forEach(cat => {
  const group = document.createElement("optgroup");
  group.label = cat.label;
  cat.items.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.name;
    opt.textContent = item.name;
    group.appendChild(opt);
  });
  qServiceSelect.appendChild(group);
});

// ============ BOOKING MODE TOGGLE ============
const bookingToggle = document.getElementById("bookingToggle");
const quickPanel = document.getElementById("quickPanel");
const fullPanel = document.getElementById("fullPanel");
bookingToggle.querySelectorAll(".toggle-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    bookingToggle.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const mode = btn.dataset.mode;
    quickPanel.hidden = mode !== "quick";
    fullPanel.hidden = mode !== "full";
  });
});

// ============ QUICK / NORMAL BOOKING FORM ============
const quickForm = document.getElementById("quickForm");
quickForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("qName").value.trim();
  const phone = document.getElementById("qPhone").value.trim();
  const service = document.getElementById("qService").value || "Not specified";
  const date = document.getElementById("qDate").value || "Flexible";
  const message = document.getElementById("qMessage").value.trim();

  if (!name || !phone) return;

  // No real time slot here by design (Quick Request is a loose "call us back"
  // ask, not a scheduled appointment) — the booking engine needs both date and
  // time, so this stays WhatsApp-only rather than saving a fake slot.
  const text =
    `Hi Yourz! I'd like to request an appointment.%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone:* ${encodeURIComponent(phone)}%0A` +
    `*Preferred Service:* ${encodeURIComponent(service)}%0A` +
    `*Preferred Date:* ${encodeURIComponent(date)}` +
    (message ? `%0A*Notes:* ${encodeURIComponent(message)}` : "");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  document.getElementById("quickSuccess").classList.add("show");
  quickForm.reset();
});

// ============ FULL STEP-BY-STEP BOOKING ============
let currentStep = 1;
let bookingState = { category: SERVICE_CATEGORIES[0].id, service: null, date: "", time: "", name: "", phone: "", stylist: "Any available stylist", notes: "" };

const bookCategoryTabs = document.getElementById("bookCategoryTabs");
const bookServiceList = document.getElementById("bookServiceList");
const bookTimeGrid = document.getElementById("bookTimeGrid");
const bookDateInput = document.getElementById("bookDate");
const stepsIndicator = document.getElementById("stepsIndicator");
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const confirmBtn = document.getElementById("confirmBtn");
const fullSuccess = document.getElementById("fullSuccess");

function renderBookCategoryTabs() {
  bookCategoryTabs.innerHTML = SERVICE_CATEGORIES.map(cat =>
    `<button type="button" class="tab-btn ${cat.id === bookingState.category ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>`
  ).join("");
  bookCategoryTabs.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      bookingState.category = btn.dataset.cat;
      bookingState.service = null;
      renderBookCategoryTabs();
      renderBookServiceList();
    });
  });
}

function renderBookServiceList() {
  const cat = SERVICE_CATEGORIES.find(c => c.id === bookingState.category);
  bookServiceList.innerHTML = cat.items.map(item => `
    <div class="booking-service-item ${bookingState.service && bookingState.service.name === item.name ? "selected" : ""}" data-name="${item.name}">
      <div><b>${item.name}</b><div class="meta">${item.duration}</div></div>
      <div class="price">₹${item.price}+</div>
    </div>
  `).join("");
  bookServiceList.querySelectorAll(".booking-service-item").forEach(el => {
    el.addEventListener("click", () => {
      const item = cat.items.find(i => i.name === el.dataset.name);
      bookingState.service = { ...item, category: cat.label };
      renderBookServiceList();
    });
  });
}

// The slots currently on screen: either what the engine returned for the chosen
// date, or the TIME_SLOTS fallback (nothing marked full, since without the
// engine we can't know).
let slotList = TIME_SLOTS.map(t => ({ label: t, full: false }));
let slotsAreLive = false;
// Guards against a slow answer for an earlier date overwriting a later one.
let slotRequestId = 0;

function renderTimeGrid() {
  const note = document.getElementById("slotSourceNote");
  if (note) {
    // Only worth saying once a date is picked and the engine didn't answer —
    // before that, the grid is just our usual times by design.
    note.textContent = (bookingState.date && !slotsAreLive)
      ? "Showing our usual times — we'll confirm the exact slot when we message you back."
      : "";
  }

  bookTimeGrid.innerHTML = slotList.map(s => {
    const classes = ["time-slot"];
    if (s.full) classes.push("full");
    if (bookingState.time === s.label) classes.push("selected");
    return `<div class="${classes.join(" ")}" data-time="${s.label}"${s.full ? ' title="Fully booked"' : ""}>${s.label}${s.full ? "<span class=\"slot-tag\">Full</span>" : ""}</div>`;
  }).join("");

  bookTimeGrid.querySelectorAll(".time-slot").forEach(el => {
    if (el.classList.contains("full")) return; // not selectable
    el.addEventListener("click", () => {
      bookingState.time = el.dataset.time;
      renderTimeGrid();
    });
  });
}

// Loads the engine's slots for the chosen date and redraws the grid. Any
// previously picked time that is no longer offered (or has filled up since) is
// cleared, so the summary can't show a slot the engine would reject.
async function loadSlotsForDate(date) {
  const myRequest = ++slotRequestId;
  bookTimeGrid.innerHTML = '<div class="slot-loading">Checking what\'s free…</div>';

  const live = date ? await fetchAvailableSlots(date) : null;
  if (myRequest !== slotRequestId) return; // a newer date was picked meanwhile

  slotsAreLive = live !== null;
  slotList = live || TIME_SLOTS.map(t => ({ label: t, full: false }));

  if (bookingState.time && !slotList.some(s => s.label === bookingState.time && !s.full)) {
    bookingState.time = null;
  }
  renderTimeGrid();
}

bookDateInput.addEventListener("change", () => {
  bookingState.date = bookDateInput.value;
  loadSlotsForDate(bookingState.date);
});

function goToStep(step) {
  currentStep = step;
  document.querySelectorAll(".step-pane").forEach(p => p.classList.toggle("active", Number(p.dataset.pane) === step));
  document.querySelectorAll(".step-dot").forEach(d => {
    const n = Number(d.dataset.step);
    d.classList.toggle("active", n === step);
    d.classList.toggle("done", n < step);
  });
  backBtn.hidden = step === 1;
  nextBtn.hidden = step === 4;
  confirmBtn.hidden = step !== 4;
  // Re-check on every arrival at the date/time step: a slot can fill up while
  // someone is still deciding, and the grid should not go stale behind them.
  if (step === 2 && bookingState.date) loadSlotsForDate(bookingState.date);
  if (step === 4) renderSummary();
}

function renderSummary() {
  const s = bookingState;
  document.getElementById("summaryCard").innerHTML = `
    <div><span>Service</span><span>${s.service ? escapeHtml(s.service.name) + " (" + escapeHtml(s.service.category) + ")" : "—"}</span></div>
    <div><span>Duration / Price</span><span>${s.service ? escapeHtml(s.service.duration) + " · ₹" + s.service.price + "+" : "—"}</span></div>
    <div><span>Date</span><span>${escapeHtml(s.date) || "—"}</span></div>
    <div><span>Time</span><span>${escapeHtml(s.time) || "—"}</span></div>
    <div><span>Stylist</span><span>${escapeHtml(s.stylist)}</span></div>
    <div><span>Name</span><span>${escapeHtml(s.name) || "—"}</span></div>
    <div><span>Phone</span><span>${escapeHtml(s.phone) || "—"}</span></div>
    ${s.email ? `<div><span>Email</span><span>${escapeHtml(s.email)}</span></div>` : ""}
    ${s.notes ? `<div><span>Notes</span><span>${escapeHtml(s.notes)}</span></div>` : ""}
  `;
}

nextBtn.addEventListener("click", () => {
  if (currentStep === 1 && !bookingState.service) { alert("Please choose a service to continue."); return; }
  if (currentStep === 2 && (!bookingState.date || !bookingState.time)) { alert("Please pick a date and a time slot."); return; }
  if (currentStep === 3) {
    const name = document.getElementById("bName").value.trim();
    const phone = document.getElementById("bPhone").value.trim();
    if (!name || !phone) { alert("Please enter your name and phone number."); return; }
    bookingState.name = name;
    bookingState.phone = phone;
    bookingState.email = document.getElementById("bEmail").value.trim();
    bookingState.stylist = document.getElementById("bStylist").value;
    bookingState.notes = document.getElementById("bNotes").value.trim();
  }
  goToStep(Math.min(currentStep + 1, 4));
});

backBtn.addEventListener("click", () => goToStep(Math.max(currentStep - 1, 1)));

confirmBtn.addEventListener("click", () => {
  const s = bookingState;
  const ref = "YZ-" + Math.random().toString(36).slice(2, 7).toUpperCase();

  // Started here, read after the WhatsApp window has opened: window.open has to
  // stay inside the click's own task or the browser treats it as a pop-up and
  // blocks it, so the save is not awaited before that line.
  const saved = sendBookingToServer({
    name: s.name, phone: s.phone, email: s.email,
    service: `${s.service.name} (${s.service.category})`,
    date: s.date, time: s.time, stylist: s.stylist,
  });

  const text =
    `Hi Yourz! I'd like to confirm an appointment.%0A%0A` +
    `*Reference:* ${ref}%0A` +
    `*Service:* ${encodeURIComponent(s.service.name)} (${encodeURIComponent(s.service.category)})%0A` +
    `*Date:* ${encodeURIComponent(s.date)}%0A` +
    `*Time:* ${encodeURIComponent(s.time)}%0A` +
    `*Stylist:* ${encodeURIComponent(s.stylist)}%0A` +
    `*Name:* ${encodeURIComponent(s.name)}%0A` +
    `*Phone:* ${encodeURIComponent(s.phone)}` +
    (s.notes ? `%0A*Notes:* ${encodeURIComponent(s.notes)}` : "");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  document.getElementById("refCode").textContent = ref;
  fullSuccess.classList.add("show");

  // 409 = someone took this slot between the page loading and Confirm. The
  // WhatsApp message has already gone, so the salon can still sort it out —
  // but don't let the screen imply the slot is held when it isn't.
  saved.then(({ status }) => {
    const warn = document.getElementById("slotWarning");
    if (!warn) return;
    warn.hidden = status !== 409;
  });
});

renderBookCategoryTabs();
renderBookServiceList();
renderTimeGrid();
goToStep(1);

// set min date = today for both date inputs
const today = new Date().toISOString().split("T")[0];
document.getElementById("qDate").min = today;
bookDateInput.min = today;
