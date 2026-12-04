const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", () => {
  const isOpen = !sidebar.classList.contains("hidden");

  sidebar.classList.toggle("hidden");
  sidebar.classList.toggle("flex");

  menuToggle.textContent = isOpen ? "☰" : "✕";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
});

// Close mobile menu after clicking a navigation item
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 768) {
      sidebar.classList.add("hidden");
      sidebar.classList.remove("flex");

      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
});
