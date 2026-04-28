const movieDatabase = {
  Romantic: [
    {
      title: "Rocky Aur Rani Kii Prem Kahaani",
      year: 2023,
      rating: 6.6,
      description: "A colorful family romance with plenty of drama, music, and emotional moments."
    },
    {
      title: "Satyaprem Ki Katha",
      year: 2023,
      rating: 6.8,
      description: "A heartfelt love story that mixes romance with family emotions and healing."
    },
    {
      title: "Shiddat",
      year: 2021,
      rating: 7.6,
      description: "An intense romance about passion, longing, and going to extremes for love."
    },
    {
      title: "Hasee Toh Phasee",
      year: 2014,
      rating: 6.8,
      description: "A quirky romantic film with charming performances and a fresh love story."
    },
    {
      title: "Barfi!",
      year: 2012,
      rating: 8.1,
      description: "A sweet and emotional romantic drama with memorable characters and warmth."
    },
    {
      title: "Jab We Met",
      year: 2007,
      rating: 7.9,
      description: "A beloved Hindi romance with humor, heart, and a feel-good journey."
    },
    {
      title: "Veer-Zaara",
      year: 2004,
      rating: 7.8,
      description: "A classic cross-border love story filled with emotion, music, and sacrifice."
    }
  ],
  Action: [
    {
      title: "Fighter",
      year: 2024,
      rating: 6.4,
      description: "A high-energy aerial action film with patriotism, large-scale visuals, and drama."
    },
    {
      title: "Jawan",
      year: 2023,
      rating: 7.0,
      description: "A mass entertainer packed with action, emotion, and crowd-pleasing moments."
    },
    {
      title: "Pathaan",
      year: 2023,
      rating: 6.5,
      description: "A fast-paced spy action film with stylish stunts and globe-trotting thrills."
    },
    {
      title: "War",
      year: 2019,
      rating: 6.5,
      description: "A sleek action thriller with big set pieces, twists, and stylish combat."
    },
    {
      title: "Baby",
      year: 2015,
      rating: 7.9,
      description: "A tense mission-based action thriller with strong performances and sharp pacing."
    },
    {
      title: "Ghajini",
      year: 2008,
      rating: 7.3,
      description: "A revenge-driven action drama with intensity, emotion, and a memorable lead role."
    }
  ],
  Suspense: [
    {
      title: "Merry Christmas",
      year: 2024,
      rating: 7.0,
      description: "A moody suspense thriller built around secrets, tension, and unexpected turns."
    },
    {
      title: "Drishyam 2",
      year: 2022,
      rating: 8.2,
      description: "A gripping family thriller full of clever misdirection and sustained suspense."
    },
    {
      title: "Haseen Dillruba",
      year: 2021,
      rating: 6.9,
      description: "A twisted relationship thriller with mystery, obsession, and dark surprises."
    },
    {
      title: "Andhadhun",
      year: 2018,
      rating: 8.2,
      description: "A smart, unpredictable suspense film with dark humor and constant twists."
    },
    {
      title: "Kahaani",
      year: 2012,
      rating: 8.1,
      description: "A sharp mystery thriller led by a determined search through Kolkata."
    },
    {
      title: "A Wednesday!",
      year: 2008,
      rating: 8.1,
      description: "A tightly written suspense drama powered by tension and strong performances."
    }
  ],
  Horror: [
    {
      title: "Shaitaan",
      year: 2024,
      rating: 6.7,
      description: "A tense supernatural horror thriller with dark energy and disturbing moments."
    },
    {
      title: "Munjya",
      year: 2024,
      rating: 6.3,
      description: "A horror-comedy with a rooted folklore setup and entertaining spooky beats."
    },
    {
      title: "Bhoot Police",
      year: 2021,
      rating: 5.3,
      description: "A lighter horror-comedy with ghost hunting, humor, and spooky action."
    },
    {
      title: "Tumbbad",
      year: 2018,
      rating: 8.2,
      description: "A richly atmospheric horror fantasy with folklore, greed, and unforgettable visuals."
    },
    {
      title: "1920",
      year: 2008,
      rating: 6.4,
      description: "A classic Hindi haunted-house film with possession, suspense, and gothic mood."
    },
    {
      title: "Raaz",
      year: 2002,
      rating: 6.6,
      description: "A popular supernatural horror film known for its eerie tone and songs."
    }
  ],
  Comedy: [
    {
      title: "Crew",
      year: 2024,
      rating: 6.2,
      description: "A stylish comedy with sharp humor, lively characters, and a fun heist setup."
    },
    {
      title: "Madgaon Express",
      year: 2024,
      rating: 7.2,
      description: "A chaotic comedy adventure full of friendship, confusion, and wild situations."
    },
    {
      title: "JugJugg Jeeyo",
      year: 2022,
      rating: 6.2,
      description: "A family comedy-drama that mixes relationship issues with light entertainment."
    },
    {
      title: "Bareilly Ki Barfi",
      year: 2017,
      rating: 7.5,
      description: "A charming small-town romantic comedy with lovable characters and playful energy."
    },
    {
      title: "Fukrey",
      year: 2013,
      rating: 6.9,
      description: "A cult favorite comedy driven by quirky friends, hustle, and nonstop fun."
    },
    {
      title: "Hera Pheri",
      year: 2000,
      rating: 8.2,
      description: "A timeless Hindi comedy packed with confusion, iconic scenes, and brilliant timing."
    }
  ],
  "Sci-Fi": [
    {
      title: "Attack: Part 1",
      year: 2022,
      rating: 6.8,
      description: "A futuristic action sci-fi film built around AI support and a super-soldier concept."
    },
    {
      title: "Cargo",
      year: 2019,
      rating: 6.2,
      description: "A quiet and original Hindi sci-fi film set in space with a human emotional core."
    },
    {
      title: "Mr. X",
      year: 2015,
      rating: 4.5,
      description: "A sci-fi thriller about invisibility, revenge, and a darker superhero-style premise."
    },
    {
      title: "Krrish 3",
      year: 2013,
      rating: 5.3,
      description: "A superhero sci-fi blockbuster with powers, spectacle, and large-scale action."
    },
    {
      title: "Ra.One",
      year: 2011,
      rating: 4.7,
      description: "A big-screen sci-fi entertainer centered on gaming, technology, and digital villains."
    },
    {
      title: "Krrish",
      year: 2006,
      rating: 6.4,
      description: "A popular Hindi sci-fi superhero film that blends emotion, powers, and adventure."
    }
  ]
};

