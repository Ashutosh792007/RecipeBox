import heroImg from "../assets/hero.png";
import logoImg from "../assets/RecipeBoxLogo.png";

function Header({ likedCount, search, onSearchChange }) {
  return (
    <header className="site-header" id="home">
      {/* Hero Background Image */}
      <img src={heroImg} alt="" className="hero-bg-img" aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />

      {/* Top Floating Navbar */}
      <nav className="navbar" aria-label="Main navigation">
        <a href="#home" className="nav-brand">
          <img src={logoImg} alt="RecipeBox" className="nav-logo" />
        </a>

        <div className="nav-links">
          <a href="#home" className="nav-link active">
            Home
          </a>
          <a href="#recipes" className="nav-link">
            Recipes
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
        </div>

        <span
          className={likedCount > 0 ? "nav-count has-likes" : "nav-count"}
          aria-live="polite"
          title="Liked recipes"
        >
          <span aria-hidden="true">{likedCount > 0 ? "♥" : "♡"}</span>{" "}
          {likedCount}
        </span>
      </nav>

      {/* Hero Content */}
      <div className="hero-banner">
        <div className="hero-content">
          <h1>
            Find Your <span className="hero-accent">Favorite</span> Recipe
          </h1>
          <p className="hero-subtitle">Simple. Tasty. Homemade.</p>

          <form
            className="search-bar"
            onSubmit={(e) => {
              e.preventDefault();
              document
                .getElementById("recipes")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="search-icon" aria-hidden="true">
              🔍
            </span>
            <input
              type="search"
              placeholder="Search for recipes..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search recipes"
            />
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export default Header;
