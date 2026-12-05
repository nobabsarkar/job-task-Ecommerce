// import { validateProduct } from "../utils/product-validation.js";

// function renderProductForm() {
//   return `
//     <div id="product-modal"
//       class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

//       <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

//         <div class="mb-6 flex items-center justify-between">
//           <div>
//             <h2 class="text-xl font-bold text-slate-900 dark:text-white">
//               Add New Product
//             </h2>
//             <p class="mt-1 text-sm text-slate-500">
//               Enter your product information.
//             </p>
//           </div>

//           <button type="button" id="close-product-modal"
//             class="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
//             <i data-lucide="x" class="h-5 w-5"></i>
//           </button>
//         </div>

//         <form id="product-form" class="space-y-4" novalidate>

//           <!-- Product Name -->
//           <div>
//             <label class="mb-2 block text-sm font-medium">Product Name</label>
//             <input type="text" name="name" placeholder="Enter product name"
//               class="form-input w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:bg-slate-800" />
//             <p id="name-error" class="mt-1 text-sm text-red-500"></p>
//           </div>

//           <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

//             <!-- SKU -->
//             <div>
//               <label class="mb-2 block text-sm font-medium">SKU</label>
//               <input type="text" name="sku" placeholder="SF-1001"
//                 class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
//               <p id="sku-error" class="mt-1 text-sm text-red-500"></p>
//             </div>

//             <!-- Category -->
//             <div>
//               <label class="mb-2 block text-sm font-medium">Category</label>
//               <select name="category"
//                 class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800">
//                 <option value="">Select category</option>
//                 <option value="Electronics">Electronics</option>
//                 <option value="Accessories">Accessories</option>
//                 <option value="Clothing">Clothing</option>
//                 <option value="Bags">Bags</option>
//               </select>
//               <p id="category-error" class="mt-1 text-sm text-red-500"></p>
//             </div>

//             <!-- Price -->
//             <div>
//               <label class="mb-2 block text-sm font-medium">Price ($)</label>
//               <input type="number" name="price" min="0" step="0.01"
//                 placeholder="Enter price"
//                 class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
//               <p id="price-error" class="mt-1 text-sm text-red-500"></p>
//             </div>

//             <!-- Stock -->
//             <div>
//               <label class="mb-2 block text-sm font-medium">Stock Quantity</label>
//               <input type="number" name="stock" min="0" step="1"
//                 placeholder="Enter quantity"
//                 class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
//               <p id="stock-error" class="mt-1 text-sm text-red-500"></p>
//             </div>

//             <!-- Low Stock Threshold -->
//             <div>
//               <label class="mb-2 block text-sm font-medium">Low Stock Threshold</label>
//               <input type="number" name="lowStockThreshold"
//                 min="0" step="1" value="5"
//                 class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
//               <p id="lowStockThreshold-error" class="mt-1 text-sm text-red-500"></p>
//             </div>

//           </div>

//           <!-- Description -->
//           <div>
//             <label class="mb-2 block text-sm font-medium">Description</label>
//             <textarea name="description" rows="3"
//               placeholder="Enter product description"
//               class="w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800"></textarea>
//           </div>

//           <div class="flex justify-end gap-3 border-t border-slate-200 pt-5">

//             <button type="button" id="cancel-product-modal"
//               class="rounded-lg cursor-pointer border px-4 py-2.5 text-sm font-semibold">
//               Cancel
//             </button>

//             <button type="submit"
//               class="rounded-lg cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
//               Save Product
//             </button>

//           </div>

//         </form>
//       </div>
//     </div>
//   `;
// }

// function showSuccessModal() {
//   const modal = `
//     <div id="success-modal"
//       class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">

//       <div class="w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-xl dark:bg-slate-900">

//         <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
//           <i data-lucide="check" class="h-8 w-8 text-green-600"></i>
//         </div>

//         <h2 class="mb-2 text-xl font-bold text-gray-900 dark:text-white">
//           Product Added!
//         </h2>

//         <p class="mb-6 text-sm text-gray-500 dark:text-gray-400">
//           Your product has been saved successfully.
//         </p>

//         <button
//           id="success-modal-close"
//           class="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">
//           Done
//         </button>

//       </div>
//     </div>
//   `;

//   document.body.insertAdjacentHTML("beforeend", modal);

//   window.lucide?.createIcons();

//   const successModal = document.getElementById("success-modal");

//   // Close when clicking Done
//   document
//     .getElementById("success-modal-close")
//     .addEventListener("click", () => {
//       successModal.remove();
//     });

//   // Automatically close after 2 seconds
//   setTimeout(() => {
//     successModal.remove();
//   }, 2000);
// }

// // Open Modal
// export function openProductForm() {
//   // Prevent duplicate modal
//   if (document.getElementById("product-modal")) return;

