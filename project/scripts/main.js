const menuBtn = document.querySelector("#menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const yearSpan = document.querySelector("#current-year");

if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", `${isOpen}`);
  });
}

if (yearSpan) {
  yearSpan.textContent = `${new Date().getFullYear()}`;
}

function updateSavedBadge() {
  const badge = document.querySelector("#saved-count");
  const savedIds = JSON.parse(localStorage.getItem("phMustTry")) || [];
  if (badge) {
    badge.textContent = `${savedIds.length}`;
  }
}

updateSavedBadge();