const filters = [
  { id: "new", label: "New", matcher: (movie) => movie.year >= 2022 },
  { id: "old", label: "Old", matcher: (movie) => movie.year < 2010 },
  { id: "range2020_2026", label: "2020-2026", matcher: (movie) => movie.year >= 2020 && movie.year <= 2026 },
  { id: "range2010_2020", label: "2010-2020", matcher: (movie) => movie.year >= 2010 && movie.year <= 2020 }
];

const ratingFilters = [
  { id: "eight_plus", label: "8+", matcher: (movie) => movie.rating >= 8 },
  { id: "seven_range", label: "7-7.9", matcher: (movie) => movie.rating >= 7 && movie.rating < 8 },
  { id: "six_range", label: "6-6.9", matcher: (movie) => movie.rating >= 6 && movie.rating < 7 },
  { id: "below_six", label: "Below 6", matcher: (movie) => movie.rating < 6 }
];

const state = {
  selectedGenre: "",
  selectedFilter: "",
  selectedRating: ""
};

const genreButtonsContainer = document.getElementById("genreButtons");
const filterButtonsContainer = document.getElementById("filterButtons");
const ratingButtonsContainer = document.getElementById("ratingButtons");
const resultsContainer = document.getElementById("resultsContainer");
const resultsMessage = document.getElementById("resultsMessage");
const selectedGenreText = document.getElementById("selectedGenre");
const selectedFilterText = document.getElementById("selectedFilter");
const selectedRatingText = document.getElementById("selectedRating");
const resetButton = document.getElementById("resetButton");

function createButton(label, onClick, isDisabled = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "choice-button";
  button.textContent = label;
  button.disabled = isDisabled;
  button.addEventListener("click", onClick);
  return button;
}

