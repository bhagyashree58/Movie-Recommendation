const movieDatabase = {
  Hindi: {
    Romantic: [
      {
        title: "Rocky Aur Rani Kii Prem Kahaani",
        year: 2023,
        rating: 6.6,
        description: "A colorful family romance with music, drama, and emotional clashes."
      },
      {
        title: "Satyaprem Ki Katha",
        year: 2023,
        rating: 6.8,
        description: "A heartfelt love story that blends romance with healing and family emotion."
      },
      {
        title: "Shiddat",
        year: 2021,
        rating: 7.6,
        description: "An intense romance about longing, obsession, and going all in for love."
      },
      {
        title: "Hasee Toh Phasee",
        year: 2014,
        rating: 6.8,
        description: "A quirky romantic film with charming chemistry and lighthearted energy."
      },
      {
        title: "Barfi!",
        year: 2012,
        rating: 8.1,
        description: "A sweet and emotional romance full of warmth, humor, and memorable characters."
      },
      {
        title: "Jab We Met",
        year: 2007,
        rating: 7.9,
        description: "A beloved feel-good romance with humor, heart, and a life-changing journey."
      },
      {
        title: "Veer-Zaara",
        year: 2004,
        rating: 7.8,
        description: "A classic cross-border love story built on sacrifice, music, and emotion."
      }
    ],
    Action: [
      {
        title: "Fighter",
        year: 2024,
        rating: 6.4,
        description: "A large-scale aerial action drama with patriotic stakes and slick visuals."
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
        description: "A globe-trotting spy action film driven by stylish stunts and speed."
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
        description: "A sharp mission-based thriller with strong performances and steady tension."
      },
      {
        title: "Ghajini",
        year: 2008,
        rating: 7.3,
        description: "A revenge-driven action drama with intensity, emotion, and a memorable lead."
      }
    ],
    Suspense: [
      {
        title: "Merry Christmas",
        year: 2024,
        rating: 7.0,
        description: "A moody suspense film built around secrets, tension, and unexpected turns."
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
        description: "A smart, unpredictable thriller with dark humor and constant reversals."
      },
      {
        title: "Kahaani",
        year: 2012,
        rating: 8.1,
        description: "A sharp mystery thriller anchored by a relentless search through Kolkata."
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
        description: "A horror-comedy rooted in folklore with entertaining spooky beats."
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
        description: "An atmospheric horror fantasy about greed, folklore, and haunting visuals."
      },
      {
        title: "1920",
        year: 2008,
        rating: 6.4,
        description: "A gothic haunted-house film filled with possession, dread, and suspense."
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
        description: "A stylish comedy with lively characters, sharp humor, and a fun setup."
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
        description: "A charming small-town comedy with lovable characters and playful energy."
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
        description: "A timeless comedy packed with confusion, iconic scenes, and brilliant timing."
      }
    ],
    "Sci-Fi": [
      {
        title: "Attack: Part 1",
        year: 2022,
        rating: 6.8,
        description: "A futuristic action sci-fi film built around AI support and super-soldier tech."
      },
      {
        title: "Cargo",
        year: 2019,
        rating: 6.2,
        description: "A quiet and original space-set film with a distinctly human emotional core."
      },
      {
        title: "Mr. X",
        year: 2015,
        rating: 4.5,
        description: "A sci-fi thriller about invisibility, revenge, and a darker hero premise."
      },
      {
        title: "Krrish 3",
        year: 2013,
        rating: 5.3,
        description: "A superhero sci-fi blockbuster with powers, spectacle, and big action."
      },
      {
        title: "Ra.One",
        year: 2011,
        rating: 4.7,
        description: "A large-scale sci-fi entertainer centered on gaming and digital villains."
      },
      {
        title: "Krrish",
        year: 2006,
        rating: 6.4,
        description: "A popular superhero film that blends emotion, powers, and adventure."
      }
    ]
  },
  Tamil: {
    Romantic: [
      {
        title: "96",
        year: 2018,
        rating: 8.5,
        description: "A tender, nostalgic romance about unfinished love and lingering memories."
      },
      {
        title: "Oh My Kadavule",
        year: 2020,
        rating: 8.1,
        description: "A warm romantic fantasy about friendship, second chances, and fate."
      },
      {
        title: "Ok Kanmani",
        year: 2015,
        rating: 7.8,
        description: "A breezy urban romance with charm, music, and modern relationship questions."
      },
      {
        title: "Vinnaithaandi Varuvaayaa",
        year: 2010,
        rating: 8.1,
        description: "An emotional romance remembered for its music, longing, and chemistry."
      }
    ],
    Action: [
      {
        title: "Leo",
        year: 2023,
        rating: 7.2,
        description: "A slick action drama that mixes family tension with explosive payoffs."
      },
      {
        title: "Vikram",
        year: 2022,
        rating: 8.3,
        description: "A high-intensity action thriller loaded with style, momentum, and star power."
      },
      {
        title: "Kaithi",
        year: 2019,
        rating: 8.4,
        description: "A relentless night-long action thriller with urgency and raw energy."
      },
      {
        title: "Thuppakki",
        year: 2012,
        rating: 8.1,
        description: "A sharp military action film with intelligence, pace, and memorable set pieces."
      },
      {
        title: "Ghilli",
        year: 2004,
        rating: 8.1,
        description: "A fan-favorite action entertainer with speed, humor, and mass appeal."
      }
    ],
    Suspense: [
      {
        title: "Por Thozhil",
        year: 2023,
        rating: 8.0,
        description: "A focused investigation thriller with strong tension and smart character work."
      },
      {
        title: "Ratsasan",
        year: 2018,
        rating: 8.3,
        description: "A chilling serial-killer thriller known for tension and gripping pacing."
      },
      {
        title: "Dhuruvangal Pathinaaru",
        year: 2016,
        rating: 8.2,
        description: "A tight mystery that slowly reveals its puzzle through clever storytelling."
      },
      {
        title: "Yutham Sei",
        year: 2011,
        rating: 7.9,
        description: "A dark suspense drama driven by investigation, dread, and layered motives."
      }
    ],
    Horror: [
      {
        title: "Demonte Colony",
        year: 2015,
        rating: 7.0,
        description: "A contained supernatural horror film built on mood, fear, and escalation."
      },
      {
        title: "Maya",
        year: 2015,
        rating: 7.5,
        description: "An eerie horror film that leans on atmosphere, mystery, and psychological unease."
      },
      {
        title: "Pizza",
        year: 2012,
        rating: 8.0,
        description: "A clever horror thriller with suspense, twists, and a memorable setup."
      },
      {
        title: "Aval",
        year: 2017,
        rating: 7.1,
        description: "A polished supernatural story with dread, emotion, and haunting visuals."
      }
    ],
    Comedy: [
      {
        title: "Good Night",
        year: 2023,
        rating: 7.8,
        description: "A simple, relatable comedy-drama built around everyday awkwardness and warmth."
      },
      {
        title: "Doctor",
        year: 2021,
        rating: 7.4,
        description: "A darkly comic entertainer that balances deadpan humor with action beats."
      },
      {
        title: "Soodhu Kavvum",
        year: 2013,
        rating: 8.3,
        description: "An offbeat crime comedy packed with absurd situations and cult energy."
      },
      {
        title: "Boss Engira Bhaskaran",
        year: 2010,
        rating: 7.5,
        description: "A lighthearted romantic comedy known for easy laughs and charming performances."
      }
    ],
    "Sci-Fi": [
      {
        title: "Maanaadu",
        year: 2021,
        rating: 8.3,
        description: "A tense time-loop thriller that keeps its concept fun, fast, and accessible."
      },
      {
        title: "24",
        year: 2016,
        rating: 7.8,
        description: "A stylish sci-fi adventure centered on time travel, family, and invention."
      },
      {
        title: "Indru Netru Naalai",
        year: 2015,
        rating: 8.0,
        description: "A playful time-travel film with humor, pace, and clever problem solving."
      },
      {
        title: "Enthiran",
        year: 2010,
        rating: 7.1,
        description: "A large-scale robot sci-fi spectacle with ambition, emotion, and action."
      }
    ]
  },
  Telugu: {
    Romantic: [
      {
        title: "Sita Ramam",
        year: 2022,
        rating: 8.5,
        description: "An emotional period romance with letters, longing, and sweeping drama."
      },
      {
        title: "Hi Nanna",
        year: 2023,
        rating: 8.2,
        description: "A gentle relationship drama that mixes romance, family, and tenderness."
      },
      {
        title: "Geetha Govindam",
        year: 2018,
        rating: 7.7,
        description: "A lively romantic comedy with charm, misunderstandings, and strong chemistry."
      },
      {
        title: "Ye Maaya Chesave",
        year: 2010,
        rating: 7.7,
        description: "A heartfelt romance about youthful love, longing, and emotional conflict."
      }
    ],
    Action: [
      {
        title: "RRR",
        year: 2022,
        rating: 7.8,
        description: "A massive action epic driven by spectacle, friendship, and heroic momentum."
      },
      {
        title: "Salaar: Part 1 - Ceasefire",
        year: 2023,
        rating: 6.5,
        description: "A gritty action drama with heavy world-building and large-scale combat."
      },
      {
        title: "Pushpa: The Rise",
        year: 2021,
        rating: 7.6,
        description: "A rugged rise-to-power story with swagger, action, and earthy detail."
      },
      {
        title: "Rangasthalam",
        year: 2018,
        rating: 8.2,
        description: "A powerful rural action drama that mixes emotion, politics, and tension."
      },
      {
        title: "Pokiri",
        year: 2006,
        rating: 8.0,
        description: "A mass action favorite known for attitude, twists, and punchy storytelling."
      }
    ],
    Suspense: [
      {
        title: "HIT: The First Case",
        year: 2020,
        rating: 7.6,
        description: "A focused investigative thriller with emotional stakes and solid suspense."
      },
      {
        title: "Evaru",
        year: 2019,
        rating: 8.1,
        description: "A layered thriller full of shifting truths, tension, and strong reveals."
      },
      {
        title: "Goodachari",
        year: 2018,
        rating: 7.8,
        description: "A sleek spy thriller that keeps its story sharp and engaging."
      },
      {
        title: "Kshanam",
        year: 2016,
        rating: 8.2,
        description: "A gripping mystery built on urgency, missing pieces, and emotional stakes."
      }
    ],
    Horror: [
      {
        title: "Virupaksha",
        year: 2023,
        rating: 7.3,
        description: "A village-set supernatural thriller with atmosphere, mystery, and dread."
      },
      {
        title: "Masooda",
        year: 2022,
        rating: 7.4,
        description: "A possession horror film that leans into mood and emotional tension."
      },
      {
        title: "Awe!",
        year: 2018,
        rating: 7.6,
        description: "A genre-bending psychological thriller with eerie ideas and striking structure."
      },
      {
        title: "Arundhati",
        year: 2009,
        rating: 7.4,
        description: "A fantasy-horror favorite with supernatural conflict and dramatic scale."
      }
    ],
    Comedy: [
      {
        title: "Jathi Ratnalu",
        year: 2021,
        rating: 7.3,
        description: "A goofy crowd-pleaser powered by friendship, chaos, and easy laughs."
      },
      {
        title: "Brochevarevarura",
        year: 2019,
        rating: 8.0,
        description: "A fresh crime comedy that keeps surprising with fun tonal shifts."
      },
      {
        title: "F2: Fun and Frustration",
        year: 2019,
        rating: 6.1,
        description: "A broad family comedy packed with colorful performances and playful energy."
      },
      {
        title: "Malliswari",
        year: 2004,
        rating: 7.8,
        description: "A classic entertainer that blends romance, comedy, and charm."
      }
    ],
    "Sci-Fi": [
      {
        title: "Kalki 2898 AD",
        year: 2024,
        rating: 7.0,
        description: "A futuristic epic built around mythic scale, sci-fi imagery, and action."
      },
      {
        title: "Oke Oka Jeevitham",
        year: 2022,
        rating: 7.8,
        description: "A time-travel drama that balances emotion, regret, and science-fiction ideas."
      },
      {
        title: "Aditya 369",
        year: 1991,
        rating: 8.1,
        description: "A beloved time-travel adventure with imagination and old-school wonder."
      },
      {
        title: "Eega",
        year: 2012,
        rating: 7.7,
        description: "A wildly inventive fantasy action film with a playful high-concept hook."
      }
    ]
  },
  English: {
    Romantic: [
      {
        title: "La La Land",
        year: 2016,
        rating: 8.0,
        description: "A stylish modern musical romance about ambition, love, and compromise."
      },
      {
        title: "Me Before You",
        year: 2016,
        rating: 7.4,
        description: "A heartfelt romance that mixes emotional growth with bittersweet choices."
      },
      {
        title: "Crazy Rich Asians",
        year: 2018,
        rating: 6.9,
        description: "A glossy romantic comedy full of charm, family drama, and sparkle."
      },
      {
        title: "The Notebook",
        year: 2004,
        rating: 7.8,
        description: "A sweeping romance known for grand emotion and enduring love."
      },
      {
        title: "Before Sunrise",
        year: 1995,
        rating: 8.1,
        description: "A deeply conversational romance built around chemistry and fleeting time."
      }
    ],
    Action: [
      {
        title: "Mission: Impossible - Dead Reckoning Part One",
        year: 2023,
        rating: 7.7,
        description: "A fast, globe-spanning spy blockbuster with big stunts and constant motion."
      },
      {
        title: "John Wick: Chapter 4",
        year: 2023,
        rating: 7.7,
        description: "A sleek action film known for choreography, style, and relentless momentum."
      },
      {
        title: "Mad Max: Fury Road",
        year: 2015,
        rating: 8.1,
        description: "A ferocious chase movie with world-class visual storytelling and energy."
      },
      {
        title: "Casino Royale",
        year: 2006,
        rating: 8.0,
        description: "A grounded Bond reboot that mixes sharp action with emotional stakes."
      }
    ],
    Suspense: [
      {
        title: "The Batman",
        year: 2022,
        rating: 7.8,
        description: "A noir-flavored detective thriller wrapped in a dark superhero story."
      },
      {
        title: "Knives Out",
        year: 2019,
        rating: 7.9,
        description: "A witty mystery packed with strong characters, humor, and clever reveals."
      },
      {
        title: "Gone Girl",
        year: 2014,
        rating: 8.1,
        description: "A sharp psychological thriller about public image, control, and suspicion."
      },
      {
        title: "Prisoners",
        year: 2013,
        rating: 8.1,
        description: "A tense thriller driven by desperation, morality, and a haunting investigation."
      },
      {
        title: "Shutter Island",
        year: 2010,
        rating: 8.2,
        description: "A moody psychological mystery that steadily deepens its sense of dread."
      }
    ],
    Horror: [
      {
        title: "Talk to Me",
        year: 2022,
        rating: 7.1,
        description: "A modern supernatural horror film that blends shock with emotional fallout."
      },
      {
        title: "The Invisible Man",
        year: 2020,
        rating: 7.1,
        description: "A tense thriller-horror story built around paranoia, abuse, and fear."
      },
      {
        title: "Hereditary",
        year: 2018,
        rating: 7.3,
        description: "A deeply unsettling horror film that layers grief with mounting dread."
      },
      {
        title: "The Conjuring",
        year: 2013,
        rating: 7.5,
        description: "A polished haunted-house film with atmosphere, scares, and strong pacing."
      },
      {
        title: "The Ring",
        year: 2002,
        rating: 7.1,
        description: "A chilling supernatural mystery known for its eerie mood and imagery."
      }
    ],
    Comedy: [
      {
        title: "Game Night",
        year: 2018,
        rating: 6.9,
        description: "A sharp comedy-thriller that keeps its laughs fast and its plot playful."
      },
      {
        title: "The Grand Budapest Hotel",
        year: 2014,
        rating: 8.1,
        description: "A meticulously crafted comedy with wit, style, and eccentric charm."
      },
      {
        title: "The Hangover",
        year: 2009,
        rating: 7.7,
        description: "A chaotic comedy about a missing groom and one disastrous night out."
      },
      {
        title: "Mean Girls",
        year: 2004,
        rating: 7.1,
        description: "A quotable teen comedy driven by social games, satire, and sharp writing."
      }
    ],
    "Sci-Fi": [
      {
        title: "Dune: Part Two",
        year: 2024,
        rating: 8.5,
        description: "A sweeping sci-fi epic with scale, intensity, and striking world-building."
      },
      {
        title: "Blade Runner 2049",
        year: 2017,
        rating: 8.0,
        description: "A visually stunning future-noir story that is thoughtful, moody, and grand."
      },
      {
        title: "Arrival",
        year: 2016,
        rating: 7.9,
        description: "A reflective first-contact drama centered on language, time, and emotion."
      },
      {
        title: "Interstellar",
        year: 2014,
        rating: 8.7,
        description: "A large-scale space adventure that mixes science-fiction with human emotion."
      },
      {
        title: "Edge of Tomorrow",
        year: 2014,
        rating: 7.9,
        description: "A smart, energetic action sci-fi film built around a repeating battle loop."
      }
    ]
  }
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
  selectedLanguage: "",
  selectedGenre: "",
  selectedFilter: "",
  selectedRating: ""
};

