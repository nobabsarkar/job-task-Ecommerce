export function renderProducts() {
  return `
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
  `;
}
