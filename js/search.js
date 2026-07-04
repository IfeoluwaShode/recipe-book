import { EDAMAM_APP_ID, EDAMAM_APP_KEY } from "./config.js";

const searchForm = document.getElementById("searchForm");
const searchResultDiv = document.querySelector(".search-result");
const container = document.querySelector(".container") || document.getElementById("pageContainer");
let searchQuery = "";

const likedRecipes = JSON.parse(localStorage.getItem("likedRecipes") || "[]");
window.likedRecipes = likedRecipes;

if (searchForm && searchResultDiv) {
  searchResultDiv.addEventListener("click", (e) => {
    const btn = e.target.closest(".like-button");
    if (btn) handleLikeButtonClick(btn.dataset.recipeId);
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    searchQuery = e.target.querySelector("input").value.trim();
    if (searchQuery) fetchAPI();
  });
}

async function fetchAPI() {
  searchResultDiv.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
    <div class="spinner" style="margin:0 auto;border-color:var(--color-border);border-top-color:var(--color-primary);"></div>
    <p style="margin-top:1rem;color:var(--color-text-muted);">Searching recipes…</p>
  </div>`;

  const baseURL = `https://api.edamam.com/search?q=${encodeURIComponent(searchQuery)}&app_id=${EDAMAM_APP_ID}&app_key=${EDAMAM_APP_KEY}&from=0&to=20`;

  try {
    const response = await fetch(baseURL);
    const data = await response.json();

    if (!data.hits || data.hits.length === 0) {
      searchResultDiv.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state__icon">🔍</div>
        <h2>No recipes found</h2>
        <p>Try a different search term like "salmon", "tacos", or "brownies".</p>
      </div>`;
      return;
    }

    generateHTML(data.hits);
  } catch {
    searchResultDiv.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <div class="empty-state__icon">⚠️</div>
      <h2>Something went wrong</h2>
      <p>Couldn't fetch recipes. Please try again in a moment.</p>
    </div>`;
  }
}

function generateHTML(results) {
  if (container) container.classList.remove("initial");

  let html = "";
  results.forEach(({ recipe }) => {
    const isLiked = likedRecipes.includes(recipe.uri);
    const calories = Math.round(recipe.calories);
    const diet = recipe.dietLabels.length > 0 ? recipe.dietLabels[0] : null;

    html += `
      <article class="recipe-card">
        <div class="recipe-card__image-wrap">
          <img class="recipe-card__image" src="${recipe.image}" alt="${recipe.label}" loading="lazy" />
        </div>
        <div class="recipe-card__body">
          <h2 class="recipe-card__title">${recipe.label}</h2>
          <div class="recipe-card__meta">
            <span class="recipe-card__tag">${calories} cal</span>
            ${diet ? `<span class="recipe-card__tag recipe-card__tag--diet">${diet}</span>` : ""}
          </div>
          <div class="recipe-card__actions">
            <a class="btn btn--primary" target="_blank" rel="noopener" href="${recipe.url}">View recipe</a>
            <button class="btn btn--ghost like-button ${isLiked ? "liked" : ""}" data-recipe-id="${recipe.uri}" aria-label="Like recipe">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isLiked ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
        </div>
      </article>`;
  });

  searchResultDiv.innerHTML = html;
}

function handleLikeButtonClick(recipeId) {
  const index = likedRecipes.indexOf(recipeId);

  if (index === -1) {
    likedRecipes.push(recipeId);
  } else {
    likedRecipes.splice(index, 1);
  }

  localStorage.setItem("likedRecipes", JSON.stringify(likedRecipes));
  updateLikeButtonState(recipeId);
}

function updateLikeButtonState(recipeId) {
  const isLiked = likedRecipes.includes(recipeId);

  document.querySelectorAll(`.like-button[data-recipe-id="${recipeId}"]`).forEach((button) => {
    button.classList.toggle("liked", isLiked);
    const svg = button.querySelector("svg");
    if (svg) svg.setAttribute("fill", isLiked ? "currentColor" : "none");
  });
}
