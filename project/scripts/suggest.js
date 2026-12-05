const suggestForm = document.querySelector("#suggest-form");
const feedbackBox = document.querySelector("#form-feedback");
const submissionsList = document.querySelector("#user-submissions-list");

function getUserSubmissions() {
  return JSON.parse(localStorage.getItem("phUserSpots")) || [];
}

function renderSubmissions() {
  if (!submissionsList) return;
  const items = getUserSubmissions();

  if (items.length === 0) {
    submissionsList.innerHTML = `<p>No community spots added yet. Use the form to add your first pick!</p>`;
    return;
  }

  submissionsList.innerHTML = items
    .map(
      (item) => `
      <article class="spot-card">
        <div class="card-body">
          <h3>${item.name}</h3>
          <p><strong>${item.area}</strong> &bull; ${item.price}</p>
          <p>Must-Order: ${item.dish}</p>
          ${item.notes ? `<p><em>"${item.notes}"</em></p>` : ""}
        </div>
      </article>
    `
    )
    .join("");
}

if (suggestForm) {
  suggestForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#spot-name").value.trim();
    const area = document.querySelector("#spot-area").value;
    const priceInput = document.querySelector('input[name="priceTier"]:checked');
    const dish = document.querySelector("#spot-dish").value.trim();
    const notes = document.querySelector("#spot-notes").value.trim();

    if (!name || !area || !priceInput || !dish) {
      feedbackBox.innerHTML = `<p class="error-msg">Please fill in all required fields.</p>`;
      return;
    }

    const newSpot = {
      name,
      area,
      price: priceInput.value,
      dish,
      notes
    };

    const existing = getUserSubmissions();
    existing.unshift(newSpot);
    localStorage.setItem("phUserSpots", JSON.stringify(existing));

    feedbackBox.innerHTML = `<p class="success-msg">Thanks! <strong>${name}</strong> in ${area} has been added to your submissions list.</p>`;
    suggestForm.reset();
    renderSubmissions();
  });
}

renderSubmissions();