const languageButtonsContainer = document.getElementById("languageButtons");
const genreButtonsContainer = document.getElementById("genreButtons");
const filterButtonsContainer = document.getElementById("filterButtons");
const ratingButtonsContainer = document.getElementById("ratingButtons");
const resultsContainer = document.getElementById("resultsContainer");
const resultsMessage = document.getElementById("resultsMessage");
const selectedLanguageText = document.getElementById("selectedLanguage");
const selectedGenreText = document.getElementById("selectedGenre");
const selectedFilterText = document.getElementById("selectedFilter");
const selectedRatingText = document.getElementById("selectedRating");
const resetButton = document.getElementById("resetButton");
const allGenres = [...new Set(Object.values(movieDatabase).flatMap((languageMovies) => Object.keys(languageMovies)))];

function createButton(label, onClick, isDisabled = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "choice-button";
  button.textContent = label;
  button.disabled = isDisabled;
  button.addEventListener("click", onClick);
  return button;
}

function renderLanguageButtons() {
  languageButtonsContainer.innerHTML = "";

  Object.keys(movieDatabase).forEach((language) => {
    const button = createButton(language, () => {
      state.selectedLanguage = language;
      state.selectedGenre = "";
      state.selectedFilter = "";
      state.selectedRating = "";
      updateSelectionLabels();
      renderLanguageButtons();
      renderGenreButtons();
      renderFilterButtons();
      renderRatingButtons();
      renderResults();
    });

    if (state.selectedLanguage === language) {
      button.classList.add("active");
    }

    languageButtonsContainer.appendChild(button);
  });
}

