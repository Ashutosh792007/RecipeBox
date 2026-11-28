import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./AboutPage.css";
import {
  faArrowRight,
  faBolt,
  faBookOpen,
  faBullseye,
  faEnvelope,
  faHeart,
  faUtensils,
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "./Navbar";
import aboutSaladImg from "../assets/FruitSalad.png";

const highlights = [
  {
    icon: faBolt,
    tone: "peach",
    title: "Easy & Quick Recipes",
    text: "Delicious meals in no time.",
  },
  {
    icon: faHeart,
    tone: "coral",
    title: "Homemade Goodness",
    text: "Wholesome food, with love.",
  },
  {
    icon: faBookOpen,
    tone: "amber",
    title: "Simple Ingredients",
    text: "Easy ingredients, big flavours.",
  },
  {
    icon: faUtensils,
    tone: "sage",
    title: "Recipes for Everyone",
    text: "From beginners to food lovers.",
  },
];

function AboutPage({ likedCount, onNavigate }) {
  return (
    <div className="about-page">
      <div className="about-nav-wrap">
        <Navbar
          activePage="about"
          likedCount={likedCount}
          onNavigate={onNavigate}
        />
      </div>

      <main className="about-main">
        {/* Top Hero & Story */}
        <section className="about-hero">
          <div className="about-hero-text">
            <span className="about-eyebrow">
              <FontAwesomeIcon icon={faUtensils} aria-hidden="true" />
              <span>About RecipeBox</span>
            </span>

            <h1>
              Good Food,
              <br />
              Made <span className="about-highlight">Simple!</span>
            </h1>

            <p className="about-lead">
              Your little kitchen companion for easy, delicious and homemade
              recipes.
            </p>

            <div className="about-story-heading">
              <span className="story-line" aria-hidden="true" />
              <h2>Our Story</h2>
              <span className="story-line" aria-hidden="true" />
            </div>

            <p className="about-story-copy">
              RecipeBox was created to make everyday cooking simple, enjoyable,
              and accessible to everyone. Whether you&apos;re a beginner or
              someone who loves experimenting in the kitchen, we&apos;re here to
              help you discover recipes you&apos;ll love.
            </p>

            <button
              type="button"
              className="about-cta-btn"
              onClick={() => onNavigate("recipes")}
            >
              <span>Explore Recipes</span>
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </button>
          </div>

          <div className="about-hero-visual">
            <span className="cooking-love-note" aria-hidden="true">
              Cooking with Love ♡
            </span>
            <div className="about-blob-frame">
              <img
                src={aboutSaladImg}
                alt="Fresh homemade fruit bowl from RecipeBox"
              />
            </div>
          </div>
        </section>

        {/* What You'll Find Here Strip */}
        <section
          className="about-features-card"
          aria-labelledby="about-features-heading"
        >
          <div className="about-features-head">
            <span className="story-line" aria-hidden="true" />
            <h2 id="about-features-heading">What You&apos;ll Find Here</h2>
            <span className="story-line" aria-hidden="true" />
          </div>

          <div className="about-features-grid">
            {highlights.map((item) => (
              <div className="about-feature-item" key={item.title}>
                <span
                  className={`feature-icon-circle ${item.tone}`}
                  aria-hidden="true"
                >
                  <FontAwesomeIcon icon={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Mission + Get in Touch */}
        <section className="about-bottom-grid">
          <div className="mission-card">
            <div className="mission-head">
              <span className="mission-icon" aria-hidden="true">
                <FontAwesomeIcon icon={faBullseye} />
              </span>
              <h2>Our Mission</h2>
            </div>

            <p>
              To make cooking easier, healthier and more enjoyable for
              everyone, one recipe at a time.
            </p>

            <span className="mission-signoff">
              Let&apos;s cook a happier, healthier you!
            </span>
          </div>

          <div className="contact-card">
            <div className="contact-head">
              <span className="contact-icon" aria-hidden="true">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <h2>Get in Touch</h2>
            </div>

            <p>
              Have a recipe suggestion or feedback? We&apos;d love to hear from
              you!
            </p>

            <a
              href="mailto:pandeyashutosh79730@gmail.com?subject=RecipeBox%20Feedback"
              className="contact-btn"
            >
              <span>Contact Us</span>
              <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Bottom Warm Banner */}
        <section className="about-banner-footer">
          <h2>Cook Something Wonderful! ♡</h2>
          <p>Made with love and a little creativity.</p>
        </section>
      </main>
    </div>
  );
}

export default AboutPage;
