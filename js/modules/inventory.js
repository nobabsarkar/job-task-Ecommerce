// import { getProducts } from "../modules/products.js";

// // Get stock status
// export function getStockStatus(product) {
//   const stock = Number(product.stock) || 0;
//   const threshold = Number(product.lowStockThreshold ?? 5);

//   if (stock <= 0) {
//     return {
//       label: "Out of Stock",
//       className: "bg-red-100 text-red-700",
//     };
//   }

//   if (stock <= threshold) {
//     return {
//       label: "Low Stock",
//       className: "bg-yellow-100 text-yellow-700",
//     };
//   }

//   return {
//     label: "In Stock",
//     className: "bg-green-100 text-green-700",
//   };
// }

// // Render inventory table rows
// function renderInventoryRows(products) {
//   if (products.length === 0) {
//     return `
//       <tr>
//         <td colspan="6" class="p-8 text-center text-slate-500">
//           No products available in inventory.
//         </td>
//       </tr>
//     `;
//   }

//   return products
//     .map((product) => {
//       const status = getStockStatus(product);

//       return `
//       <tr class="border-b border-slate-100 dark:border-slate-800">

//         <td class="p-4 font-medium dark:text-white">
//           ${escapeHTML(product.name)}
//         </td>

//         <td class="p-4">
//           ${escapeHTML(product.sku)}
//         </td>

//         <td class="p-4">
//           ${escapeHTML(product.category)}
//         </td>

//         <td class="p-4 font-semibold dark:text-white">
//           ${Number(product.stock) || 0}
//         </td>

//         <td class="p-4">
//           ${Number(product.lowStockThreshold ?? 5)}
//         </td>

//         <td class="p-4">
//           <span class="rounded-full px-3 py-1 text-xs font-semibold ${status.className}">
//             ${status.label}
//           </span>
//         </td>

//       </tr>
//     `;
//     })
//     .join("");
// }

// // Escape HTML
// function escapeHTML(value) {
//   return String(value ?? "").replace(
//     /[&<>"']/g,
//     (char) =>
//       ({
//         "&": "&amp;",
//         "<": "&lt;",
//         ">": "&gt;",
//         '"': "&quot;",
//         "'": "&#39;",
//       })[char],
//   );
// }

// // Render Inventory Page
// export function renderInventory() {
//   const products = getProducts();

//   return `
//     <div class="space-y-6">

//       <!-- Header -->
//       <div>
//         <h2 class="text-3xl font-bold dark:text-white">
//           Inventory
//         </h2>

//         <p class="mt-2 text-slate-500 dark:text-slate-400">
//           Monitor and manage your stock levels.
//         </p>
//       </div>

//       <!-- Inventory Overview -->
//       <div class="rounded-xl bg-white p-6 shadow-sm dark:bg-slate-900">

//         <div class="mb-6">
//           <h3 class="text-xl font-semibold dark:text-white">
//             Current Stock
//           </h3>

//           <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
//             View the current stock quantity of all products.
//           </p>
//         </div>

//         <!-- Inventory Table -->
//         <div class="overflow-x-auto">

//           <table class="w-full min-w-[750px] text-left">

//             <thead class="bg-slate-50 dark:bg-slate-800">
//               <tr>
//                 <th class="p-4">Product Name</th>
//                 <th class="p-4">SKU</th>
//                 <th class="p-4">Category</th>
//                 <th class="p-4">Current Stock</th>
//                 <th class="p-4">Low Stock Limit</th>
//                 <th class="p-4">Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               ${renderInventoryRows(products)}
//             </tbody>

//           </table>

//         </div>
//       </div>
//     </div>
//   `;
// }

import { getProducts } from "../modules/products.js";

// LocalStorage keys
const HISTORY_KEY = "stockAdjustments";

// ----------------------------------
// LocalStorage Helpers
// ----------------------------------

function getStockHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));
}

function saveStockHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// ----------------------------------
// Helper Functions
// ----------------------------------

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

