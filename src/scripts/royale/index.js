// Initialize the shared navigation and paper links before mounting the other sections.
import "./home.js";
import "./research.js";
import "./news.js";
import "./education.js";
import "./honors.js";
import "./misc.js";
import "./projects.js";
import "./visiting-card.js";

window.addEventListener("hashchange", () => {
  if (location.hash === "#publications") window.deck.go("research");
  if (location.hash === "#profile") window.deck.go("home");
});
