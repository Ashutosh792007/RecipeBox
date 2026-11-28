import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faDrumstickBite,
  faHeart as faSolidHeart,
  faLeaf,
  faSliders,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faClock,
  faHeart as faRegularHeart,
} from "@fortawesome/free-regular-svg-icons";
import "./App.css";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import RecipeDashboard from "./components/RecipeDashboard";
import AboutPage from "./components/AboutPage";
import recipes from "./data/recipes";
import logoImg from "./assets/RecipeBoxLogo.png";

const categories = ["All", ...new Set(recipes.map((r) => r.category))];
const minTime = Math.min(...recipes.map((r) => r.time));
const maxTimeLimit = Math.max(...recipes.map((r) => r.time));

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("all");
  const [maxTime, setMaxTime] = useState(maxTimeLimit);
  const [likedIds, setLikedIds] = useState([]);
  const [activePage, setActivePage] = useState("home");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filterMenuRef = useRef(null);
  const savedScrollY = useRef(0);

  function handleNavigate(target) {
    if (target === "about") {
      setSelectedRecipe(null);
      setActivePage("about");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSelectedRecipe(null);
    setActivePage("home");

    if (target === "recipes") {
      requestAnimationFrame(() => {
        document
          .getElementById("recipes")
          ?.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  // Close the Filter dropdown when clicking outside or pressing Escape
  useEffect(() => {
    if (!filterOpen) return;

    function handlePointerDown(e) {
      if (filterMenuRef.current && !filterMenuRef.current.contains(e.target)) {
        setFilterOpen(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setFilterOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [filterOpen]);

  function openRecipe(recipe) {
    savedScrollY.current = window.scrollY;
    const cardMedia = document.getElementById(`card-media-${recipe.id}`);

    const applyOpen = () => {
      flushSync(() => setSelectedRecipe(recipe));
      window.scrollTo({ top: 0, behavior: "instant" });
    };

    if (!document.startViewTransition || !cardMedia) {
      applyOpen();
      document.getElementById("detail-heading")?.focus();
      return;
    }

    cardMedia.style.viewTransitionName = "recipe-hero";
    const transition = document.startViewTransition(applyOpen);
    transition.finished.finally(() => {
      cardMedia.style.viewTransitionName = "";
      document.getElementById("detail-heading")?.focus();
    });
  }

  function closeRecipe() {
    if (!selectedRecipe) return;
    const recipeId = selectedRecipe.id;
    const cardMedia = document.getElementById(`card-media-${recipeId}`);
    const returnScroll = savedScrollY.current;

    const applyClose = () => {
      flushSync(() => setSelectedRecipe(null));
      window.scrollTo({ top: returnScroll, behavior: "instant" });
    };

    if (!document.startViewTransition || !cardMedia) {
      applyClose();
      document.getElementById(`card-trigger-${recipeId}`)?.focus();
      return;
    }

    cardMedia.style.viewTransitionName = "recipe-hero";
    const transition = document.startViewTransition(applyClose);
    transition.finished.finally(() => {
      cardMedia.style.viewTransitionName = "";
      document.getElementById(`card-trigger-${recipeId}`)?.focus();
    });
  }

  function toggleLike(id) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function toggleDiet(choice) {
    setDietFilter((prev) => (prev === choice ? "all" : choice));
  }

  function toggleCategory(category) {
    if (category === "All") {
      setSelectedCategory("All");
      return;
    }
    setSelectedCategory((prev) => (prev === category ? "All" : category));
  }

  const query = search.trim().toLowerCase();
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      selectedCategory === "All" || recipe.category === selectedCategory;

    const matchesDiet =
      dietFilter === "all" ||
      (dietFilter === "veg" ? recipe.veg : !recipe.veg);

    const matchesFav = !showFavouritesOnly || likedIds.includes(recipe.id);

    const matchesTime = recipe.time <= maxTime;

    const matchesSearch =
      !query ||
      recipe.name.toLowerCase().includes(query) ||
      recipe.category.toLowerCase().includes(query) ||
      recipe.ingredients.some((item) => item.toLowerCase().includes(query));

    return (
      matchesCategory &&
      matchesDiet &&
      matchesFav &&
      matchesTime &&
      matchesSearch
    );
  });

  const activeFilterCount =
    (dietFilter !== "all" ? 1 : 0) + (maxTime < maxTimeLimit ? 1 : 0);
  const isDetailOpen = Boolean(selectedRecipe);
  const isHomeInactive = isDetailOpen || activePage !== "home";

  return (
    <div className="app-shell">
      {/* Keep Home View mounted (content-visibility: hidden when inactive) so going back never re-renders or resets scroll */}
      <div
        className={isHomeInactive ? "home-view inactive" : "home-view"}
        aria-hidden={isHomeInactive}
        inert={isHomeInactive}
      >
        <Header
          likedCount={likedIds.length}
          search={search}
          onSearchChange={setSearch}
          onNavigate={handleNavigate}
        />

        <main className="recipes-section" id="recipes">
          <div className="recipes-toolbar">
            <div className="section-heading">
              <span className="heading-accent" aria-hidden="true" />
              <h2>Our Recipes</h2>
              <span className="heading-accent" aria-hidden="true" />
            </div>

            <div className="filter-bar">
              {/* Spacer keeps category pills centered on desktop */}
              <div className="filter-spacer" aria-hidden="true" />

              {/* Category Filter Pills (Centered) */}
              <div
                className="category-filters"
                role="group"
                aria-label="Filter recipes by category"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={
                      selectedCategory === category
                        ? "category-btn active"
                        : "category-btn"
                    }
                    aria-pressed={selectedCategory === category}
                    onClick={() => toggleCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* Right Stack: Show Favourites Only Pill on top, Filter Dropdown below */}
              <div className="filter-right-stack">
                <button
                  type="button"
                  role="switch"
                  aria-checked={showFavouritesOnly}
                  className={
                    showFavouritesOnly ? "fav-switch active" : "fav-switch"
                  }
                  onClick={() => setShowFavouritesOnly((prev) => !prev)}
                >
                  <span className="fav-heart" aria-hidden="true">
                    <FontAwesomeIcon
                      icon={showFavouritesOnly ? faSolidHeart : faRegularHeart}
                    />
                  </span>
                  <span>Show Favourites Only</span>
                  <span className="switch-track" aria-hidden="true">
                    <span className="switch-thumb" />
                  </span>
                </button>

                <div className="filter-menu-wrap" ref={filterMenuRef}>
                  <button
                    type="button"
                    className={
                      filterOpen || activeFilterCount > 0
                        ? "filter-tab-btn active"
                        : "filter-tab-btn"
                    }
                    aria-expanded={filterOpen}
                    aria-controls="diet-filter-panel"
                    onClick={() => setFilterOpen((prev) => !prev)}
                  >
                    <FontAwesomeIcon icon={faSliders} aria-hidden="true" />
                    <span>Filter</span>
                    {activeFilterCount > 0 && (
                      <span className="filter-badge">{activeFilterCount}</span>
                    )}
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={filterOpen ? "chevron open" : "chevron"}
                      aria-hidden="true"
                    />
                  </button>

                  {filterOpen && (
                    <div
                      id="diet-filter-panel"
                      className="filter-dropdown"
                      role="region"
                      aria-label="Recipe filters"
                    >
                      <div
                        className="diet-option-list"
                        role="group"
                        aria-label="Filter recipes by diet"
                      >
                        <button
                          type="button"
                          className={
                            dietFilter === "all"
                              ? "diet-option active-all"
                              : "diet-option"
                          }
                          aria-pressed={dietFilter === "all"}
                          onClick={() => setDietFilter("all")}
                        >
                          <span className="option-dot" aria-hidden="true" />
                          <span>All</span>
                        </button>

                        <button
                          type="button"
                          className={
                            dietFilter === "veg"
                              ? "diet-option active-veg"
                              : "diet-option"
                          }
                          aria-pressed={dietFilter === "veg"}
                          onClick={() => toggleDiet("veg")}
                        >
                          <FontAwesomeIcon
                            icon={faLeaf}
                            className="option-icon veg"
                            aria-hidden="true"
                          />
                          <span>Veg</span>
                        </button>

                        <button
                          type="button"
                          className={
                            dietFilter === "nonveg"
                              ? "diet-option active-nonveg"
                              : "diet-option"
                          }
                          aria-pressed={dietFilter === "nonveg"}
                          onClick={() => toggleDiet("nonveg")}
                        >
                          <FontAwesomeIcon
                            icon={faDrumstickBite}
                            className="option-icon nonveg"
                            aria-hidden="true"
                          />
                          <span>Non-Veg</span>
                        </button>
                      </div>

                      <div className="time-filter-group">
                        <label
                          htmlFor="max-time-slider"
                          className="time-label"
                        >
                          <FontAwesomeIcon icon={faClock} aria-hidden="true" />
                          <span>Cooking Time</span>
                        </label>

                        <input
                          id="max-time-slider"
                          type="range"
                          className="time-slider"
                          min={minTime}
                          max={maxTimeLimit}
                          step={1}
                          value={maxTime}
                          aria-valuetext={`${maxTime} minutes`}
                          style={{
                            "--attr-min": minTime,
                            "--attr-max": maxTimeLimit,
                            "--control-value": maxTime,
                          }}
                          onChange={(e) => setMaxTime(Number(e.target.value))}
                        />

                        <p className="time-max-text">Max: {maxTime} min</p>
                      </div>

                      <button
                        type="button"
                        className="clear-all-btn"
                        onClick={() => {
                          setSearch("");
                          setSelectedCategory("All");
                          setDietFilter("all");
                          setMaxTime(maxTimeLimit);
                          setShowFavouritesOnly(false);
                        }}
                      >
                        <span>Clear All Filters</span>
                        <FontAwesomeIcon icon={faXmark} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {filteredRecipes.length === 0 ? (
            <div className="empty-state">
              <p>
                {showFavouritesOnly && likedIds.length === 0
                  ? "No favourite recipes yet. Tap the heart icon on any recipe card to save it!"
                  : "No recipes matched your combined filters."}
              </p>
              <button
                type="button"
                className="reset-btn"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All");
                  setDietFilter("all");
                  setMaxTime(maxTimeLimit);
                  setShowFavouritesOnly(false);
                }}
              >
                Show All Recipes
              </button>
            </div>
          ) : (
            <div className="grid">
              {filteredRecipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  index={index}
                  isLiked={likedIds.includes(recipe.id)}
                  onToggleLike={() => toggleLike(recipe.id)}
                  onSelect={openRecipe}
                />
              ))}
            </div>
          )}
        </main>

        <footer className="footer" id="about">
          <div className="footer-inner">
            <div className="footer-brand">
              <img src={logoImg} alt="RecipeBox" className="footer-logo-img" />
            </div>

            <div className="footer-links">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate("home");
                }}
              >
                Home
              </a>
              <span>|</span>
              <a
                href="#recipes"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate("recipes");
                }}
              >
                Recipes
              </a>
              <span>|</span>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate("about");
                }}
              >
                About
              </a>
            </div>

            <p className="footer-note">
              © {new Date().getFullYear()} RecipeBox · Built with React
            </p>
          </div>
        </footer>
      </div>

      {!selectedRecipe && activePage === "about" && (
        <AboutPage
          likedCount={likedIds.length}
          onNavigate={handleNavigate}
        />
      )}

      {selectedRecipe && (
        <RecipeDashboard
          key={selectedRecipe.id}
          recipe={selectedRecipe}
          isLiked={likedIds.includes(selectedRecipe.id)}
          onToggleLike={() => toggleLike(selectedRecipe.id)}
          onBack={closeRecipe}
        />
      )}
    </div>
  );
}

export default App;