//   // Insert modal into body
//   document.body.insertAdjacentHTML("beforeend", renderProductForm());

//   // Render icons
//   window.lucide?.createIcons();

//   // Close modal buttons
//   document
//     .getElementById("close-product-modal")
//     .addEventListener("click", closeProductForm);

//   document
//     .getElementById("cancel-product-modal")
//     .addEventListener("click", closeProductForm);

//   // Close when clicking outside the form
//   document
//     .getElementById("product-modal")
//     .addEventListener("click", (event) => {
//       if (event.target.id === "product-modal") {
//         closeProductForm();
//       }
//     });

//   // Handle form submission
//   document
//     .getElementById("product-form")
//     .addEventListener("submit", handleProductSubmit);
// }

// // Close Modal
// export function closeProductForm() {
//   document.getElementById("product-modal")?.remove();
// }

// // Save Product to LocalStorage
// function saveProduct(product) {
//   // Get existing products
//   const products = JSON.parse(localStorage.getItem("products")) || [];

//   // Add new product
//   products.push(product);

//   // Save updated products
//   localStorage.setItem("products", JSON.stringify(products));
// }

// function handleProductSubmit(event) {
//   event.preventDefault();

//   const formData = new FormData(event.target);

//   const product = {
//     name: formData.get("name").trim(),
//     sku: formData.get("sku").trim(),
//     category: formData.get("category"),
//     price: formData.get("price"),
//     stock: formData.get("stock"),
//     lowStockThreshold: formData.get("lowStockThreshold"),
//     description: formData.get("description").trim(),
//   };

//   const products = JSON.parse(localStorage.getItem("products") || "[]");

//   // Validate product
//   const validation = validateProduct(product, products);

//   // Display custom errors
//   const fields = [
//     "name",
//     "sku",
//     "category",
//     "price",
//     "stock",
//     "lowStockThreshold",
//   ];

//   fields.forEach((field) => {
//     document.getElementById(`${field}-error`).textContent =
//       validation.errors[field] || "";
//   });

//   // Stop if validation fails
//   if (!validation.isValid) {
//     return;
//   }

//   // Convert values
//   product.id = crypto.randomUUID();
//   product.price = Number(product.price);
//   product.stock = Number(product.stock);
//   product.lowStockThreshold = Number(product.lowStockThreshold);

//   // Save product
//   saveProduct(product);

//   showSuccessModal();
//   closeProductForm();
// }

import { validateProduct } from "../utils/product-validation.js";

// Render Product Form
function renderProductForm() {
  return `
    <div id="product-modal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div class="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

        <div class="mb-6 flex items-center justify-between">
          <div>
            <h2 class="text-xl font-bold text-slate-900 dark:text-white">
              Add New Product
            </h2>
            <p class="mt-1 text-sm text-slate-500">
              Enter your product information.
            </p>
          </div>

          <button type="button" id="close-product-modal"
            class="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
            <i data-lucide="x" class="h-5 w-5"></i>
          </button>
        </div>

        <form id="product-form" class="space-y-4" novalidate>

          <div>
            <label class="mb-2 block text-sm font-medium">Product Name</label>
            <input type="text" name="name" placeholder="Enter product name"
              class="form-input w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none dark:bg-slate-800" />
            <p id="name-error" class="mt-1 text-sm text-red-500"></p>
          </div>

          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

            <div>
              <label class="mb-2 block text-sm font-medium">SKU</label>
              <input type="text" name="sku" placeholder="SF-1001"
                class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
              <p id="sku-error" class="mt-1 text-sm text-red-500"></p>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">Category</label>
              <select name="category"
                class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800">
                <option value="">Select category</option>
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Bags">Bags</option>
              </select>
              <p id="category-error" class="mt-1 text-sm text-red-500"></p>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">Price</label>
              <input type="number" name="price" min="0" step="0.01"
                placeholder="Enter price"
                class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
              <p id="price-error" class="mt-1 text-sm text-red-500"></p>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">Stock Quantity</label>
              <input type="number" name="stock" min="0" step="1"
                placeholder="Enter quantity"
                class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
              <p id="stock-error" class="mt-1 text-sm text-red-500"></p>
            </div>

            <div>
              <label class="mb-2 block text-sm font-medium">Low Stock Threshold</label>
              <input type="number" name="lowStockThreshold"
                min="0" step="1" value="5"
                class="form-input w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800" />
              <p id="lowStockThreshold-error" class="mt-1 text-sm text-red-500"></p>
            </div>

          </div>

          <div>
            <label class="mb-2 block text-sm font-medium">Description</label>
            <textarea name="description" rows="3"
              placeholder="Enter product description"
              class="w-full rounded-lg border border-slate-200 px-4 py-2.5 dark:bg-slate-800"></textarea>
          </div>

          <div class="flex justify-end gap-3 border-t border-slate-200 pt-5">

            <button type="button" id="cancel-product-modal"
              class="rounded-lg cursor-pointer border px-4 py-2.5 text-sm font-semibold">
              Cancel
            </button>

            <button type="submit"
              class="rounded-lg cursor-pointer bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
              Save Product
            </button>

          </div>

        </form>
      </div>
    </div>
  `;
}