function renderGenreButtons() {
  genreButtonsContainer.innerHTML = "";

  Object.keys(movieDatabase).forEach((genre) => {
    const button = createButton(genre, () => {
      state.selectedGenre = genre;
      state.selectedFilter = "";
      state.selectedRating = "";
      updateSelectionLabels();
      renderGenreButtons();
      renderFilterButtons();
      renderRatingButtons();
      renderResults();
    });

    if (state.selectedGenre === genre) {
      button.classList.add("active");
    }

    genreButtonsContainer.appendChild(button);
  });
}

function renderFilterButtons() {
  filterButtonsContainer.innerHTML = "";

  filters.forEach((filter) => {
    const isDisabled = !state.selectedGenre;
    const button = createButton(filter.label, () => {
      state.selectedFilter = filter.id;
      state.selectedRating = "";
      updateSelectionLabels();
      renderFilterButtons();
      renderRatingButtons();
      renderResults();
    }, isDisabled);

    if (state.selectedFilter === filter.id) {
      button.classList.add("active");
    }

    filterButtonsContainer.appendChild(button);
  });
}

function renderRatingButtons() {
  ratingButtonsContainer.innerHTML = "";

  ratingFilters.forEach((ratingFilter) => {
    const isDisabled = !state.selectedGenre || !state.selectedFilter;
    const button = createButton(ratingFilter.label, () => {
      state.selectedRating = ratingFilter.id;
      updateSelectionLabels();
      renderRatingButtons();
      renderResults();
    }, isDisabled);

    if (state.selectedRating === ratingFilter.id) {
      button.classList.add("active");
    }

    ratingButtonsContainer.appendChild(button);
  });
}

function updateSelectionLabels() {
  selectedGenreText.textContent = state.selectedGenre || "None";

  const activeFilter = filters.find((filter) => filter.id === state.selectedFilter);
  selectedFilterText.textContent = activeFilter ? activeFilter.label : "None";

  const activeRating = ratingFilters.find((ratingFilter) => ratingFilter.id === state.selectedRating);
  selectedRatingText.textContent = activeRating ? activeRating.label : "None";
}

function getFilteredMovies() {
  if (!state.selectedGenre || !state.selectedFilter || !state.selectedRating) {
    return [];
  }

  const selectedMovies = movieDatabase[state.selectedGenre] || [];
  const filterConfig = filters.find((filter) => filter.id === state.selectedFilter);
  const ratingConfig = ratingFilters.find((ratingFilter) => ratingFilter.id === state.selectedRating);

  return selectedMovies.filter((movie) => {
    return filterConfig && ratingConfig && filterConfig.matcher(movie) && ratingConfig.matcher(movie);
  });
}

function renderResults() {
  resultsContainer.innerHTML = "";

  if (!state.selectedGenre) {
    resultsMessage.textContent = "Start by selecting a genre.";
    return;
  }

  if (!state.selectedFilter) {
    resultsMessage.textContent = `You picked ${state.selectedGenre}. Now choose a period to see recommendations.`;
    return;
  }

  if (!state.selectedRating) {
    resultsMessage.textContent = `You picked ${state.selectedGenre} and ${selectedFilterText.textContent}. Now choose a rating.`;
    return;
  }

  const filteredMovies = getFilteredMovies();

  if (!filteredMovies.length) {
    resultsMessage.textContent = `No ${state.selectedGenre.toLowerCase()} movies were found for this selection. Try a different period or rating.`;
    return;
  }

  resultsMessage.textContent = `${filteredMovies.length} recommendation(s) found for ${state.selectedGenre} with rating ${selectedRatingText.textContent}.`;

  filteredMovies.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.innerHTML = `
      <div class="movie-meta">
        <span class="movie-year">${movie.year}</span>
        <span class="movie-rating">Rating ${movie.rating.toFixed(1)}</span>
      </div>
      <h3>${movie.title}</h3>
      <p>${movie.description}</p>
    `;
    resultsContainer.appendChild(card);
  });
}

resetButton.addEventListener("click", () => {
  state.selectedGenre = "";
  state.selectedFilter = "";
  state.selectedRating = "";
  updateSelectionLabels();
  renderGenreButtons();
  renderFilterButtons();
  renderRatingButtons();
  renderResults();
});

renderGenreButtons();
renderFilterButtons();
renderRatingButtons();
updateSelectionLabels();
renderResults();
