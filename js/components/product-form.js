import { validateProduct } from "../utils/product-validation.js";

function renderProductForm() {
  const product = {
    name: formData.get("name").trim(),
    sku: formData.get("sku").trim(),
    category: formData.get("category").trim(),
    price: formData.get("price"),
    stock: formData.get("stock"),
    lowStockThreshold: formData.get("lowStockThreshold"),
  };

  const products = JSON.parse(localStorage.getItem("products")) || [];

  const validation = validateProduct(product, products);

  if (!validation.isValid) {
    showToast(Object.values(validation.errors)[0], "error");
    return;
  }

  return `
    <div
      id="product-modal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

        <!-- Modal Header -->
        <div class="mb-6 flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-900 dark:text-white">
              Add New Product
            </h2>
            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Enter your product information.
            </p>
          </div>

          <button
            type="button"
           
            id="close-product-modal"
            class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <i data-lucide="x" class="h-5 w-5"></i>
          </button>
        </div>

        <!-- Product Form -->
        <form id="product-form" class="space-y-4">

          <div>
            <label class="mb-2 block text-sm font-medium">
              Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter product name"
              required
              class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label class="mb-2 block text-sm font-medium">
                SKU
              </label>
              <input
                type="text"
                name="sku"
                placeholder="SF-1001"
                required
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">
                Category
              </label>
              <select
                name="category"
                required
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-800"
              >
                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Bags">Bags</option>
              </select>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">
                Price ($)
              </label>
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                placeholder="Enter price"
                required
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">
                Stock Quantity
              </label>
              <input
                type="number"
                name="stock"
                min="0"
                placeholder="Enter quantity"
                required
                class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

          </div>

          <div>
            <label class="mb-2 block text-sm font-medium">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              placeholder="Enter product description"
              class="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:border-slate-700 dark:bg-slate-800"
            ></textarea>
          </div>

          <!-- Form Buttons -->
          <div class="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">

            <button
              type="button"
              id="cancel-product-modal"
              class="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Save Product
            </button>

          </div>

        </form>
      </div>
    </div>
  `;
}

// Open Modal
export function openProductForm() {
  // Prevent duplicate modal
  if (document.getElementById("product-modal")) return;

  // Insert modal into body
  document.body.insertAdjacentHTML("beforeend", renderProductForm());

  // Render icons
  window.lucide?.createIcons();

  // Close modal buttons
  document
    .getElementById("close-product-modal")
    .addEventListener("click", closeProductForm);

  document
    .getElementById("cancel-product-modal")
    .addEventListener("click", closeProductForm);

  // Close when clicking outside the form
  document
    .getElementById("product-modal")
    .addEventListener("click", (event) => {
      if (event.target.id === "product-modal") {
        closeProductForm();
      }
    });

  // Handle form submission
  document
    .getElementById("product-form")
    .addEventListener("submit", handleProductSubmit);
}

// Close Modal
export function closeProductForm() {
  document.getElementById("product-modal")?.remove();
}

// Save Product to LocalStorage
function saveProduct(product) {
  // Get existing products
  const products = JSON.parse(localStorage.getItem("products")) || [];

  // Add new product
  products.push(product);

  // Save updated products
  localStorage.setItem("products", JSON.stringify(products));
}

// Handle Form Submission
function handleProductSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  const product = Object.fromEntries(formData.entries());

  product.id = crypto.randomUUID();

  product.price = Number(product.price);
  product.stock = Number(product.stock);

  saveProduct(product);

  closeProductForm();
}
