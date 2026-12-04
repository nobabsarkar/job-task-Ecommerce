const pages = {};

// Get HTML elements
const mainContent = document.getElementById("main-content");
const navLinks = document.querySelectorAll(".nav-link");

// Display selected page
function renderPage(pageName) {
  const currentPage = pages[pageName] ? pageName : "dashboard";

  mainContent.innerHTML = pages[currentPage];

  // Update active navigation link
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === currentPage;

    link.classList.toggle("bg-blue-600", isActive);
    link.classList.toggle("text-white", isActive);

    link.classList.toggle("text-slate-600", !isActive);
    link.classList.toggle("dark:text-slate-300", !isActive);
  });
}

// Handle navigation clicks
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const pageName = link.dataset.page;

    history.pushState(null, "", `#${pageName}`);

    renderPage(pageName);
  });
});

// Support browser back and forward buttons
window.addEventListener("popstate", () => {
  const pageName = location.hash.slice(1) || "dashboard";
  renderPage(pageName);
});

// Display initial page
const initialPage = location.hash.slice(1) || "dashboard";
renderPage(initialPage);

// Get HTML elements
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeText = document.getElementById("theme-text");

const html = document.documentElement;

// Apply saved theme when page loads
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

// Update button text and icon
function updateThemeButton() {
  const isDark = html.classList.contains("dark");

  if (isDark) {
    themeIcon.textContent = "☀️";
    themeText.textContent = "Light Mode";
  } else {
    themeIcon.textContent = "🌙";
    themeText.textContent = "Dark Mode";
  }
}

// Initialize button
updateThemeButton();

// Toggle theme on click
themeToggle.addEventListener("click", () => {
  html.classList.toggle("dark");

  const isDark = html.classList.contains("dark");

  // Save selected theme
  localStorage.setItem("theme", isDark ? "dark" : "light");

  // Update button
  updateThemeButton();
});
