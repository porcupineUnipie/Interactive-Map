const spots = [
  {
    id: 1,
    shortName: "Garin Farm",
    name: "Garin Farm",
    place: "San Joaquin",
    bestFor: "Faith tourism, family day trips, and panoramic hilltop views",
    location:
      "Barangay Purok 2, San Joaquin · Approx. 1.5 hours southwest of Iloilo City",
    description:
      'Garin Farm combines an inland resort, an interactive agriculture farm, and a pilgrimage site in one sprawling estate. Fish, kayak, and zip-line at the base before ascending the 480-step biblical staircase. At the summit, the blindingly white "Heaven on Earth" tunnel leads to a towering Divine Mercy Cross overlooking southern Iloilo.',
    source:
      "Lakwatsero · Garin Farm: A Unique Journey in Southern Iloilo",
    image: "assets/spots/garin-farm.jpg",
    x: 22,
    y: 71,
    accent: "#F46D4D",
  },
  {
    id: 2,
    shortName: "Bucari",
    name: "Bucari Pine Forest",
    place: "Leon",
    bestFor: "Cool mountain weather, camping, and sunrise trekking",
    location:
      "Barangay Bucari, Leon · Approx. 1.5 hours northwest of Iloilo City",
    description:
      'Dubbed the "Summer Capital of Iloilo," Bucari sits roughly 1,600 meters above sea level. Hike to Mansiga View Deck for sweeping valley and rice-terrace views, camp overnight beneath Benguet pines, or pick fresh strawberries at nearby highland farms.',
    source: "Municipality of Leon · Bucari Pine Forest",
    image: "assets/spots/bucari.jpg",
    x: 39,
    y: 45,
    accent: "#E9A63A",
  },
  {
    id: 3,
    shortName: "Molo Church",
    name: "Molo Church / St. Anne Parish",
    place: "Iloilo City",
    bestFor: "Heritage architecture, history buffs, and local food pairing",
    location: "Molo District, Iloilo City",
    description:
      'Built in 1831 from coral stone and egg whites, Molo Church is a Gothic-Renaissance landmark known for twin red spires and all-female saints lining its pillars—earning it the moniker "The Feminist Church." Visit at golden hour, then cross the plaza for Pancit Molo and local baked goods.',
    source: "Explore Iloilo · Molo Church: A feminist church in the Philippines",
    image: "assets/spots/molo.jpg",
    x: 57,
    y: 66,
    accent: "#9276E8",
  },
  {
    id: 4,
    shortName: "Gigantes",
    name: "Islas de Gigantes",
    place: "Carles",
    bestFor: "Island hopping, dramatic karst cliffs, and fresh seafood",
    location:
      "Off the coast of Carles · Approx. 3–4 hours from Iloilo City, plus a boat ride",
    description:
      "At the province's northeastern tip, this remote archipelago is prized for limestone formations, hidden lagoons, and white sandbars. Island-hop to Cabugao Gamay, Tangke Saltwater Lagoon, Bantigue Sandbar, and Antonia Beach—then finish with a generous lunch of steamed scallops.",
    source:
      "Explore Iloilo · Gigantes Islands Guide for First Time Travelers",
    image: "assets/spots/gigantes.webp",
    x: 82,
    y: 25,
    accent: "#28AFA0",
  },
  {
    id: 5,
    shortName: "Esplanade",
    name: "Iloilo River Esplanade",
    place: "Iloilo City",
    bestFor: "Sunset strolls, morning jogs, and riverside dining",
    location:
      "Along the Iloilo River · Carpenter's Bridge to Iloilo Bridge",
    description:
      "Spanning over nine kilometers, the Iloilo River Esplanade is the Philippines' longest linear park and a model of urban river rehabilitation. Mangroves, viewing decks, and public art make it a favorite at dawn and dusk, with waterfront cafés nearby for a post-walk merienda.",
    source: "Wikipedia · Iloilo River Esplanade",
    image: "assets/spots/esplanade.jpg",
    x: 64,
    y: 53,
    accent: "#3A83D4",
  },
];

const arrowIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14M14 7l5 5-5 5"></path>
  </svg>`;

const locationIcon = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"></path>
    <circle cx="12" cy="10" r="2.5"></circle>
  </svg>`;