function renderGenreButtons() {
  genreButtonsContainer.innerHTML = "";

  const genresToRender = state.selectedLanguage
    ? Object.keys(movieDatabase[state.selectedLanguage] || {})
    : allGenres;

  genresToRender.forEach((genre) => {
    const button = createButton(genre, () => {
      state.selectedGenre = genre;
      state.selectedFilter = "";
      state.selectedRating = "";
      updateSelectionLabels();
      renderGenreButtons();
      renderFilterButtons();
      renderRatingButtons();
      renderResults();
    }, !state.selectedLanguage);

    if (state.selectedGenre === genre) {
      button.classList.add("active");
    }

    genreButtonsContainer.appendChild(button);
  });
}

function renderFilterButtons() {
  filterButtonsContainer.innerHTML = "";

  filters.forEach((filter) => {
    const isDisabled = !state.selectedLanguage || !state.selectedGenre;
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
    const isDisabled = !state.selectedLanguage || !state.selectedGenre || !state.selectedFilter;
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
  selectedLanguageText.textContent = state.selectedLanguage || "None";
  selectedGenreText.textContent = state.selectedGenre || "None";

  const activeFilter = filters.find((filter) => filter.id === state.selectedFilter);
  selectedFilterText.textContent = activeFilter ? activeFilter.label : "None";

  const activeRating = ratingFilters.find((ratingFilter) => ratingFilter.id === state.selectedRating);
  selectedRatingText.textContent = activeRating ? activeRating.label : "None";
}

function getFilteredMovies() {
  if (!state.selectedLanguage || !state.selectedGenre || !state.selectedFilter || !state.selectedRating) {
    return [];
  }

  const selectedMovies = movieDatabase[state.selectedLanguage]?.[state.selectedGenre] || [];
  const filterConfig = filters.find((filter) => filter.id === state.selectedFilter);
  const ratingConfig = ratingFilters.find((ratingFilter) => ratingFilter.id === state.selectedRating);

  return selectedMovies.filter((movie) => {
    return filterConfig && ratingConfig && filterConfig.matcher(movie) && ratingConfig.matcher(movie);
  });
}

function renderResults() {
  resultsContainer.innerHTML = "";

  if (!state.selectedLanguage) {
    resultsMessage.textContent = "Start by selecting a language.";
    return;
  }

  if (!state.selectedGenre) {
    resultsMessage.textContent = `You picked ${state.selectedLanguage}. Now choose a genre.`;
    return;
  }

  if (!state.selectedFilter) {
    resultsMessage.textContent = `You picked ${state.selectedLanguage} ${state.selectedGenre} movies. Now choose a period.`;
    return;
  }

  if (!state.selectedRating) {
    resultsMessage.textContent = `You picked ${state.selectedLanguage} ${state.selectedGenre} movies from ${selectedFilterText.textContent}. Now choose a rating.`;
    return;
  }

  const filteredMovies = getFilteredMovies();

  if (!filteredMovies.length) {
    resultsMessage.textContent = `No ${state.selectedLanguage} ${state.selectedGenre.toLowerCase()} movies were found for this selection. Try a different period or rating.`;
    return;
  }

  resultsMessage.textContent = `${filteredMovies.length} recommendation(s) found for ${state.selectedLanguage} ${state.selectedGenre} movies with rating ${selectedRatingText.textContent}.`;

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
  state.selectedLanguage = "";
  state.selectedGenre = "";
  state.selectedFilter = "";
  state.selectedRating = "";
  updateSelectionLabels();
  renderLanguageButtons();
  renderGenreButtons();
  renderFilterButtons();
  renderRatingButtons();
  renderResults();
});

renderLanguageButtons();
renderGenreButtons();
renderFilterButtons();
renderRatingButtons();
updateSelectionLabels();
renderResults();
