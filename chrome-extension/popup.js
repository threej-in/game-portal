const SITE_ORIGIN = "https://threej.in";
const API_URL = `${SITE_ORIGIN}/api/games`;
const CACHE_KEY = "threejCatalogCache";
const CACHE_TIME_KEY = "threejCatalogCachedAt";
const FAVORITES_KEY = "threejFavoriteGames";
const RECENTS_KEY = "threejRecentGames";
const ADULT_KEY = "threejShowAdultGames";
const MAX_RECENTS = 12;

const statusEl = document.getElementById("status");
const cacheStatusEl = document.getElementById("cache-status");
const gridEl = document.getElementById("games-grid");
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const adultToggle = document.getElementById("adult-toggle");
const favoriteCount = document.getElementById("favorite-count");
const randomButton = document.getElementById("random-button");
const retryButton = document.getElementById("retry-button");
const template = document.getElementById("game-card-template");
const viewButtons = [...document.querySelectorAll("[data-view]")];

let games = [];
let favorites = new Set();
let recents = [];
let activeView = "all";
let usingCache = false;

function storageGet(keys) {
  return chrome.storage.local.get(keys);
}

function storageSet(values) {
  return chrome.storage.local.set(values);
}

function normalizeGame(game) {
  if (!game || typeof game.slug !== "string" || typeof game.title !== "string") {
    return null;
  }

  return {
    slug: game.slug,
    title: game.title,
    coverImage: typeof game.coverImage === "string" ? game.coverImage : "",
    shortDescription: typeof game.shortDescription === "string" ? game.shortDescription : "",
    categories: Array.isArray(game.categories) ? game.categories.filter((item) => typeof item === "string") : [],
    mobile: Boolean(game.mobile),
    ageRating: game.ageRating === "18+" ? "18+" : null,
    playUrl: typeof game.playUrl === "string" ? game.playUrl : `/play/${game.slug}`,
  };
}