let selectedId = 1;

const pinsContainer = document.querySelector("#map-pins");
const destinationPanel = document.querySelector("#destination-panel");
const spotsList = document.querySelector("#spots-list");

document.querySelectorAll('[data-icon="arrow"]').forEach((element) => {
  element.innerHTML = arrowIcon;
});

function getSelectedSpot() {
  return spots.find((spot) => spot.id === selectedId) || spots[0];
}

function renderPins() {
  pinsContainer.innerHTML = spots
    .map((spot) => {
      const active = selectedId === spot.id;
      const label = active
        ? `<span class="pin-photo-card">
            <img class="pin-photo-image" src="${spot.image}" alt="" />
            <span class="pin-photo-name">${spot.shortName}</span>
          </span>`
        : `<span class="pin-label">${spot.shortName}</span>`;

      return `
        <button
          type="button"
          class="map-pin${active ? " is-active" : ""}"
          style="left:${spot.x}%;top:${spot.y}%;--pin-color:${spot.accent}"
          aria-label="View ${spot.name} in ${spot.place}"
          aria-pressed="${active}"
          data-spot-id="${spot.id}"
        >
          ${label}
          <span class="pin-head">${spot.id}</span>
          <span class="pin-tail"></span>
          <span class="pin-pulse"></span>
        </button>`;
    })
    .join("");
}

function renderDestinationPanel() {
  const selected = getSelectedSpot();

  destinationPanel.innerHTML = `
    <div>
      <div class="destination-kicker">
        <span>Destination</span>
        <strong>0${selected.id}</strong>
      </div>
      <figure class="panel-photo spot-photo-reveal">
        <img
          src="${selected.image}"
          alt="${selected.name} in ${selected.place}"
        />
        <figcaption>${selected.shortName} · ${selected.place}</figcaption>
      </figure>
      <p class="destination-place">${selected.place}</p>
      <h2>${selected.name}</h2>
      <div class="destination-location">
        <span class="icon">${locationIcon}</span>
        <span>${selected.location}</span>
      </div>
      <p class="destination-description">${selected.description}</p>
    </div>
    <div class="destination-actions">
      <div class="best-for">
        <p>Best for</p>
        <span>${selected.bestFor}</span>
      </div>
      <button id="read-notes" type="button" class="notes-button">
        Read the field notes
        <span class="icon">${arrowIcon}</span>
      </button>
    </div>`;
}

function renderFieldNotes() {
  spotsList.innerHTML = spots
    .map((spot) => {
      const active = selectedId === spot.id;
      const details = active
        ? `<div class="field-details">
            <figure class="field-photo">
              <img
                src="${spot.image}"
                alt="${spot.name} in ${spot.place}"
              />
            </figure>
            <p class="field-description">${spot.description}</p>
            <div class="field-meta">
              <p class="field-location">
                <span class="icon">${locationIcon}</span>
                <span>${spot.location}</span>
              </p>
              <p class="source">Image reference: ${spot.source}</p>
            </div>
          </div>`
        : "";

      return `
        <article id="spot-${spot.id}" class="spot-card${active ? " is-active" : ""}">
          <button
            type="button"
            class="spot-summary"
            aria-label="Select ${spot.name} on the map"
            data-spot-id="${spot.id}"
          >
            <span class="spot-number">0${spot.id}</span>
            <span class="spot-title">
              <strong>${spot.name}</strong>
              <small>${spot.place}</small>
            </span>
            <span class="spot-best">${spot.bestFor}</span>
            <span class="icon spot-arrow">${arrowIcon}</span>
          </button>
          ${details}
        </article>`;
    })
    .join("");
}

function render() {
  renderPins();
  renderDestinationPanel();
  renderFieldNotes();
}

function selectSpot(id) {
  selectedId = Number(id);
  render();
}

document.addEventListener("click", (event) => {
  const selector = event.target.closest("[data-spot-id]");
  if (selector) {
    selectSpot(selector.dataset.spotId);
    return;
  }

  if (event.target.closest("#read-notes")) {
    document.querySelector(`#spot-${selectedId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
});

render();
