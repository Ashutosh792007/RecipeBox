import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as faSolidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";
import IngredientList from "./IngredientsList.jsx";

// Maps each category to a pastel pill color class
const categoryClass = {
  Breakfast: "pill-amber",
  Lunch: "pill-mint",
  Snack: "pill-peach",
  Dessert: "pill-lavender",
  Healthy: "pill-mint",
  Drink: "pill-sky",
};

function RecipeCard({ recipe, index, isLiked, onToggleLike, onSelect }) {
  const { name, category, time, image, imagePos, veg, ingredients } = recipe;
  const pillStyle = categoryClass[category] || "pill-peach";

  return (
    <article className="card" style={{ "--i": index }}>
      {/* Left Thumbnail Photo */}
      <div className="card-media" id={`card-media-${recipe.id}`}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="card-photo"
            style={{ objectPosition: imagePos || "center" }}
          />
        ) : (
          <div className="photo-placeholder" aria-hidden="true">
            <span>Photo slot</span>
          </div>
        )}
      </div>

      {/* Right Details */}
      <div className="card-body">
        <header className="card-header">
          <div className="card-top-row">
            <span className={`category-pill ${pillStyle}`}>{category}</span>

            <button
              type="button"
              className={isLiked ? "card-like-btn liked" : "card-like-btn"}
              onClick={onToggleLike}
              aria-label={isLiked ? `Unlike ${name}` : `Like ${name}`}
              aria-pressed={isLiked}
            >
              <FontAwesomeIcon
                icon={isLiked ? faSolidHeart : faRegularHeart}
                aria-hidden="true"
              />
            </button>
          </div>

          <h3>
            <button
              type="button"
              id={`card-trigger-${recipe.id}`}
              className="card-trigger"
              onClick={() => onSelect(recipe)}
            >
              {name}
            </button>
          </h3>

          <div className="card-meta-row">
            <span className="time">⏱ {time} mins</span>
            <span className={veg ? "veg-badge veg" : "veg-badge nonveg"}>
              <span className="dot-square" aria-hidden="true" />
              {veg ? "Veg" : "Non-veg"}
            </span>
          </div>
        </header>

        <IngredientList ingredients={ingredients} limit={3} />
      </div>
    </article>
  );
}

export default RecipeCard;
