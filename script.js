// ============ DATA (placeholder — replace with real salon data) ============
const WHATSAPP_NUMBER = "919876543210"; // placeholder number
const BOOKING_WEBHOOK_URL = "https://n8n.srv2114397.hstgr.cloud/webhook/womenSalon-booking";

// Fire-and-forget: saves the booking to MongoDB via n8n (which also sends the
// WhatsApp confirmation). Failure here never blocks the WhatsApp deep link below.
function sendBookingToServer(data) {
  fetch(BOOKING_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).catch(() => {});
}

const SERVICE_CATEGORIES = [
  { id: "hair", label: "Hair Styling", items: [
    { name: "Fringe / Bangs Trim", duration: "15 min", price: 99 },
    { name: "Dry Haircut & Finish", duration: "30 min", price: 299 },
    { name: "Haircut & Blow-Dry Style", duration: "50 min", price: 599 },
    { name: "Root Touch-Up", duration: "60 min", price: 1099 },
    { name: "Global Hair Colour", duration: "90 min", price: 1799 },
  ]},
  { id: "makeup", label: "Makeup", items: [
    { name: "Day Makeup (Base + Eyes)", duration: "40 min", price: 799 },
    { name: "Party Makeup", duration: "60 min", price: 1599 },
    { name: "Engagement Makeup", duration: "90 min", price: 3499 },
    { name: "HD Airbrush Makeup", duration: "75 min", price: 4999 },
  ]},
  { id: "skin", label: "Skin & Facial", items: [
    { name: "Express Clean-Up", duration: "25 min", price: 449 },
    { name: "Classic Facial", duration: "45 min", price: 899 },
    { name: "De-Tan Treatment", duration: "30 min", price: 649 },
    { name: "Brightening Facial", duration: "60 min", price: 1699 },
  ]},
  { id: "treatments", label: "Hair Treatments", items: [
    { name: "Hair Spa", duration: "45 min", price: 949 },
    { name: "Scalp Detox Treatment", duration: "40 min", price: 1099 },
    { name: "Hair Botox Treatment", duration: "120 min", price: 3799 },
    { name: "Keratin Smoothening", duration: "150 min", price: 4499 },
  ]},
  { id: "nails", label: "Nails", items: [
    { name: "Nail Art (per nail)", duration: "10 min", price: 79 },
    { name: "Classic Manicure", duration: "30 min", price: 349 },
    { name: "Classic Pedicure", duration: "45 min", price: 449 },
    { name: "Gel Polish Upgrade", duration: "45 min", price: 799 },
  ]},
  { id: "waxing", label: "Waxing & Threading", items: [
    { name: "Upper Lip Threading", duration: "5 min", price: 25 },
    { name: "Eyebrow Threading", duration: "10 min", price: 39 },
    { name: "Full Arms Waxing", duration: "20 min", price: 299 },
    { name: "Full Legs Waxing", duration: "30 min", price: 449 },
  ]},
];

const BRIDAL_LOOKS = [
  { name: "Golden Hour Bride", desc: "Warm bronze tones, soft curled finish", img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=70" },
  { name: "Kanjeevaram Classic Bride", desc: "Rich traditional colour, gajra-ready hairstyling", img: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=70" },
  { name: "Minimal Glow Bride", desc: "Barely-there base, natural dewy finish", img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=70" },
  { name: "Evening Reception Bride", desc: "Deeper tones built to hold up in photographs", img: "https://images.unsplash.com/photo-1601121141461-9d6e9d7fcb63?auto=format&fit=crop&w=600&q=70" },
];

const GALLERY_IMAGES = [
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=500&q=70",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=70",
];

// Left empty on purpose: no invented reviews or star ratings. Add real ones here
// as { initials: "A.B.", location: "...", text: "..." } once the salon has actual
// client reviews to show (e.g. copied from Google/Instagram with their permission).
const REVIEWS = [];

const TIME_SLOTS = ["10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:30 PM", "7:00 PM"];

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
    `<button class="tab-btn ${cat.id === activeCategory ? "active" : ""}" data-cat="${cat.id}">${cat.label}</button>`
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
  serviceGridEl.innerHTML = cat.items.map(item => `
    <div class="service-card">
      <h4>${item.name}</h4>
      <p>${cat.label}</p>
      <div class="service-meta"><span>${item.duration}</span><span>₹${item.price}+</span></div>
    </div>
  `).join("");
}

renderServiceTabs();
renderServiceGrid();

// ============ BRIDAL SECTION ============
document.getElementById("bridalGrid").innerHTML = BRIDAL_LOOKS.map(look => `
  <div class="bridal-card">
    <img src="${look.img}" alt="${look.name} bridal makeup look" loading="lazy">
    <div class="label"><b>${look.name}</b><span>${look.desc}</span></div>
  </div>
`).join("");

// ============ GALLERY ============
document.getElementById("galleryGrid").innerHTML = GALLERY_IMAGES.map((src, i) => `
  <img src="${src}" alt="Vayra salon work sample ${i + 1}" loading="lazy">
`).join("");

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

  sendBookingToServer({
    name, phone, service, category: "Quick Request", date,
    time: "", stylist: "", notes: message, reference: "",
  });

  const text =
    `Hi Vayra! I'd like to request an appointment.%0A%0A` +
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

function renderTimeGrid() {
  bookTimeGrid.innerHTML = TIME_SLOTS.map(t =>
    `<div class="time-slot ${bookingState.time === t ? "selected" : ""}" data-time="${t}">${t}</div>`
  ).join("");
  bookTimeGrid.querySelectorAll(".time-slot").forEach(el => {
    el.addEventListener("click", () => {
      bookingState.time = el.dataset.time;
      renderTimeGrid();
    });
  });
}

bookDateInput.addEventListener("change", () => { bookingState.date = bookDateInput.value; });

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
    bookingState.stylist = document.getElementById("bStylist").value;
    bookingState.notes = document.getElementById("bNotes").value.trim();
  }
  goToStep(Math.min(currentStep + 1, 4));
});

backBtn.addEventListener("click", () => goToStep(Math.max(currentStep - 1, 1)));

confirmBtn.addEventListener("click", () => {
  const s = bookingState;
  const ref = "VY-" + Math.random().toString(36).slice(2, 7).toUpperCase();

  sendBookingToServer({
    name: s.name, phone: s.phone, service: s.service.name, category: s.service.category,
    date: s.date, time: s.time, stylist: s.stylist, notes: s.notes, reference: ref,
  });

  const text =
    `Hi Vayra! I'd like to confirm an appointment.%0A%0A` +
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
});

renderBookCategoryTabs();
renderBookServiceList();
renderTimeGrid();
goToStep(1);

// set min date = today for both date inputs
const today = new Date().toISOString().split("T")[0];
document.getElementById("qDate").min = today;
bookDateInput.min = today;
