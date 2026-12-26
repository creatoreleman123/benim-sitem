/* =========================================================
   Two Seats — Vanilla JS Movie Review & Watchlist App
   ========================================================= */

(() => {
  "use strict";

  const STORAGE_KEY = "twoSeatsMovies_v1";

  const GENRE_THEMES = {
    Animation: { c1: "#f08a3c", c2: "#b84452", motif: "✦" },
    "Sci-Fi": { c1: "#2a6f8a", c2: "#26335d", motif: "✧" },
    Romance: { c1: "#d95f76", c2: "#8f3353", motif: "♥" },
    Drama: { c1: "#c96a4b", c2: "#5b3228", motif: "◈" },
    Comedy: { c1: "#e69c2e", c2: "#c2553a", motif: "☀" },
    Thriller: { c1: "#584b6b", c2: "#282338", motif: "❖" },
    Action: { c1: "#d94e3b", c2: "#702424", motif: "⚡" },
    Fantasy: { c1: "#6a63b8", c2: "#392e6b", motif: "★" },
    Mystery: { c1: "#3d6b6d", c2: "#21363c", motif: "◐" },
    Horror: { c1: "#912f3c", c2: "#33141c", motif: "☾" },
    Adventure: { c1: "#3b8a6b", c2: "#1f4d45", motif: "▲" },
    Crime: { c1: "#7d513b", c2: "#33221c", motif: "◆" },
    Documentary: { c1: "#4d7c8a", c2: "#2f4858", motif: "◉" },
    Musical: { c1: "#cf5b8e", c2: "#6b3178", motif: "♪" },
    Indie: { c1: "#bd7b42", c2: "#634636", motif: "✿" },
  };

  const SAMPLE_MOVIES = [
    {
      id: "sample-spirited-away",
      title: "Spirited Away",
      year: 2001,
      genre: "Animation",
      posterUrl: "",
      status: "watched",
      dateWatched: "2026-11-18",
      myRating: 9.5,
      herRating: 10,
      myReview:
        "Every single frame feels hand-painted with magic. The quiet train ride over the water gave me chills all over again.",
      herReview:
        "Instant comfort movie forever. I could happily live in that bathhouse world — Joe Hisaishi's score made me tear up.",
      createdAt: "2026-11-18T21:30:00.000Z",
    },
    {
      id: "sample-dune-part-two",
      title: "Dune: Part Two",
      year: 2024,
      genre: "Sci-Fi",
      posterUrl: "",
      status: "watched",
      dateWatched: "2026-12-05",
      myRating: 10,
      herRating: 8.5,
      myReview:
        "Absolute cinema from start to finish. The sound design during the sandworm sequence practically shook the couch.",
      herReview:
        "Gorgeous visuals and Rebecca Ferguson steals every scene, even if I needed a quick lore recap halfway through!",
      createdAt: "2026-12-05T22:15:00.000Z",
    },
    {
      id: "sample-past-lives",
      title: "Past Lives",
      year: 2023,
      genre: "Romance",
      posterUrl: "",
      status: "watched",
      dateWatched: "2026-12-19",
      myRating: 8.5,
      herRating: 9.5,
      myReview:
        "Quietly devastating in the best way. That final walk down the street stayed with both of us for days.",
      herReview:
        "So tender, honest, and beautifully acted. We sat through the whole credits talking about 'in-yun' over tea.",
      createdAt: "2026-12-19T23:00:00.000Z",
    },
  ];

  // App State
  const state = {
    movies: [],
    statusFilter: "all",
    searchQuery: "",
    genreFilter: "all",
    sortBy: "avg-desc",
    activeDetailId: null,
    topMovieId: null,
    pendingImportMovies: null,
  };

  // DOM References
  const els = {
    // Header & Import/Export
    addMovieBtn: document.getElementById("addMovieBtn"),
    exportBtn: document.getElementById("exportBtn"),
    importBtn: document.getElementById("importBtn"),
    importFileInput: document.getElementById("importFileInput"),

    // Stats
    statWatchedCount: document.getElementById("statWatchedCount"),
    statWatchlistCount: document.getElementById("statWatchlistCount"),
    statOverallAvg: document.getElementById("statOverallAvg"),
    statAvgSplit: document.getElementById("statAvgSplit"),
    statTopCard: document.getElementById("statTopCard"),
    statTopTitle: document.getElementById("statTopTitle"),
    statTopBadge: document.getElementById("statTopBadge"),

    // Controls
    statusTabs: document.querySelectorAll(".status-tab"),
    countAll: document.getElementById("countAll"),
    countWatched: document.getElementById("countWatched"),
    countWatchlist: document.getElementById("countWatchlist"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    genreFilter: document.getElementById("genreFilter"),
    sortSelect: document.getElementById("sortSelect"),
    resultsMeta: document.getElementById("resultsMeta"),

    // Grid & Empty State
    movieGrid: document.getElementById("movieGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyDesc: document.getElementById("emptyDesc"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    emptyAddBtn: document.getElementById("emptyAddBtn"),
    restoreSamplesBtn: document.getElementById("restoreSamplesBtn"),

    // Detail Modal
    detailModal: document.getElementById("detailModal"),
    detailPosterSlot: document.getElementById("detailPosterSlot"),
    detailStatusBadge: document.getElementById("detailStatusBadge"),
    detailGenreBadge: document.getElementById("detailGenreBadge"),
    detailYearBadge: document.getElementById("detailYearBadge"),
    detailTitle: document.getElementById("detailTitle"),
    detailDate: document.getElementById("detailDate"),
    detailRatingsBox: document.getElementById("detailRatingsBox"),
    detailAvgValue: document.getElementById("detailAvgValue"),
    detailAgreementTag: document.getElementById("detailAgreementTag"),
    detailMyScore: document.getElementById("detailMyScore"),
    detailHerScore: document.getElementById("detailHerScore"),
    detailMyBar: document.getElementById("detailMyBar"),
    detailHerBar: document.getElementById("detailHerBar"),
    detailMyReview: document.getElementById("detailMyReview"),
    detailHerReview: document.getElementById("detailHerReview"),
    deleteConfirmBar: document.getElementById("deleteConfirmBar"),
    cancelDeleteBtn: document.getElementById("cancelDeleteBtn"),
    confirmDeleteBtn: document.getElementById("confirmDeleteBtn"),
    detailMarkWatchedBtn: document.getElementById("detailMarkWatchedBtn"),
    detailEditBtn: document.getElementById("detailEditBtn"),
    detailDeleteBtn: document.getElementById("detailDeleteBtn"),

    // Form Modal
    formModal: document.getElementById("formModal"),
    formModalTitle: document.getElementById("formModalTitle"),
    movieForm: document.getElementById("movieForm"),
    movieIdInput: document.getElementById("movieIdInput"),
    statusRadios: document.querySelectorAll('input[name="status"]'),
    titleInput: document.getElementById("titleInput"),
    titleError: document.getElementById("titleError"),
    yearInput: document.getElementById("yearInput"),
    genreInput: document.getElementById("genreInput"),
    posterInput: document.getElementById("posterInput"),
    posterPreviewMini: document.getElementById("posterPreviewMini"),
    watchedFieldsSection: document.getElementById("watchedFieldsSection"),
    dateWatchedInput: document.getElementById("dateWatchedInput"),
    formLiveAvg: document.getElementById("formLiveAvg"),
    myRatingEnabled: document.getElementById("myRatingEnabled"),
    myRatingNumber: document.getElementById("myRatingNumber"),
    myRatingRange: document.getElementById("myRatingRange"),
    herRatingEnabled: document.getElementById("herRatingEnabled"),
    herRatingNumber: document.getElementById("herRatingNumber"),
    herRatingRange: document.getElementById("herRatingRange"),
    myReviewLabel: document.getElementById("myReviewLabel"),
    herReviewLabel: document.getElementById("herReviewLabel"),
    myReviewInput: document.getElementById("myReviewInput"),
    herReviewInput: document.getElementById("herReviewInput"),
    saveMovieBtn: document.getElementById("saveMovieBtn"),

    // Import Modal
    importModal: document.getElementById("importModal"),
    importSummaryText: document.getElementById("importSummaryText"),
    importMergeBtn: document.getElementById("importMergeBtn"),
    importReplaceBtn: document.getElementById("importReplaceBtn"),

    // Toasts
    toastContainer: document.getElementById("toastContainer"),
  };

  /* =========================================================
     Helpers & Formatting
     ========================================================= */

  function generateId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }
    return `movie-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  function todayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function sanitizeRating(value) {
    if (value === null || value === undefined || value === "") return null;
    const num = Number(value);
    if (!Number.isFinite(num)) return null;
    const clamped = Math.min(10, Math.max(1, num));
    return Math.round(clamped * 2) / 2;
  }

  function isValidImageUrl(url) {
    if (typeof url !== "string") return false;
    const trimmed = url.trim();
    if (!trimmed) return false;
    return /^(https?:\/\/|data:image\/)/i.test(trimmed);
  }

  function computeAverage(movie) {
    if (movie.status === "watchlist") return null;
    const ratings = [];
    if (typeof movie.myRating === "number") ratings.push(movie.myRating);
    if (typeof movie.herRating === "number") ratings.push(movie.herRating);
    if (ratings.length === 0) return null;
    return ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
  }

  function formatIndividualScore(score) {
    if (typeof score !== "number") return "—";
    return Number.isInteger(score) ? String(score) : score.toFixed(1);
  }

  function formatAvgScore(avg) {
    if (typeof avg !== "number") return "—";
    return avg.toFixed(1);
  }

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-");
    if (parts.length !== 3) return isoDate;
    const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(dateObj.getTime())) return isoDate;
    return dateObj.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getGenreTheme(genre) {
    return GENRE_THEMES[genre] || { c1: "#d96b52", c2: "#6f2c3f", motif: "✦" };
  }

  function normalizeMovie(raw) {
    if (!raw || typeof raw !== "object") return null;
    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    if (!title) return null;

    const status = raw.status === "watchlist" ? "watchlist" : "watched";
    const yearNum = Number(raw.year);
    const year =
      Number.isInteger(yearNum) && yearNum >= 1888 && yearNum <= 2035 ? yearNum : null;
    const genre =
      typeof raw.genre === "string" && raw.genre.trim() ? raw.genre.trim() : "Drama";
    const posterUrl =
      typeof raw.posterUrl === "string" && isValidImageUrl(raw.posterUrl)
        ? raw.posterUrl.trim()
        : "";
    const dateWatched =
      status === "watched" && typeof raw.dateWatched === "string" && /^\d{4}-\d{2}-\d{2}$/.test(raw.dateWatched)
        ? raw.dateWatched
        : "";

    return {
      id: typeof raw.id === "string" && raw.id.trim() ? raw.id.trim() : generateId(),
      title: title.slice(0, 140),
      year,
      genre: genre.slice(0, 40),
      posterUrl,
      status,
      dateWatched,
      myRating: status === "watched" ? sanitizeRating(raw.myRating) : null,
      herRating: status === "watched" ? sanitizeRating(raw.herRating) : null,
      myReview: typeof raw.myReview === "string" ? raw.myReview.trim().slice(0, 1000) : "",
      herReview: typeof raw.herReview === "string" ? raw.herReview.trim().slice(0, 1000) : "",
      createdAt:
        typeof raw.createdAt === "string" && raw.createdAt
          ? raw.createdAt
          : new Date().toISOString(),
    };
  }

  /* =========================================================
     Storage
     ========================================================= */

  function loadMovies() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === null) {
        const seeded = SAMPLE_MOVIES.map((m) => ({ ...m }));
        saveMovies(seeded);
        return seeded;
      }
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.map(normalizeMovie).filter(Boolean);
    } catch (err) {
      console.error("Failed to read movies from localStorage:", err);
      return SAMPLE_MOVIES.map((m) => ({ ...m }));
    }
  }

  function saveMovies(movies) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    } catch (err) {
      console.error("Failed to save movies to localStorage:", err);
      showToast("Could not save to browser storage.", true);
    }
  }

  /* =========================================================
     Poster Element Builder (URL + Stylish Fallback)
     ========================================================= */

  function createFallbackPosterElement(movie) {
    const theme = getGenreTheme(movie.genre);
    const wrap = document.createElement("div");
    wrap.className = "poster-fallback";
    wrap.style.setProperty("--poster-c1", theme.c1);
    wrap.style.setProperty("--poster-c2", theme.c2);

    wrap.innerHTML = `
      <div class="poster-fallback-top"></div>
      <div class="poster-fallback-center">
        <div class="poster-fallback-motif" aria-hidden="true">${escapeHtml(theme.motif)}</div>
        <div class="poster-fallback-title">${escapeHtml(movie.title)}</div>
      </div>
      <div class="poster-fallback-bottom">
        ${movie.year ? escapeHtml(String(movie.year)) : escapeHtml(movie.genre)}
      </div>
    `;
    return wrap;
  }

  function mountPoster(container, movie, imgClassName = "") {
    container.innerHTML = "";
    if (isValidImageUrl(movie.posterUrl)) {
      const img = document.createElement("img");
      img.src = movie.posterUrl;
      img.alt = `${movie.title} poster`;
      img.loading = "lazy";
      if (imgClassName) img.className = imgClassName;
      img.addEventListener("error", () => {
        container.innerHTML = "";
        container.appendChild(createFallbackPosterElement(movie));
      });
      container.appendChild(img);
    } else {
      container.appendChild(createFallbackPosterElement(movie));
    }
  }

  /* =========================================================
     Rendering: Stats, Genre Options, Grid
     ========================================================= */

  function renderStats() {
    const watched = state.movies.filter((m) => m.status === "watched");
    const watchlist = state.movies.filter((m) => m.status === "watchlist");

    // Counts
    els.statWatchedCount.textContent = String(watched.length);
    els.statWatchlistCount.textContent =
      watchlist.length === 1 ? "1 on watchlist" : `${watchlist.length} on watchlist`;

    els.countAll.textContent = String(state.movies.length);
    els.countWatched.textContent = String(watched.length);
    els.countWatchlist.textContent = String(watchlist.length);

    // Overall average + individual split
    const ratedWatched = watched
      .map((m) => ({ movie: m, avg: computeAverage(m) }))
      .filter((item) => item.avg !== null);

    if (ratedWatched.length > 0) {
      const overallAvg =
        ratedWatched.reduce((sum, item) => sum + item.avg, 0) / ratedWatched.length;
      els.statOverallAvg.textContent = `${overallAvg.toFixed(1)} / 10`;

      const myRatings = watched.map((m) => m.myRating).filter((r) => typeof r === "number");
      const herRatings = watched.map((m) => m.herRating).filter((r) => typeof r === "number");
      const myAvg =
        myRatings.length > 0
          ? (myRatings.reduce((a, b) => a + b, 0) / myRatings.length).toFixed(1)
          : "—";
      const herAvg =
        herRatings.length > 0
          ? (herRatings.reduce((a, b) => a + b, 0) / herRatings.length).toFixed(1)
          : "—";
      els.statAvgSplit.textContent = `Me: ${myAvg} · Her: ${herAvg}`;
    } else {
      els.statOverallAvg.textContent = "—";
      els.statAvgSplit.textContent = "Rate movies to see average";
    }

    // Top-rated together (prefer movies rated by BOTH)
    const bothRated = watched.filter(
      (m) => typeof m.myRating === "number" && typeof m.herRating === "number"
    );
    const topPool = bothRated.length > 0 ? bothRated : ratedWatched.map((x) => x.movie);

    if (topPool.length > 0) {
      const sortedTop = [...topPool].sort((a, b) => {
        const avgDiff = (computeAverage(b) ?? -1) - (computeAverage(a) ?? -1);
        if (Math.abs(avgDiff) > 0.001) return avgDiff;
        // Tie-breaker: closer agreement between both ratings
        const gapA =
          typeof a.myRating === "number" && typeof a.herRating === "number"
            ? Math.abs(a.myRating - a.herRating)
            : 99;
        const gapB =
          typeof b.myRating === "number" && typeof b.herRating === "number"
            ? Math.abs(b.myRating - b.herRating)
            : 99;
        if (gapA !== gapB) return gapA - gapB;
        return (b.dateWatched || "").localeCompare(a.dateWatched || "");
      });

      const champion = sortedTop[0];
      const championAvg = computeAverage(champion);
      state.topMovieId = champion.id;
      els.statTopTitle.textContent = champion.title;
      els.statTopBadge.textContent = `★ ${formatAvgScore(championAvg)}`;
      els.statTopBadge.hidden = false;
      els.statTopCard.classList.remove("is-empty");
      els.statTopCard.setAttribute("aria-label", `Open our highest rated movie: ${champion.title}`);
    } else {
      state.topMovieId = null;
      els.statTopTitle.textContent = "No rated movies yet";
      els.statTopBadge.hidden = true;
      els.statTopCard.classList.add("is-empty");
      els.statTopCard.setAttribute("aria-label", "No highest rated movie yet");
    }
  }

  function renderGenreFilterOptions() {
    const currentSelection = state.genreFilter;
    const genres = Array.from(new Set(state.movies.map((m) => m.genre).filter(Boolean))).sort((a, b) =>
      a.localeCompare(b)
    );

    els.genreFilter.innerHTML = `<option value="all">All Genres</option>`;
    for (const genre of genres) {
      const option = document.createElement("option");
      option.value = genre;
      option.textContent = genre;
      els.genreFilter.appendChild(option);
    }

    if (currentSelection !== "all" && genres.includes(currentSelection)) {
      els.genreFilter.value = currentSelection;
    } else {
      state.genreFilter = "all";
      els.genreFilter.value = "all";
    }
  }

  function getFilteredAndSortedMovies() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.movies.filter((movie) => {
      if (state.statusFilter !== "all" && movie.status !== state.statusFilter) {
        return false;
      }
      if (state.genreFilter !== "all" && movie.genre !== state.genreFilter) {
        return false;
      }
      if (query) {
        const haystack = [
          movie.title,
          movie.genre,
          movie.year ? String(movie.year) : "",
          movie.myReview,
          movie.herReview,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (state.sortBy) {
        case "avg-desc": {
          const avgA = computeAverage(a);
          const avgB = computeAverage(b);
          if (avgA === null && avgB === null) return b.createdAt.localeCompare(a.createdAt);
          if (avgA === null) return 1;
          if (avgB === null) return -1;
          if (avgB !== avgA) return avgB - avgA;
          return a.title.localeCompare(b.title);
        }
        case "my-desc": {
          const valA = typeof a.myRating === "number" ? a.myRating : -1;
          const valB = typeof b.myRating === "number" ? b.myRating : -1;
          if (valB !== valA) return valB - valA;
          return (computeAverage(b) ?? -1) - (computeAverage(a) ?? -1);
        }
        case "her-desc": {
          const valA = typeof a.herRating === "number" ? a.herRating : -1;
          const valB = typeof b.herRating === "number" ? b.herRating : -1;
          if (valB !== valA) return valB - valA;
          return (computeAverage(b) ?? -1) - (computeAverage(a) ?? -1);
        }
        case "date-desc": {
          const dateA = a.dateWatched || "";
          const dateB = b.dateWatched || "";
          if (dateA && !dateB) return -1;
          if (!dateA && dateB) return 1;
          if (dateB !== dateA) return dateB.localeCompare(dateA);
          return b.createdAt.localeCompare(a.createdAt);
        }
        default:
          return 0;
      }
    });

    return sorted;
  }

  function createMovieCard(movie) {
    const avg = computeAverage(movie);
    const isWatchlist = movie.status === "watchlist";

    const card = document.createElement("article");
    card.className = "movie-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open details for ${movie.title}`);
    card.dataset.movieId = movie.id;

    // Poster wrapper
    const posterWrap = document.createElement("div");
    posterWrap.className = "card-poster-wrap";

    const posterMedia = document.createElement("div");
    posterMedia.style.width = "100%";
    posterMedia.style.height = "100%";
    mountPoster(posterMedia, movie, "card-poster-img");
    posterWrap.appendChild(posterMedia);

    // Floating overlay badges
    const badgesOverlay = document.createElement("div");
    badgesOverlay.className = "poster-badges";

    const genreBadge = document.createElement("span");
    genreBadge.className = "genre-pill";
    genreBadge.textContent = movie.genre;
    badgesOverlay.appendChild(genreBadge);

    if (isWatchlist) {
      const wlBadge = document.createElement("span");
      wlBadge.className = "watchlist-pill";
      wlBadge.textContent = "Watchlist";
      badgesOverlay.appendChild(wlBadge);
    } else if (avg !== null) {
      const scoreBadge = document.createElement("span");
      scoreBadge.className = "score-pill";
      scoreBadge.innerHTML = `<span aria-hidden="true">★</span> ${escapeHtml(formatAvgScore(avg))}`;
      badgesOverlay.appendChild(scoreBadge);
    }

    posterWrap.appendChild(badgesOverlay);
    card.appendChild(posterWrap);

    // Card Body
    const body = document.createElement("div");
    body.className = "card-body";

    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";
    titleRow.innerHTML = `
      <h3 class="card-title">${escapeHtml(movie.title)}</h3>
      ${movie.year ? `<span class="card-year">${escapeHtml(String(movie.year))}</span>` : ""}
    `;
    body.appendChild(titleRow);

    // Date line
    const dateLine = document.createElement("p");
    dateLine.className = "card-date";
    if (isWatchlist) {
      dateLine.textContent = "Saved for movie night";
    } else if (movie.dateWatched) {
      dateLine.textContent = `Watched ${formatDate(movie.dateWatched)}`;
    } else {
      dateLine.textContent = "Watched together";
    }
    body.appendChild(dateLine);

    // Ratings Row (for watched movies)
    if (!isWatchlist) {
      const ratingsRow = document.createElement("div");
      ratingsRow.className = "card-ratings-row";
      ratingsRow.innerHTML = `
        <span class="mini-rating mini-rating-me" title="My Rating">
          Me <strong>${escapeHtml(formatIndividualScore(movie.myRating))}</strong>
        </span>
        <span class="mini-rating mini-rating-her" title="Her Rating">
          Her <strong>${escapeHtml(formatIndividualScore(movie.herRating))}</strong>
        </span>
        <span class="mini-rating mini-rating-avg" title="Combined Average">
          Avg <strong>${escapeHtml(formatAvgScore(avg))}</strong>
        </span>
      `;
      body.appendChild(ratingsRow);
    }

    // Review teaser
    const snippetSource = movie.myReview || movie.herReview;
    if (snippetSource) {
      const preview = document.createElement("p");
      preview.className = "card-review-preview";
      preview.textContent = `“${snippetSource}”`;
      body.appendChild(preview);
    } else if (isWatchlist) {
      const cta = document.createElement("span");
      cta.className = "card-watchlist-cta";
      cta.textContent = "Click to view or mark as watched →";
      body.appendChild(cta);
    }

    card.appendChild(body);

    const openHandler = () => openDetailModal(movie.id);
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });

    return card;
  }

  function renderMovieGrid() {
    const list = getFilteredAndSortedMovies();
    els.movieGrid.innerHTML = "";

    const hasFiltersActive =
      state.statusFilter !== "all" ||
      state.genreFilter !== "all" ||
      state.searchQuery.trim() !== "";

    if (state.movies.length === 0) {
      els.resultsMeta.textContent = "";
      els.emptyState.hidden = false;
      els.emptyTitle.textContent = "Your movie journal is empty";
      els.emptyDesc.textContent =
        "Start logging movies you've watched together or build your shared watchlist for upcoming movie nights.";
      els.emptyResetBtn.hidden = true;
      els.restoreSamplesBtn.hidden = false;
      return;
    }

    if (list.length === 0) {
      els.resultsMeta.textContent = "0 movies found";
      els.emptyState.hidden = false;
      els.emptyTitle.textContent = "No movies match your filters";
      els.emptyDesc.textContent =
        "Try clearing your search or switching genres to see the rest of your list.";
      els.emptyResetBtn.hidden = !hasFiltersActive;
      els.restoreSamplesBtn.hidden = true;
      return;
    }

    els.emptyState.hidden = true;
    els.resultsMeta.textContent =
      list.length === state.movies.length
        ? `Showing all ${list.length} ${list.length === 1 ? "movie" : "movies"}`
        : `Showing ${list.length} of ${state.movies.length} movies`;

    const fragment = document.createDocumentFragment();
    for (const movie of list) {
      fragment.appendChild(createMovieCard(movie));
    }
    els.movieGrid.appendChild(fragment);
  }

  function renderAll() {
    renderStats();
    renderGenreFilterOptions();
    renderMovieGrid();
  }

  /* =========================================================
     Modal Utilities
     ========================================================= */

  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    const anyOpen = [els.detailModal, els.formModal, els.importModal].some((m) => !m.hidden);
    if (!anyOpen) {
      document.body.classList.remove("modal-open");
    }
  }

  /* =========================================================
     Detail Modal
     ========================================================= */

  function getAgreementLabel(myRating, herRating) {
    if (typeof myRating !== "number" || typeof herRating !== "number") {
      return "Waiting on both ratings";
    }
    const diff = Math.abs(myRating - herRating);
    if (diff === 0) return "Exact match!";
    if (diff <= 0.5) return "Basically twins!";
    if (diff <= 1.5) return "Close agreement";
    return "Fun debate!";
  }

  function openDetailModal(movieId) {
    const movie = state.movies.find((m) => m.id === movieId);
    if (!movie) return;

    state.activeDetailId = movie.id;
    const isWatchlist = movie.status === "watchlist";
    const avg = computeAverage(movie);

    mountPoster(els.detailPosterSlot, movie);

    els.detailStatusBadge.textContent = isWatchlist ? "Watchlist" : "Watched Together";
    els.detailStatusBadge.className = `badge ${isWatchlist ? "badge-watchlist" : "badge-watched"}`;

    els.detailGenreBadge.textContent = movie.genre;
    if (movie.year) {
      els.detailYearBadge.textContent = String(movie.year);
      els.detailYearBadge.hidden = false;
    } else {
      els.detailYearBadge.hidden = true;
    }

    els.detailTitle.textContent = movie.title;
    if (isWatchlist) {
      els.detailDate.textContent = "On our Want to Watch list";
    } else if (movie.dateWatched) {
      els.detailDate.textContent = `Watched together on ${formatDate(movie.dateWatched)}`;
    } else {
      els.detailDate.textContent = "Watched together";
    }

    // Ratings box
    if (isWatchlist) {
      els.detailRatingsBox.hidden = true;
    } else {
      els.detailRatingsBox.hidden = false;
      els.detailAvgValue.textContent = formatAvgScore(avg);
      els.detailAgreementTag.textContent = getAgreementLabel(movie.myRating, movie.herRating);

      els.detailMyScore.textContent =
        typeof movie.myRating === "number" ? `${formatIndividualScore(movie.myRating)} / 10` : "Not rated";
      els.detailHerScore.textContent =
        typeof movie.herRating === "number" ? `${formatIndividualScore(movie.herRating)} / 10` : "Not rated";

      els.detailMyBar.style.width =
        typeof movie.myRating === "number" ? `${movie.myRating * 10}%` : "0%";
      els.detailHerBar.style.width =
        typeof movie.herRating === "number" ? `${movie.herRating * 10}%` : "0%";
    }

    // Reviews
    if (movie.myReview) {
      els.detailMyReview.textContent = movie.myReview;
      els.detailMyReview.classList.remove("is-empty");
    } else {
      els.detailMyReview.textContent = isWatchlist
        ? "No notes added yet."
        : "No review written yet.";
      els.detailMyReview.classList.add("is-empty");
    }

    if (movie.herReview) {
      els.detailHerReview.textContent = movie.herReview;
      els.detailHerReview.classList.remove("is-empty");
    } else {
      els.detailHerReview.textContent = isWatchlist
        ? "No notes added yet."
        : "No review written yet.";
      els.detailHerReview.classList.add("is-empty");
    }

    els.detailMarkWatchedBtn.hidden = !isWatchlist;
    els.deleteConfirmBar.hidden = true;

    openModal(els.detailModal);
  }

  /* =========================================================
     Add / Edit Movie Modal
     ========================================================= */

  function getSelectedFormStatus() {
    const checked = document.querySelector('input[name="status"]:checked');
    return checked ? checked.value : "watched";
  }

  function setSelectedFormStatus(status) {
    els.statusRadios.forEach((radio) => {
      radio.checked = radio.value === status;
    });
    syncFormStatusUI();
  }

  function syncFormStatusUI() {
    const isWatchlist = getSelectedFormStatus() === "watchlist";
    els.watchedFieldsSection.hidden = isWatchlist;
    els.myReviewLabel.textContent = isWatchlist ? "My Notes" : "My Review";
    els.herReviewLabel.textContent = isWatchlist ? "Her Notes" : "Her Review";
    updateLiveFormAverage();
  }

  function syncRatingControlState(person) {
    const enabled = person === "me" ? els.myRatingEnabled.checked : els.herRatingEnabled.checked;
    const rangeEl = person === "me" ? els.myRatingRange : els.herRatingRange;
    const numEl = person === "me" ? els.myRatingNumber : els.herRatingNumber;
    const cardEl = rangeEl.closest(".rating-control-card");

    rangeEl.disabled = !enabled;
    numEl.disabled = !enabled;
    if (cardEl) {
      cardEl.classList.toggle("is-disabled", !enabled);
    }
    updateLiveFormAverage();
  }

  function updateLiveFormAverage() {
    if (getSelectedFormStatus() === "watchlist") {
      els.formLiveAvg.textContent = "—";
      return;
    }
    const myVal = els.myRatingEnabled.checked ? sanitizeRating(els.myRatingNumber.value) : null;
    const herVal = els.herRatingEnabled.checked ? sanitizeRating(els.herRatingNumber.value) : null;
    const vals = [myVal, herVal].filter((v) => typeof v === "number");
    if (vals.length === 0) {
      els.formLiveAvg.textContent = "—";
      return;
    }
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    els.formLiveAvg.textContent = `★ ${avg.toFixed(1)}`;
  }

  function updatePosterMiniPreview() {
    const url = els.posterInput.value.trim();
    els.posterPreviewMini.innerHTML = "";
    if (!isValidImageUrl(url)) {
      els.posterPreviewMini.innerHTML = "<span>Auto</span>";
      return;
    }
    const img = document.createElement("img");
    img.src = url;
    img.alt = "Poster preview";
    img.addEventListener("error", () => {
      els.posterPreviewMini.innerHTML = "<span>Fallback</span>";
    });
    els.posterPreviewMini.appendChild(img);
  }

  function ensureGenreInSelect(genre) {
    const exists = Array.from(els.genreInput.options).some((opt) => opt.value === genre);
    if (!exists && genre) {
      const opt = document.createElement("option");
      opt.value = genre;
      opt.textContent = genre;
      els.genreInput.appendChild(opt);
    }
  }

  function openFormModal(movie = null, options = {}) {
    const isEditing = Boolean(movie);
    const forceWatched = Boolean(options.markAsWatched);

    els.movieForm.reset();
    els.titleError.hidden = true;

    if (isEditing) {
      els.formModalTitle.textContent = forceWatched ? "Mark as Watched & Rate" : "Edit Movie";
      els.saveMovieBtn.textContent = "Save Changes";
      els.movieIdInput.value = movie.id;
      els.titleInput.value = movie.title;
      els.yearInput.value = movie.year ?? "";
      ensureGenreInSelect(movie.genre);
      els.genreInput.value = movie.genre;
      els.posterInput.value = movie.posterUrl || "";

      const targetStatus = forceWatched ? "watched" : movie.status;
      setSelectedFormStatus(targetStatus);
      els.dateWatchedInput.value =
        movie.dateWatched || (targetStatus === "watched" ? todayIso() : "");

      const myHasRating = typeof movie.myRating === "number";
      els.myRatingEnabled.checked = forceWatched ? true : myHasRating;
      const myVal = myHasRating ? movie.myRating : 8.5;
      els.myRatingRange.value = String(myVal);
      els.myRatingNumber.value = String(myVal);

      const herHasRating = typeof movie.herRating === "number";
      els.herRatingEnabled.checked = forceWatched ? true : herHasRating;
      const herVal = herHasRating ? movie.herRating : 8.5;
      els.herRatingRange.value = String(herVal);
      els.herRatingNumber.value = String(herVal);

      els.myReviewInput.value = movie.myReview || "";
      els.herReviewInput.value = movie.herReview || "";
    } else {
      els.formModalTitle.textContent = "Add a Movie";
      els.saveMovieBtn.textContent = "Save Movie";
      els.movieIdInput.value = "";
      setSelectedFormStatus(state.statusFilter === "watchlist" ? "watchlist" : "watched");
      els.dateWatchedInput.value = todayIso();

      els.myRatingEnabled.checked = true;
      els.myRatingRange.value = "8.5";
      els.myRatingNumber.value = "8.5";

      els.herRatingEnabled.checked = true;
      els.herRatingRange.value = "8.5";
      els.herRatingNumber.value = "8.5";
    }

    syncRatingControlState("me");
    syncRatingControlState("her");
    updatePosterMiniPreview();
    openModal(els.formModal);
    setTimeout(() => els.titleInput.focus(), 50);
  }

  function handleFormSubmit(event) {
    event.preventDefault();

    const title = els.titleInput.value.trim();
    if (!title) {
      els.titleError.hidden = false;
      els.titleInput.focus();
      return;
    }
    els.titleError.hidden = true;

    const status = getSelectedFormStatus();
    const yearRaw = els.yearInput.value.trim();
    const yearParsed = yearRaw ? Number(yearRaw) : null;
    const year =
      Number.isInteger(yearParsed) && yearParsed >= 1888 && yearParsed <= 2035
        ? yearParsed
        : null;

    const editingId = els.movieIdInput.value.trim();
    const existing = editingId ? state.movies.find((m) => m.id === editingId) : null;

    const movieRecord = {
      id: existing ? existing.id : generateId(),
      title: title.slice(0, 140),
      year,
      genre: els.genreInput.value || "Drama",
      posterUrl: isValidImageUrl(els.posterInput.value) ? els.posterInput.value.trim() : "",
      status,
      dateWatched: status === "watched" ? els.dateWatchedInput.value || "" : "",
      myRating:
        status === "watched" && els.myRatingEnabled.checked
          ? sanitizeRating(els.myRatingNumber.value)
          : null,
      herRating:
        status === "watched" && els.herRatingEnabled.checked
          ? sanitizeRating(els.herRatingNumber.value)
          : null,
      myReview: els.myReviewInput.value.trim().slice(0, 1000),
      herReview: els.herReviewInput.value.trim().slice(0, 1000),
      createdAt: existing ? existing.createdAt : new Date().toISOString(),
    };

    if (existing) {
      state.movies = state.movies.map((m) => (m.id === existing.id ? movieRecord : m));
      showToast(`Updated “${movieRecord.title}”`);
    } else {
      state.movies = [movieRecord, ...state.movies];
      showToast(`Added “${movieRecord.title}”`);
    }

    saveMovies(state.movies);
    renderAll();
    closeModal(els.formModal);
  }

  function handleDeleteMovie(movieId) {
    const movie = state.movies.find((m) => m.id === movieId);
    if (!movie) return;

    state.movies = state.movies.filter((m) => m.id !== movieId);
    saveMovies(state.movies);
    closeModal(els.detailModal);
    renderAll();
    showToast(`Deleted “${movie.title}”`);
  }

  /* =========================================================
     Export & Import JSON
     ========================================================= */

  function exportDataAsJson() {
    const payload = {
      app: "two-seats-movie-journal",
      version: 1,
      exportedAt: new Date().toISOString(),
      movies: state.movies,
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `two-seats-movies-${todayIso()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast(`Exported ${state.movies.length} ${state.movies.length === 1 ? "movie" : "movies"} as JSON`);
  }

  function handleImportFileSelected(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawList = Array.isArray(parsed)
          ? parsed
          : parsed && Array.isArray(parsed.movies)
            ? parsed.movies
            : null;

        if (!rawList) {
          showToast("Invalid JSON format. Expected a movie list.", true);
          return;
        }

        const cleaned = rawList.map(normalizeMovie).filter(Boolean);
        if (cleaned.length === 0) {
          showToast("No valid movie entries found in that file.", true);
          return;
        }

        state.pendingImportMovies = cleaned;
        els.importSummaryText.textContent = `Found ${cleaned.length} ${
          cleaned.length === 1 ? "movie" : "movies"
        } in “${file.name}”. Would you like to merge them with your current list (${
          state.movies.length
        }) or replace everything?`;
        openModal(els.importModal);
      } catch (err) {
        console.error("Import error:", err);
        showToast("Could not read JSON file. Please check the file format.", true);
      }
    };
    reader.onerror = () => {
      showToast("Failed to read selected file.", true);
    };
    reader.readAsText(file);
  }

  function applyImport(mode) {
    const incoming = state.pendingImportMovies;
    if (!Array.isArray(incoming) || incoming.length === 0) return;

    if (mode === "replace") {
      state.movies = incoming;
      showToast(`Imported ${incoming.length} ${incoming.length === 1 ? "movie" : "movies"} (replaced list)`);
    } else {
      // Merge: match by id or case-insensitive title + year
      const merged = [...state.movies];
      let addedCount = 0;
      let updatedCount = 0;

      for (const item of incoming) {
        const idx = merged.findIndex(
          (m) =>
            m.id === item.id ||
            (m.title.toLowerCase() === item.title.toLowerCase() && m.year === item.year)
        );
        if (idx >= 0) {
          merged[idx] = { ...item, id: merged[idx].id };
          updatedCount += 1;
        } else {
          merged.push(item);
          addedCount += 1;
        }
      }

      state.movies = merged;
      showToast(`Merged list: ${addedCount} added, ${updatedCount} updated`);
    }

    state.pendingImportMovies = null;
    saveMovies(state.movies);
    renderAll();
    closeModal(els.importModal);
  }

  /* =========================================================
     Toast Notifications
     ========================================================= */

  function showToast(message, isError = false) {
    const toast = document.createElement("div");
    toast.className = `toast${isError ? " toast-error" : ""}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 220ms ease, transform 220ms ease";
      setTimeout(() => toast.remove(), 240);
    }, 3000);
  }

  /* =========================================================
     Event Wiring
     ========================================================= */

  function bindEvents() {
    // Header buttons
    els.addMovieBtn.addEventListener("click", () => openFormModal());
    els.emptyAddBtn.addEventListener("click", () => openFormModal());
    els.exportBtn.addEventListener("click", exportDataAsJson);
    els.importBtn.addEventListener("click", () => els.importFileInput.click());
    els.importFileInput.addEventListener("change", handleImportFileSelected);

    // Restore samples button (shown only if list is completely empty)
    els.restoreSamplesBtn.addEventListener("click", () => {
      state.movies = SAMPLE_MOVIES.map((m) => ({ ...m }));
      saveMovies(state.movies);
      renderAll();
      showToast("Restored 3 sample movies");
    });

    // Top-rated stat card click
    const openTopMovie = () => {
      if (state.topMovieId) openDetailModal(state.topMovieId);
    };
    els.statTopCard.addEventListener("click", openTopMovie);
    els.statTopCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTopMovie();
      }
    });

    // Status filter tabs
    els.statusTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.statusFilter = tab.dataset.status || "all";
        els.statusTabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle("active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });
        renderMovieGrid();
      });
    });

    // Search
    els.searchInput.addEventListener("input", () => {
      state.searchQuery = els.searchInput.value;
      els.clearSearchBtn.hidden = state.searchQuery.length === 0;
      renderMovieGrid();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.clearSearchBtn.hidden = true;
      renderMovieGrid();
      els.searchInput.focus();
    });

    // Genre & Sort
    els.genreFilter.addEventListener("change", () => {
      state.genreFilter = els.genreFilter.value;
      renderMovieGrid();
    });

    els.sortSelect.addEventListener("change", () => {
      state.sortBy = els.sortSelect.value;
      renderMovieGrid();
    });

    // Reset filters
    els.emptyResetBtn.addEventListener("click", () => {
      state.statusFilter = "all";
      state.genreFilter = "all";
      state.searchQuery = "";
      els.searchInput.value = "";
      els.clearSearchBtn.hidden = true;
      els.genreFilter.value = "all";
      els.statusTabs.forEach((t) => {
        const isAll = t.dataset.status === "all";
        t.classList.toggle("active", isAll);
        t.setAttribute("aria-selected", String(isAll));
      });
      renderMovieGrid();
    });

    // Detail modal actions
    els.detailEditBtn.addEventListener("click", () => {
      const movie = state.movies.find((m) => m.id === state.activeDetailId);
      if (!movie) return;
      closeModal(els.detailModal);
      openFormModal(movie);
    });

    els.detailMarkWatchedBtn.addEventListener("click", () => {
      const movie = state.movies.find((m) => m.id === state.activeDetailId);
      if (!movie) return;
      closeModal(els.detailModal);
      openFormModal(movie, { markAsWatched: true });
    });

    els.detailDeleteBtn.addEventListener("click", () => {
      els.deleteConfirmBar.hidden = false;
    });

    els.cancelDeleteBtn.addEventListener("click", () => {
      els.deleteConfirmBar.hidden = true;
    });

    els.confirmDeleteBtn.addEventListener("click", () => {
      if (state.activeDetailId) {
        handleDeleteMovie(state.activeDetailId);
      }
    });

    // Form status radios
    els.statusRadios.forEach((radio) => {
      radio.addEventListener("change", syncFormStatusUI);
    });

    // Form rating sliders & number inputs sync
    els.myRatingRange.addEventListener("input", () => {
      els.myRatingNumber.value = els.myRatingRange.value;
      updateLiveFormAverage();
    });

    els.myRatingNumber.addEventListener("input", () => {
      const v = Number(els.myRatingNumber.value);
      if (Number.isFinite(v) && v >= 1 && v <= 10) {
        els.myRatingRange.value = String(v);
      }
      updateLiveFormAverage();
    });

    els.myRatingNumber.addEventListener("blur", () => {
      const snapped = sanitizeRating(els.myRatingNumber.value) ?? 8.5;
      els.myRatingNumber.value = String(snapped);
      els.myRatingRange.value = String(snapped);
      updateLiveFormAverage();
    });

    els.herRatingRange.addEventListener("input", () => {
      els.herRatingNumber.value = els.herRatingRange.value;
      updateLiveFormAverage();
    });

    els.herRatingNumber.addEventListener("input", () => {
      const v = Number(els.herRatingNumber.value);
      if (Number.isFinite(v) && v >= 1 && v <= 10) {
        els.herRatingRange.value = String(v);
      }
      updateLiveFormAverage();
    });

    els.herRatingNumber.addEventListener("blur", () => {
      const snapped = sanitizeRating(els.herRatingNumber.value) ?? 8.5;
      els.herRatingNumber.value = String(snapped);
      els.herRatingRange.value = String(snapped);
      updateLiveFormAverage();
    });

    els.myRatingEnabled.addEventListener("change", () => syncRatingControlState("me"));
    els.herRatingEnabled.addEventListener("change", () => syncRatingControlState("her"));

    // Live poster preview
    els.posterInput.addEventListener("input", updatePosterMiniPreview);

    // Title error clear on typing
    els.titleInput.addEventListener("input", () => {
      if (els.titleInput.value.trim()) {
        els.titleError.hidden = true;
      }
    });

    // Form submit
    els.movieForm.addEventListener("submit", handleFormSubmit);

    // Import modal buttons
    els.importMergeBtn.addEventListener("click", () => applyImport("merge"));
    els.importReplaceBtn.addEventListener("click", () => applyImport("replace"));

    // Close modal buttons & backdrop click
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        if (modal) closeModal(modal);
      });
    });

    [els.detailModal, els.formModal, els.importModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    // Escape key closes topmost open modal
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!els.importModal.hidden) closeModal(els.importModal);
      else if (!els.formModal.hidden) closeModal(els.formModal);
      else if (!els.detailModal.hidden) closeModal(els.detailModal);
    });
  }

  /* =========================================================
     Bootstrap
     ========================================================= */

  function init() {
    state.movies = loadMovies();
    bindEvents();
    renderAll();
  }

  init();
})();