// Success Modal
function showSuccessModal() {
  const modal = `
    <div id="success-modal"
      class="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">

      <div class="w-full max-w-sm rounded-xl bg-white p-6 text-center shadow-xl dark:bg-slate-900">

        <div class="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <i data-lucide="check" class="h-8 w-8 text-green-600"></i>
        </div>

        <h2 class="mb-2 text-xl font-bold text-gray-900 dark:text-white">
          Product Added!
        </h2>

        <p class="mb-6 text-sm text-gray-500 dark:text-gray-400">
          Your product has been saved successfully.
        </p>

        <button
          id="success-modal-close"
          class="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white hover:bg-blue-700">
          Done
        </button>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modal);
  window.lucide?.createIcons();

  const successModal = document.getElementById("success-modal");

  document
    .getElementById("success-modal-close")
    .addEventListener("click", () => {
      successModal.remove();
    });

  setTimeout(() => {
    successModal.remove();
  }, 2000);
}

// Get Product Data
function getProductFormData(form) {
  const formData = new FormData(form);

  return {
    name: (formData.get("name") || "").trim(),
    sku: (formData.get("sku") || "").trim(),
    category: formData.get("category") || "",
    price: formData.get("price") || "",
    stock: formData.get("stock") || "",
    lowStockThreshold: formData.get("lowStockThreshold") || "",
    description: (formData.get("description") || "").trim(),
  };
}

// Display Validation Errors
function displayProductErrors(errors) {
  const fields = [
    "name",
    "sku",
    "category",
    "price",
    "stock",
    "lowStockThreshold",
  ];

  fields.forEach((field) => {
    const errorElement = document.getElementById(`${field}-error`);

    if (errorElement) {
      errorElement.textContent = errors[field] || "";
    }
  });
}

// Real-time Validation
function handleProductInput(event) {
  const form = event.currentTarget;
  const product = getProductFormData(form);

  const products = JSON.parse(localStorage.getItem("products") || "[]");

  const validation = validateProduct(product, products);

  const fields = [
    "name",
    "sku",
    "category",
    "price",
    "stock",
    "lowStockThreshold",
  ];

  fields.forEach((field) => {
    const errorElement = document.getElementById(`${field}-error`);

    if (!errorElement) return;

    if (field === event.target.name || errorElement.textContent) {
      errorElement.textContent = validation.errors[field] || "";
    }
  });
}

// Open Product Modal
export function openProductForm() {
  if (document.getElementById("product-modal")) return;

  document.body.insertAdjacentHTML("beforeend", renderProductForm());

  window.lucide?.createIcons();

  document
    .getElementById("close-product-modal")
    .addEventListener("click", closeProductForm);

  document
    .getElementById("cancel-product-modal")
    .addEventListener("click", closeProductForm);

  document
    .getElementById("product-modal")
    .addEventListener("click", (event) => {
      if (event.target.id === "product-modal") {
        closeProductForm();
      }
    });

  const productForm = document.getElementById("product-form");

  productForm.addEventListener("submit", handleProductSubmit);

  // Real-time validation listeners
  productForm.addEventListener("input", handleProductInput);
  productForm.addEventListener("change", handleProductInput);
}

// Close Product Modal
export function closeProductForm() {
  document.getElementById("product-modal")?.remove();
}

// Save Product to LocalStorage
function saveProduct(product) {
  const products = JSON.parse(localStorage.getItem("products") || "[]");

  products.push(product);

  localStorage.setItem("products", JSON.stringify(products));
}

// Handle Form Submission
function handleProductSubmit(event) {
  event.preventDefault();

  const product = getProductFormData(event.target);

  const products = JSON.parse(localStorage.getItem("products") || "[]");

  // Validate Product
  const validation = validateProduct(product, products);

  // Display Errors
  displayProductErrors(validation.errors);

  if (!validation.isValid) {
    return;
  }

  // Convert Values
  product.id = crypto.randomUUID();
  product.price = Number(product.price);
  product.stock = Number(product.stock);
  product.lowStockThreshold = Number(product.lowStockThreshold);

  // Save Product
  saveProduct(product);

  // Immediately update Products Page
  document.dispatchEvent(new Event("products-updated"));

  // Close Form and Show Success
  closeProductForm();
  showSuccessModal();
}
