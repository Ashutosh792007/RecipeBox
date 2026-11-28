import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
import logoImg from "../assets/RecipeBoxLogo.png";

function Navbar({ activePage, likedCount, onNavigate }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a
        href="#home"
        className="nav-brand"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("home");
        }}
      >
        <img src={logoImg} alt="RecipeBox" className="nav-logo" />
      </a>

      <div className="nav-links">
        <a
          href="#home"
          className={activePage === "home" ? "nav-link active" : "nav-link"}
          aria-current={activePage === "home" ? "page" : undefined}
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
        >
          Home
        </a>
        <a
          href="#recipes"
          className="nav-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("recipes");
          }}
        >
          Recipes
        </a>
        <a
          href="#about"
          className={activePage === "about" ? "nav-link active" : "nav-link"}
          aria-current={activePage === "about" ? "page" : undefined}
          onClick={(e) => {
            e.preventDefault();
            onNavigate("about");
          }}
        >
          About
        </a>
      </div>

      <span
        className={likedCount > 0 ? "nav-count has-likes" : "nav-count"}
        aria-live="polite"
        title="Liked recipes"
      >
        <FontAwesomeIcon
          icon={likedCount > 0 ? faSolidHeart : faRegularHeart}
          aria-hidden="true"
        />{" "}
        {likedCount}
      </span>
    </nav>
  );
}

export default Navbar;
