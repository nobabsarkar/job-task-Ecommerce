import { showToast } from "./toast.js";

export function renderEditProductForm(product) {
  return `
    <div
      id="edit-product-modal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div class="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

        <!-- Header -->
        <div class="mb-6 flex items-center justify-between">
          <h2 class="text-xl font-bold dark:text-white">
            Update Product
          </h2>

          <button
            type="button"
            id="close-edit-product"
            class="text-2xl text-slate-500"
          >
            &times;
          </button>
        </div>

        <!-- Form -->
        <form id="edit-product-form" class="space-y-4">

          <input
            type="text"
            name="name"
            value="${escapeHTML(product.name)}"
            placeholder="Product Name"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <input
            type="text"
            name="sku"
            value="${escapeHTML(product.sku)}"
            placeholder="SKU"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <input
            type="text"
            name="category"
            value="${escapeHTML(product.category)}"
            placeholder="Category"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <input
            type="number"
            name="price"
            value="${escapeHTML(product.price)}"
            placeholder="Price"
            min="0"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <input
            type="number"
            name="stock"
            value="${escapeHTML(product.stock)}"
            placeholder="Stock"
            min="0"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <input
            type="number"
            name="lowStockThreshold"
            value="${escapeHTML(product.lowStockThreshold ?? 5)}"
            placeholder="Low Stock Threshold"
            min="0"
            required
            class="w-full rounded-lg border p-3 dark:bg-slate-800"
          />

          <div class="flex justify-end gap-3 pt-4">

            <button
              type="button"
              id="cancel-edit-product"
              class="rounded-lg border cursor-pointer px-4 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="rounded-lg cursor-pointer bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Update Product
            </button>

          </div>
        </form>
      </div>
    </div>
  `;
}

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

export function openEditProductForm(product) {
  document.getElementById("edit-product-modal")?.remove();

  document.body.insertAdjacentHTML("beforeend", renderEditProductForm(product));

  const modal = document.getElementById("edit-product-modal");
  const form = document.getElementById("edit-product-form");

  // Close modal
  function closeModal() {
    modal.remove();
  }

  document
    .getElementById("close-edit-product")
    .addEventListener("click", closeModal);

  document
    .getElementById("cancel-edit-product")
    .addEventListener("click", closeModal);

  // Update product
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    const updatedProduct = {
      ...product,
      name: formData.get("name").trim(),
      sku: formData.get("sku").trim(),
      category: formData.get("category").trim(),
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      lowStockThreshold: Number(formData.get("lowStockThreshold")),
    };

    const products = JSON.parse(localStorage.getItem("products") || "[]");

    const updatedProducts = products.map((item) =>
      item.id === product.id ? updatedProduct : item,
    );

    // localStorage.setItem("products", JSON.stringify(updatedProducts));

    // closeModal();

    // // Notify Products page
    // document.dispatchEvent(new Event("products-updated"));

    localStorage.setItem("products", JSON.stringify(updatedProducts));

    // Close modal
    closeModal();

    // Refresh product table
    document.dispatchEvent(new Event("products-updated"));

    // Show success toast
    showToast("Product updated successfully!", "success");
  });
}
