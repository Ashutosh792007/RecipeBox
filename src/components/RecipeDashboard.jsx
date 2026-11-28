import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faChevronLeft,
  faChevronRight,
  faHeart as faSolidHeart,
  faPlay,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart as faRegularHeart } from "@fortawesome/free-regular-svg-icons";

function RecipeDashboard({ recipe, isLiked, onToggleLike, onBack }) {
  const [activeStep, setActiveStep] = useState(null);
  const [cookingDone, setCookingDone] = useState(false);

  const totalSteps = recipe.steps.length;
  const isCooking = activeStep !== null;

  // Allow pressing Escape to return to the recipe list
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onBack();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onBack]);

  function handleStartCooking() {
    setCookingDone(false);
    setActiveStep(0);
    document
      .getElementById("instructions-card")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function handleNextStep() {
    if (activeStep === null) return;
    if (activeStep + 1 < totalSteps) {
      setActiveStep(activeStep + 1);
    } else {
      setCookingDone(true);
    }
  }

  function handlePrevStep() {
    if (cookingDone) {
      setCookingDone(false);
      setActiveStep(totalSteps - 1);
      return;
    }
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  }

  function handleSelectStep(index) {
    setCookingDone(false);
    setActiveStep(index);
  }

  const completedCount = cookingDone
    ? totalSteps
    : isCooking
      ? activeStep + 1
      : 0;
  const progressPercent = Math.round((completedCount / totalSteps) * 100);

  return (
    <div className="recipe-page" id="recipe-detail-view">
      <div className="recipe-page-inner">
        {/* Back Button (No Navbar) */}
        <div className="back-bar">
          <button type="button" className="back-btn" onClick={onBack}>
            <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" />
            <span>Back to Recipes</span>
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

            <h1 id="detail-heading" tabIndex={-1}>
              {recipe.name}
            </h1>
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
                <FontAwesomeIcon icon={faPlay} aria-hidden="true" />
                <span>
                  {isCooking ? "Restart Cooking" : "Start Cooking"}
                </span>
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
                <FontAwesomeIcon
                  icon={isLiked ? faSolidHeart : faRegularHeart}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </section>

        {/* Bottom 2-Card Layout: Ingredients + Interactive Step-by-Step Instructions */}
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
                    <FontAwesomeIcon icon={faCheck} />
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

            {/* Step-by-Step Interactive Cooking Mode Controls */}
            {isCooking && (
              <div className="cooking-bar" aria-live="polite">
                <div className="cooking-progress-head">
                  <strong>
                    {cookingDone
                      ? "All steps completed!"
                      : `Step ${activeStep + 1} of ${totalSteps}`}
                  </strong>
                  <span>{progressPercent}%</span>
                </div>

                <div className="cooking-progress-track" aria-hidden="true">
                  <div
                    className="cooking-progress-fill"
                    style={{ inlineSize: `${progressPercent}%` }}
                  />
                </div>

                {cookingDone ? (
                  <div className="cooking-done-banner">
                    <p>🎉 Your {recipe.name} is ready to serve!</p>
                    <div className="cooking-controls">
                      <button
                        type="button"
                        className="step-nav-btn secondary"
                        onClick={handlePrevStep}
                      >
                        <FontAwesomeIcon
                          icon={faChevronLeft}
                          aria-hidden="true"
                        />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        className="step-nav-btn primary"
                        onClick={handleStartCooking}
                      >
                        <FontAwesomeIcon
                          icon={faRotateRight}
                          aria-hidden="true"
                        />
                        <span>Cook Again</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="cooking-controls">
                    <button
                      type="button"
                      className="step-nav-btn secondary"
                      onClick={handlePrevStep}
                      disabled={activeStep === 0}
                    >
                      <FontAwesomeIcon
                        icon={faChevronLeft}
                        aria-hidden="true"
                      />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      className="step-nav-btn primary"
                      onClick={handleNextStep}
                    >
                      <span>
                        {activeStep + 1 < totalSteps
                          ? "Next Step"
                          : "Finish Cooking"}
                      </span>
                      <FontAwesomeIcon
                        icon={
                          activeStep + 1 < totalSteps
                            ? faChevronRight
                            : faCheck
                        }
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                )}
              </div>
            )}

            <ol className="timeline-steps">
              {recipe.steps.map((step, index) => {
                const isDone = cookingDone || (isCooking && index < activeStep);
                const isCurrent = !cookingDone && activeStep === index;

                return (
                  <li
                    key={step}
                    className={
                      isCurrent
                        ? "timeline-item active"
                        : isDone
                          ? "timeline-item done"
                          : "timeline-item"
                    }
                    onClick={() => handleSelectStep(index)}
                  >
                    <span className="step-circle">
                      {isDone ? (
                        <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                      ) : (
                        index + 1
                      )}
                    </span>
                    <p>{step}</p>
                  </li>
                );
              })}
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
