const API_KEY = "fd770639";
const API_URL = "https://www.omdbapi.com/";

const searchInput = document.querySelector("#searchInput");
const clearButton = document.querySelector("#clearButton");
const moviesGrid = document.querySelector("#moviesGrid");
const statusElement = document.querySelector("#status");
const resultsTitle = document.querySelector("#resultsTitle");
const resultCount = document.querySelector("#resultCount");

let debounceTimer;
let activeController;

function showStatus(message, isError = false) {
  statusElement.textContent = message;
  statusElement.classList.toggle("error", isError);
  statusElement.hidden = false;
}

function clearResults() {
  moviesGrid.replaceChildren();
  resultCount.textContent = "";
}

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.alt = `Постер: ${movie.Title}`;
  poster.loading = "lazy";
  poster.src =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : "https://placehold.co/300x450/22222e/ffffff?text=No+Poster";

  poster.addEventListener(
    "error",
    () => {
      poster.src = "https://placehold.co/300x450/22222e/ffffff?text=No+Poster";
    },
    { once: true }
  );

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h3");
  title.textContent = movie.Title;

  const meta = document.createElement("div");
  meta.className = "movie-meta";

  const year = document.createElement("span");
  year.textContent = movie.Year;

  const type = document.createElement("span");
  type.className = "movie-type";

  const types = {
    movie: "Фільм",
    series: "Серіал",
    episode: "Епізод",
  };

  type.textContent = types[movie.Type] || movie.Type || "Інше";

  meta.append(year, type);
  info.append(title, meta);
  card.append(poster, info);

  return card;
}

async function searchMovies(query) {
  if (activeController) {
    activeController.abort();
  }

  const controller = new AbortController();
  activeController = controller;

  clearResults();

  if (!query) {
    resultsTitle.textContent = "Почни пошук";
    showStatus("Введи назву фільму, наприклад Batman або Avatar.");
    return;
  }

  if (API_KEY === "ВСТАВ_СВІЙ_API_КЛЮЧ") {
    showStatus("Спочатку додай свій API-ключ OMDb у файлі app.js.", true);
    return;
  }

  resultsTitle.textContent = `Результати: ${query}`;
  showStatus("Завантаження фільмів...");

  try {
    const params = new URLSearchParams({
      apikey: API_KEY,
      s: query,
      type: "movie",
    });

    const response = await fetch(`${API_URL}?${params}`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP помилка: ${response.status}`);
    }

    const data = await response.json();

    if (data.Response === "False") {
      showStatus(data.Error || "Фільми не знайдено.");
      return;
    }

    if (!data.Search || data.Search.length === 0) {
      showStatus("За цим запитом нічого не знайдено.");
      return;
    }

    const fragment = document.createDocumentFragment();

    data.Search.forEach((movie) => {
      fragment.appendChild(createMovieCard(movie));
    });

    moviesGrid.replaceChildren(fragment);
    statusElement.hidden = true;
    resultCount.textContent = `Знайдено: ${
      data.totalResults || data.Search.length
    }`;
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    console.error("Помилка пошуку фільмів:", error);
    showStatus(
      "Не вдалося завантажити фільми. Перевір інтернет або спробуй пізніше.",
      true
    );
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  const query = searchInput.value.trim();

  if (activeController) {
    activeController.abort();
    activeController = null;
  }

  debounceTimer = setTimeout(() => {
    searchMovies(query);
  }, 400);
});

clearButton.addEventListener("click", () => {
  clearTimeout(debounceTimer);
  searchInput.value = "";

  if (activeController) {
    activeController.abort();
    activeController = null;
  }

  clearResults();
  resultsTitle.textContent = "Почни пошук";
  showStatus("Введи назву фільму, щоб побачити результати.");
  searchInput.focus();
});
