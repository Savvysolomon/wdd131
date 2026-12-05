const foodSpots = [
  {
    id: "bole-king-gra",
    name: "Bole King Spot",
    area: "New GRA",
    category: "Street Food",
    price: "Budget",
    rating: 4.8,
    specialty: "Roasted bole, grilled Titus fish, and spicy palm oil sauce.",
    image: "images/bole-king-spot.webp"
  },
  {
    id: "odili-suya-hub",
    name: "Odili Road Night Suya",
    area: "Peter Odili Road",
    category: "Grills & Suya",
    price: "Budget",
    rating: 4.7,
    specialty: "Charcoal-grilled beef suya, kidney skewers, and fresh masa.",
    image: "images/bole-king-suya-spot.webp"
  },
  {
    id: "choba-native-pot",
    name: "Mama Titi Native Pot",
    area: "Choba",
    category: "Local Delicacies",
    price: "Budget",
    rating: 4.6,
    specialty: "Fresh fisherman soup, banga soup, and pounded yam.",
    image: "images/fishermans-soup.webp"
  }
];

const cardsContainer = document.querySelector("#spots-container");
const areaSelect = document.querySelector("#filter-area");
const categorySelect = document.querySelector("#filter-category");
const priceSelect = document.querySelector("#filter-price");
const resetBtn = document.querySelector("#reset-filters");

function getSavedSpots() {
  return JSON.parse(localStorage.getItem("phMustTry")) || [];
}

function toggleSaveSpot(spotId) {
  let saved = getSavedSpots();
  if (saved.includes(spotId)) {
    saved = saved.filter((id) => id !== spotId);
  } else {
    saved.push(spotId);
  }
  localStorage.setItem("phMustTry", JSON.stringify(saved));
  updateSavedBadge();
  filterSpots();
}

function renderSpots(spotsList) {
  if (!cardsContainer) return;

  if (spotsList.length === 0) {
    cardsContainer.innerHTML = `<p class="empty-msg">No food spots match those filters. Try resetting your selection.</p>`;
    return;
  }

  const savedIds = getSavedSpots();

  cardsContainer.innerHTML = spotsList
    .map((spot) => {
      const isSaved = savedIds.includes(spot.id);
      const btnText = isSaved ? "✓ Saved to Must-Try" : "+ Save to Must-Try";
      const btnClass = isSaved ? "save-btn saved" : "save-btn";

      return `
        <article class="spot-card">
          <img src="${spot.image}" alt="${spot.name} in ${spot.area}" loading="lazy" width="400" height="200">
          <div class="card-body">
            <h3>${spot.name}</h3>
            <p><strong>${spot.area}</strong> &bull; ${spot.category}</p>
            <p>${spot.specialty}</p>
            <p>Price: ${spot.price} &bull; Rating: ${spot.rating} / 5</p>
            <button type="button" class="${btnClass}" data-id="${spot.id}">${btnText}</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".save-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      toggleSaveSpot(event.currentTarget.dataset.id);
    });
  });
}

function filterSpots() {
  const area = areaSelect ? areaSelect.value : "all";
  const category = categorySelect ? categorySelect.value : "all";
  const price = priceSelect ? priceSelect.value : "all";

  const filtered = foodSpots.filter((spot) => {
    const matchArea = area === "all" || spot.area === area;
    const matchCategory = category === "all" || spot.category === category;
    const matchPrice = price === "all" || spot.price === price;
    return matchArea && matchCategory && matchPrice;
  });

  renderSpots(filtered);
}

if (areaSelect && categorySelect && priceSelect) {
  [areaSelect, categorySelect, priceSelect].forEach((el) => {
    el.addEventListener("change", filterSpots);
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    areaSelect.value = "all";
    categorySelect.value = "all";
    priceSelect.value = "all";
    filterSpots();
  });
}

renderSpots(foodSpots);
