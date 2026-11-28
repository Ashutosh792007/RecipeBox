import heroImg from "../assets/hero.png";
import Navbar from "./Navbar";

function Header({ likedCount, search, onSearchChange, onNavigate }) {
  return (
    <header className="site-header" id="home">
      {/* Hero Background Image */}
      <img src={heroImg} alt="" className="hero-bg-img" aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />

      <Navbar
        activePage="home"
        likedCount={likedCount}
        onNavigate={onNavigate}
      />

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
