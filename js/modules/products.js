import { openProductForm } from "../components/product-form.js";
import { openEditProductForm } from "../components/edit-product-form.js";
import { showDeleteConfirmModal } from "../components/delete-confirm-modal.js";
import { addActivity } from "../utils/activity-log.js";
// Filter and sorting states
let searchTerm = "";
let categoryFilter = "all";
let sortBy = "default";

// Get products from localStorage
export function getProducts() {
  try {
    const products = JSON.parse(localStorage.getItem("products")) || [];

    let updated = false;

    products.forEach((product) => {
      if (!product.id) {
        product.id = crypto.randomUUID();
        updated = true;
        addActivity(`Created product: ${product.name}`, "product");
      }
    });

    if (updated) {
      localStorage.setItem("products", JSON.stringify(products));
    }

    return products;
  } catch {
    return [];
  }
}

// Escape HTML
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[char],
  );
}

// Get unique categories
function getCategories(products) {
  return [
    ...new Set(products.map((product) => product.category).filter(Boolean)),
  ];
}

// Search, filter and sort products
function getFilteredProducts(products) {
  let filteredProducts = [...products];

  // Product Search
  if (searchTerm.trim()) {
    const search = searchTerm.toLowerCase().trim();

    filteredProducts = filteredProducts.filter((product) =>
      [product.name, product.sku, product.category].some((value) =>
        String(value ?? "")
          .toLowerCase()
          .includes(search),
      ),
    );
  }

  // Category Filter
  if (categoryFilter !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === categoryFilter,
    );
  }

  // Price and Stock Sorting
  switch (sortBy) {
    case "price-low":
      filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
      break;

    case "price-high":
      filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
      break;

    case "stock-low":
      filteredProducts.sort((a, b) => Number(a.stock) - Number(b.stock));
      break;

    case "stock-high":
      filteredProducts.sort((a, b) => Number(b.stock) - Number(a.stock));
      break;
  }

  return filteredProducts;
}

// Render product rows
function renderProductRows(products) {
  if (products.length === 0) {
    return `
      <tr>
        <td colspan="8" class="p-8 text-center text-slate-500">
          No products found.
        </td>
      </tr>
    `;
  }

  return products
    .map((product) => {
      const stock = Number(product.stock) || 0;
      const threshold = Number(product.lowStockThreshold ?? 5);

      let status = "In Stock";
      let statusClass = "bg-green-100 text-green-700";

      if (stock <= 0) {
        status = "Out of Stock";
        statusClass = "bg-red-100 text-red-700";
      } else if (stock <= threshold) {
        status = "Low Stock";
        statusClass = "bg-yellow-100 text-yellow-700";
      }

      return `
      <tr class="border-b border-slate-100 dark:border-slate-800">

        <td class="p-4 font-medium dark:text-white">
          ${escapeHTML(product.name)}
        </td>

        <td class="p-4">${escapeHTML(product.sku)}</td>

        <td class="p-4">${escapeHTML(product.category)}</td>

        <td class="p-4">
          $${Number(product.price).toLocaleString("en-BD")}
        </td>

        <td class="p-4">${stock}</td>

        <td class="p-4">${threshold}</td>

        <td class="p-4">
          <span class="rounded-full px-3 py-1 text-xs font-semibold ${statusClass}">
            ${status}
          </span>
        </td>

        <td class="p-4">
          <div class="flex items-center gap-3">

            <button
              type="button"
              data-product-action="edit"
              data-product-id="${escapeHTML(product.id)}"
              class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800"
              title="Edit Product"
            >
              Edit
            </button>

            <button
              type="button"
              data-product-action="delete"
              data-product-id="${escapeHTML(product.id)}"
              class="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-slate-800"
              title="Delete Product"
            >
              Delete
            </button>

          </div>
        </td>

      </tr>
    `;
    })
    .join("");
}

// Render category options
function renderCategoryOptions(products) {
  const categories = getCategories(products);

  return `
    <option value="all">All Categories</option>

    ${categories
      .map(
        (category) => `
      <option
        value="${escapeHTML(category)}"
        ${categoryFilter === category ? "selected" : ""}
      >
        ${escapeHTML(category)}
      </option>
    `,
      )
      .join("")}
  `;
}

// Refresh product table
function refreshProductsView() {
  const products = getProducts();
  const filteredProducts = getFilteredProducts(products);

  const tableBody = document.getElementById("products-table-body");

  if (!tableBody) return;

  tableBody.innerHTML = renderProductRows(filteredProducts);

  // Update total count
  const totalProducts = document.getElementById("total-products");

  if (totalProducts) {
    totalProducts.textContent = `Showing ${filteredProducts.length} of ${products.length}`;
  }

  // Refresh categories
  const categorySelect = document.getElementById("category-filter");

  if (categorySelect) {
    const categories = getCategories(products);

    if (categoryFilter !== "all" && !categories.includes(categoryFilter)) {
      categoryFilter = "all";
    }

    categorySelect.innerHTML = renderCategoryOptions(products);
    categorySelect.value = categoryFilter;
  }
}

