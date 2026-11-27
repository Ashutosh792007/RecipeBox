import { useEffect, useState } from "react";

function RecipeDashboard({ recipe, isLiked, onToggleLike, onBack }) {
  const [activeStep, setActiveStep] = useState(null);

  // Scroll to top when opening a recipe and allow pressing Escape to go back
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onBack]);

  function handleStartCooking() {
    setActiveStep(0);
    document
      .getElementById("instructions-card")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <div className="recipe-page">
      <div className="recipe-page-inner">
        {/* Back Button (No Navbar) */}
        <div className="back-bar">
          <button type="button" className="back-btn" onClick={onBack}>
            ← Back to Recipes
          </button>
        </div>

        {/* Top 2-Column Recipe Hero */}
        <section className="detail-hero">
          <div className="detail-image-frame">
            {recipe.image ? (
              <img
                src={recipe.image}
                alt={recipe.name}
                className="detail-photo"
                style={{ objectPosition: recipe.imagePos || "center" }}
              />
            ) : (
              <div className="detail-photo-placeholder" aria-hidden="true">
                <span>Recipe Photo Slot</span>
                <small>Add image path in src/data/recipes.js</small>
              </div>
            )}
          </div>

          <div className="detail-info">
            <div className="detail-badges">
              <span className="detail-category">{recipe.category}</span>
              <span
                className={
                  recipe.veg ? "badge-inline veg" : "badge-inline nonveg"
                }
              >
                <span className="badge-dot" aria-hidden="true" />
                {recipe.veg ? "Veg" : "Non-veg"}
              </span>
            </div>

            <h1>{recipe.name}</h1>
            <p className="detail-desc">{recipe.description}</p>

            <div className="detail-meta-strip">
              <div className="meta-stat">
                <span className="meta-icon" aria-hidden="true">
                  🕒
                </span>
                <div>
                  <strong>{recipe.time} mins</strong>
                  <span>Cooking Time</span>
                </div>
              </div>

              <div className="meta-stat">
                <span className="meta-icon" aria-hidden="true">
                  🍴
                </span>
                <div>
                  <strong>{recipe.servings}</strong>
                  <span>Serves</span>
                </div>
              </div>

              <div className="meta-stat">
                <span className="meta-icon" aria-hidden="true">
                  👨‍🍳
                </span>
                <div>
                  <strong>{recipe.difficulty}</strong>
                  <span>Difficulty</span>
                </div>
              </div>
            </div>

            <div className="detail-actions">
              <button
                type="button"
                className="start-btn"
                onClick={handleStartCooking}
              >
                ▶ Start Cooking
              </button>

              <button
                type="button"
                className={isLiked ? "like-btn liked" : "like-btn"}
                onClick={onToggleLike}
                aria-label={
                  isLiked ? "Remove from favorites" : "Save to favorites"
                }
                aria-pressed={isLiked}
              >
                {isLiked ? "♥" : "♡"}
              </button>
            </div>
          </div>
        </section>

        {/* Bottom 2-Card Layout: Ingredients + Connected Instructions */}
        <div className="detail-grid">
          <section className="detail-card ingredients-card">
            <div className="detail-card-title">
              <span className="title-icon" aria-hidden="true">
                🧺
              </span>
              <h2>Ingredients</h2>
            </div>

            <ul className="detail-ingredients-list">
              {recipe.ingredients.map((item) => (
                <li key={item}>
                  <span className="ing-check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            className="detail-card instructions-card"
            id="instructions-card"
          >
            <div className="detail-card-header">
              <div className="detail-card-title">
                <span className="title-icon" aria-hidden="true">
                  👨‍🍳
                </span>
                <h2>Instructions</h2>
              </div>
              <span className="happy-note">Happy Cooking! ♡</span>
            </div>

            <ol className="timeline-steps">
              {recipe.steps.map((step, index) => (
                <li
                  key={step}
                  className={
                    activeStep === index
                      ? "timeline-item active"
                      : "timeline-item"
                  }
                  onClick={() => setActiveStep(index)}
                >
                  <span className="step-circle">{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>

            {recipe.tip && (
              <div className="chef-tip">
                <strong>💡 Chef&apos;s Tip:</strong> {recipe.tip}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default RecipeDashboard;