function getStockStatus(product) {
  const stock = Number(product.stock) || 0;
  const threshold = Number(product.lowStockThreshold ?? 5);

  if (stock <= 0) {
    return {
      label: "Out of Stock",
      className: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    };
  }

  if (stock <= threshold) {
    return {
      label: "Low Stock",
      className:
        "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    };
  }

  return {
    label: "In Stock",
    className:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  };
}

function formatDate(date) {
  return new Date(date).toLocaleString("en-BD", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// ----------------------------------
// Inventory Statistics
// ----------------------------------

function getInventoryStats(products) {
  return products.reduce(
    (stats, product) => {
      const stock = Number(product.stock) || 0;
      const status = getStockStatus(product);

      stats.totalProducts++;
      stats.totalStock += stock;

      if (status.label === "Low Stock") {
        stats.lowStock++;
      }

      if (status.label === "Out of Stock") {
        stats.outOfStock++;
      }

      return stats;
    },
    {
      totalProducts: 0,
      totalStock: 0,
      lowStock: 0,
      outOfStock: 0,
    },
  );
}

// ----------------------------------
// Render Inventory Rows
// ----------------------------------

function renderInventoryRows(products) {
  if (products.length === 0) {
    return `
      <tr>
        <td colspan="7" class="p-10 text-center">
          <div class="flex flex-col items-center gap-2">
            <i data-lucide="package-open" class="h-10 w-10 text-slate-400"></i>
            <p class="font-medium text-slate-600 dark:text-slate-300">
              No products found
            </p>
            <p class="text-sm text-slate-400">
              Add products to manage your inventory.
            </p>
          </div>
        </td>
      </tr>
    `;
  }

  return products
    .map((product) => {
      const status = getStockStatus(product);
      const stock = Number(product.stock) || 0;

      return `
      <tr
        class="inventory-row border-b border-slate-100 transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
        data-search="${escapeHTML(
          `${product.name} ${product.sku} ${product.category}`.toLowerCase(),
        )}"
      >

        <td class="p-4">
          <p class="font-semibold text-slate-800 dark:text-white">
            ${escapeHTML(product.name)}
          </p>
          <p class="mt-1 text-xs text-slate-400">
            ${escapeHTML(product.sku)}
          </p>
        </td>

        <td class="p-4 text-sm text-slate-600 dark:text-slate-300">
          ${escapeHTML(product.category)}
        </td>

        <td class="p-4">
          <span class="font-bold text-slate-800 dark:text-white">
            ${stock}
          </span>
          <span class="ml-1 text-xs text-slate-400">units</span>
        </td>

        <td class="p-4 text-sm text-slate-600 dark:text-slate-300">
          ${Number(product.lowStockThreshold ?? 5)}
        </td>

        <td class="p-4">
          <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${status.className}">
            ${status.label}
          </span>
        </td>

        <td class="p-4">
          <div class="flex items-center gap-2">

            <button
              data-action="stock-in"
              data-id="${escapeHTML(product.id)}"
              class="rounded-lg cursor-pointer bg-emerald-50 p-2 text-emerald-600 transition hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20"
              title="Increase Stock"
            >
              <i data-lucide="plus" class="h-4 w-4"></i>
            </button>

            <button
              data-action="stock-out"
              data-id="${escapeHTML(product.id)}"
              class="rounded-lg cursor-pointer bg-red-50 p-2 text-red-600 transition hover:bg-red-100 dark:bg-red-500/10 dark:hover:bg-red-500/20"
              title="Decrease Stock"
              ${stock <= 0 ? "disabled" : ""}
            >
              <i data-lucide="minus" class="h-4 w-4"></i>
            </button>

            <button
              data-action="threshold"
              data-id="${escapeHTML(product.id)}"
              class="rounded-lg cursor-pointer bg-blue-50 p-2 text-blue-600 transition hover:bg-blue-100 dark:bg-blue-500/10 dark:hover:bg-blue-500/20"
              title="Configure Low Stock Limit"
            >
              <i data-lucide="settings-2" class="h-4 w-4"></i>
            </button>

          </div>
        </td>

      </tr>
    `;
    })
    .join("");
}

// ----------------------------------
// Render Stock History
// ----------------------------------

function renderStockHistory() {
  const history = getStockHistory();

  if (history.length === 0) {
    return `
      <tr>
        <td colspan="7" class="p-8 text-center text-sm text-slate-400">
          No stock adjustments have been recorded yet.
        </td>
      </tr>
    `;
  }

  return history
    .slice(0, 50)
    .map(
      (item) => `
    <tr class="border-b border-slate-100 dark:border-slate-800">

      <td class="p-4">
        <p class="font-medium text-slate-800 dark:text-white">
          ${escapeHTML(item.productName)}
        </p>
        <p class="mt-1 text-xs text-slate-400">
          ${escapeHTML(item.sku)}
        </p>
      </td>

      <td class="p-4">
        <span class="rounded-full px-3 py-1 text-xs font-semibold ${
          item.type === "IN"
            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
            : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
        }">
          ${item.type === "IN" ? "Stock In" : "Stock Out"}
        </span>
      </td>

      <td class="p-4 font-semibold text-slate-700 dark:text-slate-200">
        ${item.quantity}
      </td>

      <td class="p-4 text-sm text-slate-500">
        ${item.previousStock}
      </td>

      <td class="p-4 text-sm font-semibold text-slate-700 dark:text-slate-200">
        ${item.newStock}
      </td>

      <td class="p-4 text-sm text-slate-500 dark:text-slate-400">
        ${escapeHTML(item.reason)}
      </td>

      <td class="p-4 text-xs text-slate-400">
        ${formatDate(item.createdAt)}
      </td>

    </tr>
  `,
    )
    .join("");
}

// ----------------------------------
// Render Inventory Page
// ----------------------------------

export function renderInventory() {
  const products = getProducts();
  const stats = getInventoryStats(products);

  return `
    <div id="inventory-page" class="space-y-6">

      <!-- Page Header -->
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-800 dark:text-white sm:text-3xl">
            Inventory Management
          </h2>

          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Monitor stock levels, manage inventory and track adjustments.
          </p>
        </div>
      </div>

      <!-- Statistics -->
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <p class="text-sm text-slate-500 dark:text-slate-400">Total Products</p>
            <span class="rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-500/10">
              <i data-lucide="package" class="h-5 w-5"></i>
            </span>
          </div>
          <h3 class="mt-4 text-2xl font-bold text-slate-800 dark:text-white">
            ${stats.totalProducts}
          </h3>
          <p class="mt-1 text-xs text-slate-400">Products in inventory</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <p class="text-sm text-slate-500 dark:text-slate-400">Total Stock Units</p>
            <span class="rounded-lg bg-violet-100 p-2 text-violet-600 dark:bg-violet-500/10">
              <i data-lucide="boxes" class="h-5 w-5"></i>
            </span>
          </div>
          <h3 class="mt-4 text-2xl font-bold text-slate-800 dark:text-white">
            ${stats.totalStock.toLocaleString()}
          </h3>
          <p class="mt-1 text-xs text-slate-400">Available stock quantity</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <p class="text-sm text-slate-500 dark:text-slate-400">Low Stock</p>
            <span class="rounded-lg bg-amber-100 p-2 text-amber-600 dark:bg-amber-500/10">
              <i data-lucide="alert-triangle" class="h-5 w-5"></i>
            </span>
          </div>
          <h3 class="mt-4 text-2xl font-bold text-amber-600">
            ${stats.lowStock}
          </h3>
          <p class="mt-1 text-xs text-slate-400">Products need restocking</p>
        </div>

        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div class="flex items-center justify-between">
            <p class="text-sm text-slate-500 dark:text-slate-400">Out of Stock</p>
            <span class="rounded-lg bg-red-100 p-2 text-red-600 dark:bg-red-500/10">
              <i data-lucide="package-x" class="h-5 w-5"></i>
            </span>
          </div>
          <h3 class="mt-4 text-2xl font-bold text-red-600">
            ${stats.outOfStock}
          </h3>
          <p class="mt-1 text-xs text-slate-400">Products unavailable</p>
        </div>

      </div>

      <!-- Low Stock Alert -->
      ${
        stats.lowStock + stats.outOfStock > 0
          ? `
            <div class="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-500/20 dark:bg-amber-500/5">
              <i data-lucide="bell-ring" class="mt-0.5 h-5 w-5 shrink-0 text-amber-600"></i>
              <div>
                <h3 class="font-semibold text-amber-800 dark:text-amber-400">
                  Inventory Alert
                </h3>
                <p class="mt-1 text-sm text-amber-700 dark:text-amber-300">
                  ${stats.lowStock + stats.outOfStock} product(s) need attention.
                  Check the stock status and restock when necessary.
                </p>
              </div>
            </div>
          `
          : `
            <div class="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-500/20 dark:bg-emerald-500/5">
              <i data-lucide="check-circle" class="h-5 w-5 text-emerald-600"></i>
              <p class="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                All products have sufficient stock.
              </p>
            </div>
          `
      }

      <!-- Current Stock Table -->
      <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div class="flex flex-col gap-4 border-b border-slate-100 p-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h3 class="text-lg font-semibold text-slate-800 dark:text-white">
              Current Stock
            </h3>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage product quantities and stock thresholds.
            </p>
          </div>

          <div class="relative w-full sm:max-w-xs">
            <i data-lucide="search" class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i>
            <input
              id="inventory-search"
              type="search"
              placeholder="Search products..."
              class="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[850px] text-left">

            <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <tr>
                <th class="p-4">Product</th>
                <th class="p-4">Category</th>
                <th class="p-4">Current Stock</th>
                <th class="p-4">Low Stock Limit</th>
                <th class="p-4">Status</th>
                <th class="p-4">Actions</th>
              </tr>
            </thead>

            <tbody id="inventory-table-body">
              ${renderInventoryRows(products)}
            </tbody>

          </table>
        </div>

        <div class="border-t border-slate-100 px-5 py-3 dark:border-slate-800">
          <p class="text-xs text-slate-400">
            Showing ${products.length} product(s)
          </p>
        </div>

      </div>

      <!-- Stock Adjustment History -->
      <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div class="border-b border-slate-100 p-5 dark:border-slate-800">
          <div class="flex items-center gap-3">
            <span class="rounded-lg bg-blue-100 p-2 text-blue-600 dark:bg-blue-500/10">
              <i data-lucide="history" class="h-5 w-5"></i>
            </span>
            <div>
              <h3 class="text-lg font-semibold text-slate-800 dark:text-white">
                Stock Adjustment History
              </h3>
              <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Track all stock increases and decreases.
              </p>
            </div>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full min-w-[900px] text-left">

            <thead class="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <tr>
                <th class="p-4">Product</th>
                <th class="p-4">Type</th>
                <th class="p-4">Quantity</th>
                <th class="p-4">Previous Stock</th>
                <th class="p-4">New Stock</th>
                <th class="p-4">Reason</th>
                <th class="p-4">Date</th>
              </tr>
            </thead>

            <tbody>
              ${renderStockHistory()}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  `;
}

// ----------------------------------
// Modal
// ----------------------------------

function closeInventoryModal() {
  document.getElementById("inventory-modal")?.remove();
}

function openInventoryModal(productId, type) {
  const products = getProducts();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    alert("Product not found.");
    return;
  }

  const isThreshold = type === "threshold";
  const isStockIn = type === "IN";

  const title = isThreshold
    ? "Configure Low Stock Limit"
    : isStockIn
      ? "Increase Stock"
      : "Decrease Stock";

  const description = isThreshold
    ? "Set the minimum stock quantity for this product."
    : isStockIn
      ? "Add new stock to your inventory."
      : "Remove stock from your inventory.";

  const currentValue = isThreshold
    ? Number(product.lowStockThreshold ?? 5)
    : Number(product.stock) || 0;

  document.getElementById("inventory-modal")?.remove();

  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div
        id="inventory-modal"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      >

        <div class="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">

          <div class="mb-5 flex items-start justify-between gap-3">

            <div>
              <h3 class="text-xl font-bold text-slate-800 dark:text-white">
                ${title}
              </h3>

              <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
                ${description}
              </p>
            </div>

            <button
              type="button"
              data-action="close-modal"
              class="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <i data-lucide="x" class="h-5 w-5"></i>
            </button>

          </div>

          <div class="mb-5 rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
            <p class="text-sm font-semibold text-slate-800 dark:text-white">
              ${escapeHTML(product.name)}
            </p>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              SKU: ${escapeHTML(product.sku)}
            </p>

            <p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Current stock:
              <strong>${Number(product.stock) || 0} units</strong>
            </p>
          </div>

          <form id="inventory-adjustment-form" data-product-id="${escapeHTML(productId)}" data-type="${type}">

            <div class="mb-4">

              <label class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                ${isThreshold ? "Low Stock Threshold" : "Quantity"}
              </label>

              <input
                type="number"
                name="quantity"
                min="${isThreshold ? 0 : 1}"
                step="1"
                required
                value="${isThreshold ? currentValue : ""}"
                placeholder="${isThreshold ? "Enter minimum stock limit" : "Enter quantity"}"
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />

              ${
                !isThreshold
                  ? `
                    <p class="mt-2 text-xs text-slate-400">
                      ${
                        isStockIn
                          ? "This quantity will be added to current stock."
                          : "Stock cannot be reduced below zero."
                      }
                    </p>
                  `
                  : ""
              }

            </div>

            ${
              !isThreshold
                ? `
                  <div class="mb-5">

                    <label class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Reason
                    </label>

                    <input
                      type="text"
                      name="reason"
                      required
                      maxlength="120"
                      placeholder="${isStockIn ? "e.g. New stock received" : "e.g. Damaged items"}"
                      class="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />

                  </div>
                `
                : ""
            }

            <div id="inventory-modal-error" class="mb-4 hidden rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400"></div>

            <div class="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

              <button
                type="button"
                data-action="close-modal"
                class="rounded-lg cursor-pointer cursor-pointer border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="rounded-lg cursor-pointer cursor-pointer ${
                  isThreshold
                    ? "bg-blue-600 hover:bg-blue-700"
                    : isStockIn
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-red-600 hover:bg-red-700"
                } px-5 py-2.5 text-sm font-semibold text-white transition"
              >
                ${isThreshold ? "Save Threshold" : isStockIn ? "Add Stock" : "Remove Stock"}
              </button>

            </div>

          </form>

        </div>

      </div>
    `,
  );

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ----------------------------------
// Refresh Inventory Page
// ----------------------------------

// function refreshInventory() {
//   const page = document.getElementById("inventory-page");

//   if (!page) return;

//   page.outerHTML = renderInventory();

//   if (window.lucide) {
//     window.lucide.createIcons();
//   }
// }
function refreshInventory() {
  const inventoryPage = document.querySelector("#inventory-page");

  if (!inventoryPage) return;

  inventoryPage.outerHTML = renderInventory();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ----------------------------------
// Event Listeners
// ----------------------------------

// Prevent duplicate event listeners
if (!document.documentElement.dataset.inventoryEvents) {
  document.documentElement.dataset.inventoryEvents = "true";

  // Button clicks
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const action = button.dataset.action;
    const productId = button.dataset.id;

    if (action === "close-modal") {
      closeInventoryModal();
      return;
    }

    if (action === "stock-in") {
      openInventoryModal(productId, "IN");
      return;
    }

    if (action === "stock-out") {
      openInventoryModal(productId, "OUT");
      return;
    }

    if (action === "threshold") {
      openInventoryModal(productId, "threshold");
    }
  });

  // Form submission
  document.addEventListener("submit", (event) => {
    if (event.target.id !== "inventory-adjustment-form") return;

    event.preventDefault();

    const form = event.target;
    const productId = form.dataset.productId;
    const type = form.dataset.type;

    const quantityInput = form.elements.quantity;
    const quantity = Number(quantityInput.value);

    const errorElement = document.getElementById("inventory-modal-error");

    const showError = (message) => {
      errorElement.textContent = message;
      errorElement.classList.remove("hidden");
    };

    if (!Number.isInteger(quantity) || quantity < 0) {
      showError("Please enter a valid non-negative whole number.");
      return;
    }

    const products = getProducts();
    const product = products.find((item) => item.id === productId);

    if (!product) {
      showError("Product not found.");
      return;
    }

    // Configure low-stock threshold
    if (type === "threshold") {
      product.lowStockThreshold = quantity;

      saveProducts(products);
      closeInventoryModal();
      refreshInventory();

      document.dispatchEvent(new Event("products-updated"));
      return;
    }

    // Stock adjustment requires positive quantity
    if (quantity <= 0) {
      showError("Quantity must be greater than zero.");
      return;
    }

    const previousStock = Number(product.stock) || 0;

    let newStock;

    if (type === "IN") {
      newStock = previousStock + quantity;
    } else {
      newStock = previousStock - quantity;

      if (newStock < 0) {
        showError(
          `Insufficient stock. Only ${previousStock} units are available.`,
        );
        return;
      }
    }

    const reason = form.elements.reason.value.trim();

    if (!reason) {
      showError("Please provide a reason for this adjustment.");
      return;
    }

    // Update product stock
    product.stock = newStock;

    // Save product data
    saveProducts(products);

    // Create adjustment history
    const history = getStockHistory();

    history.unshift({
      id: crypto.randomUUID(),
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      type,
      quantity,
      previousStock,
      newStock,
      reason,
      createdAt: new Date().toISOString(),
    });

    saveStockHistory(history);

    closeInventoryModal();
    refreshInventory();

    // Notify other pages that products have changed
    document.dispatchEvent(new Event("products-updated"));
  });

  // Inventory search
  document.addEventListener("input", (event) => {
    if (event.target.id !== "inventory-search") return;

    const searchTerm = event.target.value.toLowerCase().trim();

    document.querySelectorAll(".inventory-row").forEach((row) => {
      const searchableText = row.dataset.search || "";

      row.classList.toggle("hidden", !searchableText.includes(searchTerm));
    });
  });
}
