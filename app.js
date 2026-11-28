const etForm = document.getElementById("et-form");
const tripType = document.getElementById("trip-type");
const paxClass = document.getElementById("pax-class");
const promoToggle = document.getElementById("promo-toggle");
const promoBox = document.getElementById("promo-box");
const promoInput = document.getElementById("promo-input");
const fromField = document.getElementById("from-field");
const toField = document.getElementById("to-field");
const departInput = document.getElementById("depart-input");
const returnInput = document.getElementById("return-input");
const returnItem = document.getElementById("return-item");
const tripSummary = document.getElementById("trip-summary");
const bookBtn = document.querySelector(".book-btn");
const accBtns = document.querySelectorAll(".acc-btn");
const zoneOutput = document.getElementById("zone-output");
const navToggle = document.getElementById("nav-toggle");
const drawerNav = document.getElementById("drawer-nav");

const routesByZone = {
  "Africa": "Addis Ababa (ADD), Bahir Dar (BJR), Nairobi (NBO), Zanzibar (ZNZ), Cairo (CAI)",
  "Asia-Pacific": "Guangzhou (CAN), Beijing (PEK), Mumbai (BOM), Bangkok (BKK), Seoul (ICN)",
  "Europe": "Frankfurt (FRA), London (LHR), Rome (FCO), Paris (CDG), Madrid (MAD)",
  "The Americas": "Washington, D.C. (IAD), New York (JFK), Toronto (YYZ), Sao Paulo (GRU)",
  "The Middle East": "Dubai (DXB), Riyadh (RUH), Jeddah (JED), Doha (DOH), Beirut (BEY)"
};

navToggle.addEventListener("click", function () {
  drawerNav.classList.toggle("hidden");
});

promoToggle.addEventListener("click", function () {
  promoBox.classList.toggle("hidden");
  if (!promoBox.classList.contains("hidden")) {
    promoInput.focus();
  }
});

function updateReturnVisibility() {
  if (tripType.value === "One Way") {
    returnItem.classList.add("hidden");
    returnInput.value = "";
  } else {
    returnItem.classList.remove("hidden");
    if (!returnInput.value) {
      returnInput.value = "2026-12-12";
    }
  }
}

tripType.addEventListener("change", updateReturnVisibility);

etForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const originText = fromField.value.trim();
  const destText = toField.value.trim();
  const modeText = tripType.value;
  const paxText = paxClass.value;
  const depText = departInput.value || "Not set";
  const retText = modeText === "Round Trip" ? (returnInput.value || "Not set") : "One Way";
  const promoText = promoInput.value.trim() ? ` | Promo: ${promoInput.value.trim()}` : "";

  tripSummary.classList.remove("hidden");
  tripSummary.innerHTML = `
    <strong>${originText} &rarr; ${destText}</strong><br />
    ${modeText} &bull; ${paxText}${promoText}<br />
    Departure: <strong>${depText}</strong> | Return: <strong>${retText}</strong>
  `;
});

bookBtn.addEventListener("click", function () {
  fromField.value = bookBtn.getAttribute("data-from");
  toField.value = bookBtn.getAttribute("data-to");

  tripSummary.classList.remove("hidden");
  tripSummary.innerHTML = `
    <strong>Selected Deal:</strong> ${bookBtn.getAttribute("data-from")} &rarr; ${bookBtn.getAttribute("data-to")}<br />
    Dates: <strong>${bookBtn.getAttribute("data-dates")}</strong> | Fare: <strong>${bookBtn.getAttribute("data-fare")}</strong>
  `;

  window.scrollTo({ top: 0, behavior: "smooth" });
});

accBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const zone = btn.getAttribute("data-zone");
    zoneOutput.classList.remove("hidden");
    zoneOutput.innerHTML = `<strong>${zone}:</strong> ${routesByZone[zone]}`;
  });
});

updateReturnVisibility();