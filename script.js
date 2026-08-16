/* ============================================================
   F1 2027 — SILVERSTONE TRIP · Site logic
   ============================================================

   TARGET DATES — update these the moment Silverstone confirms
   the real 2027 race weekend and general ticket on-sale date.
   Both are currently ESTIMATES (see notes under each counter
   on the page).
   ============================================================ */

const TARGETS = {
  // Estimated race day: Sunday 4 July 2027, 15:00 UK time (BST, UTC+1)
  raceDay: new Date("2027-07-04T15:00:00+01:00"),

  // Estimated ticket on-sale: based on 2026's Fri 19 Sept on-sale date,
  // placeholder set to the second Friday of September 2026, 10:00 UK time
  ticketsOnSale: new Date("2026-09-11T10:00:00+01:00"),
};

function diffParts(target) {
  const now = new Date();
  let ms = target - now;
  if (ms < 0) ms = 0;
  const days = Math.floor(ms / (1000 * 60 * 60 * 24));
  const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((ms / (1000 * 60)) % 60);
  return { days, hours, mins };
}

function renderCountdown(elId, target) {
  const el = document.getElementById(elId);
  if (!el) return;
  const { days, hours, mins } = diffParts(target);
  const groups = el.querySelectorAll(".digit-num");
  groups[0].textContent = days.toLocaleString();
  groups[1].textContent = String(hours).padStart(2, "0");
  groups[2].textContent = String(mins).padStart(2, "0");
}

function tick() {
  renderCountdown("raceCountdown", TARGETS.raceDay);
  renderCountdown("ticketCountdown", TARGETS.ticketsOnSale);
}

tick();
setInterval(tick, 60 * 1000); // refresh every minute — no need for per-second churn

/* ---------- Itinerary day tabs ---------- */
const tabs = document.querySelectorAll(".day-tab");
const panels = document.querySelectorAll(".day-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const day = tab.dataset.day;
    tabs.forEach((t) => t.classList.remove("active"));
    panels.forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    document.querySelector(`.day-panel[data-day="${day}"]`).classList.add("active");
  });
});

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.style.display === "flex";
    navLinks.style.display = isOpen ? "none" : "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "64px";
    navLinks.style.right = "24px";
    navLinks.style.background = "#131317";
    navLinks.style.border = "1px solid #2a2a32";
    navLinks.style.padding = "16px 20px";
    navLinks.style.gap = "16px";
  });
}
