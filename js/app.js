import { openProductForm } from "./components/product-form.js";
import { initActivities } from "./modules/activities.js"; // import { initActivities } from "./modules/activities.js";

initActivities();

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

const html = document.documentElement;

// Apply saved theme
function applyTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";

  html.classList.toggle("dark", savedTheme === "dark");

  updateThemeButton();
}

// Update button icon and text
function updateThemeButton() {
  const isDark = html.classList.contains("dark");

  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeText.textContent = isDark ? "Light Mode" : "Dark Mode";
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  const isDark = html.classList.toggle("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateThemeButton();
});

// Dashboard Add Product button
document.addEventListener("click", (event) => {
  const addProductButton = event.target.closest("#dashboard-add-product");

  if (addProductButton) {
    openProductForm();
  }
});

// Render Lucide icons
function renderIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Initial icon rendering
renderIcons();