// Render Products Page
export function renderProducts() {
  const products = getProducts();

  const filteredProducts = getFilteredProducts(products);

  return `
    <div class="space-y-6">

      <!-- Header -->
      <div class="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h2 class="text-3xl font-bold dark:text-white">
            Products
          </h2>

          <p class="mt-2 text-slate-500 dark:text-slate-400">
            Manage your products.
          </p>
        </div>

        <button
          id="products-add-product"
          class="rounded-lg cursor-pointer bg-blue-600 px-4 py-2.5 text-white hover:bg-blue-700"
        >
          + Add Product
        </button>

      </div>

      <!-- Product List -->
      <div class="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-slate-900">

        <div class="p-6">

          <div class="mb-5">
            <h3 class="text-xl font-semibold dark:text-white">
              Product List
            </h3>

            <p
              id="total-products"
              class="mt-1 text-sm text-slate-500"
            >
              Showing ${filteredProducts.length} of ${products.length}
            </p>
          </div>

          <!-- Search, Filter and Sort -->
          <div class="grid grid-cols-1 gap-4 md:grid-cols-3">

            <!-- Search -->
            <div>
              <label class="mb-2 block text-sm font-medium dark:text-white">
                Search Products
              </label>

              <input
                type="search"
                id="product-search"
                value="${escapeHTML(searchTerm)}"
                placeholder="Search name, SKU..."
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </div>

            <!-- Category Filter -->
            <div>
              <label class="mb-2 block text-sm font-medium dark:text-white">
                Filter by Category
              </label>

              <select
                id="category-filter"
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                ${renderCategoryOptions(products)}
              </select>
            </div>

            <!-- Sorting -->
            <div>
              <label class="mb-2 block text-sm font-medium dark:text-white">
                Sort Products
              </label>

              <select
                id="product-sort"
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="default" ${sortBy === "default" ? "selected" : ""}>
                  Default
                </option>

                <option value="price-low" ${sortBy === "price-low" ? "selected" : ""}>
                  Price: Low to High
                </option>

                <option value="price-high" ${sortBy === "price-high" ? "selected" : ""}>
                  Price: High to Low
                </option>

                <option value="stock-low" ${sortBy === "stock-low" ? "selected" : ""}>
                  Stock: Low to High
                </option>

                <option value="stock-high" ${sortBy === "stock-high" ? "selected" : ""}>
                  Stock: High to Low
                </option>
              </select>
            </div>

          </div>
        </div>

        <!-- Product Table -->
        <div class="overflow-x-auto">

          <table class="w-full min-w-[950px] text-left">

            <thead class="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th class="p-4">Name</th>
                <th class="p-4">SKU</th>
                <th class="p-4">Category</th>
                <th class="p-4">Price</th>
                <th class="p-4">Stock</th>
                <th class="p-4">Low Stock Limit</th>
                <th class="p-4">Status</th>
                <th class="p-4">Actions</th>
              </tr>
            </thead>

            <tbody id="products-table-body">
              ${renderProductRows(filteredProducts)}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  `;
}

// Product Search
document.addEventListener("input", (event) => {
  if (event.target.id === "product-search") {
    searchTerm = event.target.value;
    refreshProductsView();
  }
});

// Category Filter and Sorting
document.addEventListener("change", (event) => {
  if (event.target.id === "category-filter") {
    categoryFilter = event.target.value;
    refreshProductsView();
  }

  if (event.target.id === "product-sort") {
    sortBy = event.target.value;
    refreshProductsView();
  }
});

// Add, Edit and Delete Actions
document.addEventListener("click", (event) => {
  // ADD PRODUCT
  const addButton = event.target.closest("#products-add-product");

  if (addButton) {
    openProductForm();
    return;
  }

  const button = event.target.closest("[data-product-action]");

  if (!button) return;

  const productId = button.dataset.productId;
  const action = button.dataset.productAction;

  const products = getProducts();

  // EDIT PRODUCT
  if (action === "edit") {
    const selectedProduct = products.find(
      (product) => product.id === productId,
    );

    if (!selectedProduct) {
      alert("Product not found!");
      return;
    }

    openEditProductForm(selectedProduct);
  }

  // DELETE PRODUCT
  // if (action === "delete") {
  //   const confirmed = confirm("Are you sure you want to delete this product?");

  //   if (!confirmed) return;

  //   const updatedProducts = products.filter(
  //     (product) => product.id !== productId,
  //   );

  //   localStorage.setItem("products", JSON.stringify(updatedProducts));

  //   document.dispatchEvent(new Event("products-updated"));
  // }
  // DELETE PRODUCT
  if (action === "delete") {
    showDeleteConfirmModal(() => {
      const updatedProducts = products.filter(
        (product) => product.id !== productId,
      );

      localStorage.setItem("products", JSON.stringify(updatedProducts));

      document.dispatchEvent(new Event("products-updated"));
    });
  }
});

// Listen for Add, Edit and Delete updates
document.addEventListener("products-updated", () => {
  refreshProductsView();
});