function initials(title) {
  return title
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

function populateCategories() {
  const currentValue = categorySelect.value;
  const categories = [...new Set(games.flatMap((game) => game.categories))].sort((a, b) => a.localeCompare(b));

  categorySelect.replaceChildren(new Option("All categories", "all"));
  for (const category of categories) {
    categorySelect.add(new Option(category, category));
  }

  categorySelect.value = categories.includes(currentValue) ? currentValue : "all";
}

function getVisibleGames() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedCategory = categorySelect.value;
  const recentOrder = new Map(recents.map((slug, index) => [slug, index]));

  let visible = games.filter((game) => adultToggle.checked || game.ageRating !== "18+");

  if (activeView === "favorites") {
    visible = visible.filter((game) => favorites.has(game.slug));
  } else if (activeView === "recent") {
    visible = visible
      .filter((game) => recentOrder.has(game.slug))
      .sort((a, b) => recentOrder.get(a.slug) - recentOrder.get(b.slug));
  } else {
    visible = [...visible].sort((a, b) => a.title.localeCompare(b.title));
  }

  if (selectedCategory !== "all") {
    visible = visible.filter((game) => game.categories.includes(selectedCategory));
  }

  if (query) {
    visible = visible.filter((game) => {
      const haystack = `${game.title} ${game.shortDescription} ${game.categories.join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  return visible;
}

async function openGame(game) {
  recents = [game.slug, ...recents.filter((slug) => slug !== game.slug)].slice(0, MAX_RECENTS);
  await storageSet({ [RECENTS_KEY]: recents });
  chrome.tabs.create({ url: new URL(game.playUrl, SITE_ORIGIN).href });
}

async function toggleFavorite(slug) {
  if (favorites.has(slug)) {
    favorites.delete(slug);
  } else {
    favorites.add(slug);
  }

  await storageSet({ [FAVORITES_KEY]: [...favorites] });
  renderGames();
}

function renderGames() {
  const visible = getVisibleGames();
  gridEl.replaceChildren();
  favoriteCount.textContent = String(favorites.size);

  if (!visible.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = activeView === "favorites"
      ? "No saved games match these filters. Save a game to keep it here."
      : activeView === "recent"
        ? "No recently played games match these filters."
        : "No games match your search and filters.";
    gridEl.appendChild(empty);
  } else {
    for (const game of visible) {
      const fragment = template.content.cloneNode(true);
      const card = fragment.querySelector(".game-card");
      const launchButton = fragment.querySelector(".launch-button");
      const coverWrap = fragment.querySelector(".cover-wrap");
      const image = fragment.querySelector(".game-cover");
      const fallback = fragment.querySelector(".cover-fallback");
      const ageBadge = fragment.querySelector(".age-badge");
      const title = fragment.querySelector(".game-title");
      const category = fragment.querySelector(".game-category");
      const saveButton = fragment.querySelector(".save-button");

      image.src = new URL(game.coverImage, SITE_ORIGIN).href;
      image.alt = `${game.title} cover`;
      image.addEventListener("error", () => coverWrap.classList.add("has-error"));
      fallback.textContent = initials(game.title);
      title.textContent = game.title;
      category.textContent = game.categories[0] || (game.mobile ? "Mobile game" : "Browser game");
      ageBadge.hidden = game.ageRating !== "18+";
      launchButton.title = `Play ${game.title}`;
      launchButton.setAttribute("aria-label", `Play ${game.title}`);
      launchButton.addEventListener("click", () => openGame(game));

      const isFavorite = favorites.has(game.slug);
      saveButton.textContent = isFavorite ? "Saved" : "Save";
      saveButton.setAttribute("aria-pressed", String(isFavorite));
      saveButton.setAttribute("aria-label", `${isFavorite ? "Remove" : "Add"} ${game.title} ${isFavorite ? "from" : "to"} saved games`);
      saveButton.addEventListener("click", () => toggleFavorite(game.slug));

      card.dataset.slug = game.slug;
      gridEl.appendChild(fragment);
    }
  }

  const hiddenAdultCount = adultToggle.checked ? 0 : games.filter((game) => game.ageRating === "18+").length;
  const adultNote = hiddenAdultCount ? `; ${hiddenAdultCount} adult ${hiddenAdultCount === 1 ? "title" : "titles"} hidden` : "";
  statusEl.textContent = `${visible.length} ${visible.length === 1 ? "game" : "games"}${adultNote}`;
}

async function loadPreferences() {
  const stored = await storageGet([FAVORITES_KEY, RECENTS_KEY, ADULT_KEY]);
  favorites = new Set(Array.isArray(stored[FAVORITES_KEY]) ? stored[FAVORITES_KEY] : []);
  recents = Array.isArray(stored[RECENTS_KEY]) ? stored[RECENTS_KEY].slice(0, MAX_RECENTS) : [];
  adultToggle.checked = stored[ADULT_KEY] === true;
}

async function loadGames() {
  statusEl.textContent = "Loading games...";
  retryButton.hidden = true;
  usingCache = false;

  try {
    const response = await fetch(API_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Catalog request failed with ${response.status}`);
    }

    const payload = await response.json();
    games = (Array.isArray(payload.games) ? payload.games : []).map(normalizeGame).filter(Boolean);
    await storageSet({ [CACHE_KEY]: games, [CACHE_TIME_KEY]: Date.now() });
    cacheStatusEl.textContent = "Live catalog";
  } catch (error) {
    console.error(error);
    const stored = await storageGet([CACHE_KEY, CACHE_TIME_KEY]);
    games = (Array.isArray(stored[CACHE_KEY]) ? stored[CACHE_KEY] : []).map(normalizeGame).filter(Boolean);

    if (!games.length) {
      statusEl.textContent = "Could not load the game catalog.";
      cacheStatusEl.textContent = "Offline";
      retryButton.hidden = false;
      gridEl.replaceChildren();
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "Connect to the internet and retry to load the Threej catalog.";
      gridEl.appendChild(empty);
      return;
    }

    usingCache = true;
    const cachedAt = Number(stored[CACHE_TIME_KEY]);
    cacheStatusEl.textContent = Number.isFinite(cachedAt)
      ? `Cached ${new Date(cachedAt).toLocaleDateString()}`
      : "Cached catalog";
    retryButton.hidden = false;
  }

  populateCategories();
  renderGames();
}

searchInput.addEventListener("input", renderGames);
categorySelect.addEventListener("change", renderGames);
retryButton.addEventListener("click", loadGames);

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    activeView = button.dataset.view;
    for (const candidate of viewButtons) {
      candidate.classList.toggle("is-active", candidate === button);
    }
    renderGames();
  });
}

adultToggle.addEventListener("change", async () => {
  if (adultToggle.checked) {
    const confirmed = window.confirm("Show games marked 18+? These titles may contain mature themes and are intended for adults only.");
    if (!confirmed) {
      adultToggle.checked = false;
      return;
    }
  }

  await storageSet({ [ADULT_KEY]: adultToggle.checked });
  renderGames();
});

randomButton.addEventListener("click", () => {
  const candidates = getVisibleGames();
  if (!candidates.length) {
    statusEl.textContent = "No games are available with the current filters.";
    return;
  }

  const game = candidates[Math.floor(Math.random() * candidates.length)];
  openGame(game);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

async function initialize() {
  await loadPreferences();
  await loadGames();
  if (!usingCache) {
    searchInput.focus();
  }
}

initialize();
