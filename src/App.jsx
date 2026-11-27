import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import RecipeCard from "./components/RecipeCard";
import RecipeDashboard from "./components/RecipeDashboard";
import recipes from "./data/recipes";
import logoImg from "./assets/RecipeBoxLogo.png";

function App() {
  const [search, setSearch] = useState("");
  const [dietFilter, setDietFilter] = useState("all");
  const [likedIds, setLikedIds] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  function toggleLike(id) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  const query = search.trim().toLowerCase();
  const filteredRecipes = recipes.filter((recipe) => {
    const matchesDiet =
      dietFilter === "all" ||
      (dietFilter === "veg" ? recipe.veg : !recipe.veg);

    const matchesSearch =
      !query ||
      recipe.name.toLowerCase().includes(query) ||
      recipe.category.toLowerCase().includes(query) ||
      recipe.ingredients.some((item) => item.toLowerCase().includes(query));

    return matchesDiet && matchesSearch;
  });

  // When a recipe is opened, show the dedicated animated Recipe Dashboard without the navbar
  if (selectedRecipe) {
    return (
      <RecipeDashboard
        key={selectedRecipe.id}
        recipe={selectedRecipe}
        isLiked={likedIds.includes(selectedRecipe.id)}
        onToggleLike={() => toggleLike(selectedRecipe.id)}
        onBack={() => setSelectedRecipe(null)}
      />
    );
  }

  return (
    <div className="app">
      <Header
        likedCount={likedIds.length}
        search={search}
        onSearchChange={setSearch}
      />

      <main className="recipes-section" id="recipes">
        <div className="recipes-toolbar">
          <div className="section-heading">
            <span className="heading-accent" aria-hidden="true" />
            <h2>Our Recipes</h2>
            <span className="heading-accent" aria-hidden="true" />
          </div>

          <div
            className="diet-toggle"
            role="group"
            aria-label="Filter recipes by diet"
          >
            <button
              type="button"
              className={
                dietFilter === "all" ? "toggle-btn active" : "toggle-btn"
              }
              aria-pressed={dietFilter === "all"}
              onClick={() => setDietFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={
                dietFilter === "veg" ? "toggle-btn veg active" : "toggle-btn veg"
              }
              aria-pressed={dietFilter === "veg"}
              onClick={() => setDietFilter("veg")}
            >
              <span className="dot-square" aria-hidden="true" />
              Veg
            </button>
            <button
              type="button"
              className={
                dietFilter === "nonveg"
                  ? "toggle-btn nonveg active"
                  : "toggle-btn nonveg"
              }
              aria-pressed={dietFilter === "nonveg"}
              onClick={() => setDietFilter("nonveg")}
            >
              <span className="dot-square" aria-hidden="true" />
              Non-veg
            </button>
          </div>
        </div>

        {filteredRecipes.length === 0 ? (
          <div className="empty-state">
            <p>No recipes matched your filter.</p>
            <button
              type="button"
              className="reset-btn"
              onClick={() => {
                setSearch("");
                setDietFilter("all");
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
                onSelect={setSelectedRecipe}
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
            <a href="#home">Home</a>
            <span>|</span>
            <a href="#recipes">Recipes</a>
            <span>|</span>
            <a href="#about">About</a>
          </div>

          <p className="footer-note">
            © {new Date().getFullYear()} RecipeBox · Built with React ♡
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
