import "./components/sidebar.js";
import { renderDashboard } from "./modules/dashboard.js";
import { renderProducts } from "./modules/products.js";
import { renderInventory } from "./modules/inventory.js";
import { renderOrders } from "./modules/orders.js";
import { renderActivities } from "./modules/activities.js";

// Page configuration
const pages = {
  dashboard: renderDashboard,
  products: renderProducts,
  inventory: renderInventory,
  orders: renderOrders,
  activities: renderActivities,
};

// HTML elements
const mainContent = document.getElementById("main-content");
const navLinks = document.querySelectorAll(".nav-link");

// Render page
function renderPage(pageName) {
  const currentPage = pages[pageName] ? pageName : "dashboard";

  // Load page content
  mainContent.innerHTML = pages[currentPage]();

  // Render Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Update active navigation
  navLinks.forEach((link) => {
    const isActive = link.dataset.page === currentPage;

    link.classList.toggle("bg-blue-600", isActive);
    link.classList.toggle("text-white", isActive);

    link.classList.toggle("text-slate-600", !isActive);
    link.classList.toggle("dark:text-slate-300", !isActive);

    link.classList.toggle("hover:bg-slate-100", !isActive);
    link.classList.toggle("dark:hover:bg-slate-800", !isActive);
  });
}

// Navigation events
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const pageName = link.dataset.page;

    if (!pages[pageName]) return;

    history.pushState(null, "", `#${pageName}`);

    renderPage(pageName);
  });
});

// Browser back/forward
window.addEventListener("popstate", () => {
  renderPage(location.hash.slice(1) || "dashboard");
});

// Initial page
renderPage(location.hash.slice(1) || "dashboard");
