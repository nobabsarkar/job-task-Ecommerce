const pages = {
  dashboard: `
    <h2 class="text-3xl font-bold">Dashboard</h2>
    <p class="mt-2 text-slate-500 dark:text-slate-400">
      Welcome to StockFlow Inventory Management System.
    </p>

    <div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <div class="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
        <p class="text-slate-500 dark:text-slate-400">Total Products</p>
        <h3 class="mt-2 text-3xl font-bold text-blue-600">120</h3>
      </div>

      <div class="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
        <p class="text-slate-500 dark:text-slate-400">Total Stock</p>
        <h3 class="mt-2 text-3xl font-bold">850</h3>
      </div>

      <div class="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
        <p class="text-slate-500 dark:text-slate-400">Pending Orders</p>
        <h3 class="mt-2 text-3xl font-bold">15</h3>
      </div>

      <div class="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
        <p class="text-slate-500 dark:text-slate-400">Low Stock Items</p>
        <h3 class="mt-2 text-3xl font-bold text-red-500">8</h3>
      </div>
    </div>
  `,

  products: `
    <h2 class="text-3xl font-bold">Products</h2>
    <p class="mt-2 text-slate-500 dark:text-slate-400">
      Manage your products.
    </p>

    <div class="mt-8 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <h3 class="text-xl font-semibold">Product List</h3>
        <button class="rounded-lg bg-blue-600 px-4 py-2 text-white">
          + Add Product
        </button>
      </div>
      <p class="mt-4 text-slate-500 dark:text-slate-400">
        Your products will appear here.
      </p>
    </div>
  `,

  inventory: `
    <h2 class="text-3xl font-bold">Inventory</h2>
    <p class="mt-2 text-slate-500 dark:text-slate-400">
      Monitor and manage your stock levels.
    </p>

    <div class="mt-8 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h3 class="text-xl font-semibold">Inventory Overview</h3>
      <p class="mt-4 text-slate-500 dark:text-slate-400">
        Your inventory information will appear here.
      </p>
    </div>
  `,

  orders: `
    <h2 class="text-3xl font-bold">Orders</h2>
    <p class="mt-2 text-slate-500 dark:text-slate-400">
      Manage customer orders.
    </p>

    <div class="mt-8 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h3 class="text-xl font-semibold">Order List</h3>
      <p class="mt-4 text-slate-500 dark:text-slate-400">
        Your orders will appear here.
      </p>
    </div>
  `,

  activities: `
    <h2 class="text-3xl font-bold">Activities</h2>
    <p class="mt-2 text-slate-500 dark:text-slate-400">
      Track recent system activities.
    </p>

    <div class="mt-8 rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">
      <h3 class="text-xl font-semibold">Recent Activities</h3>
      <p class="mt-4 text-slate-500 dark:text-slate-400">
        No activities available yet.
      </p>
    </div>
  `,
};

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
