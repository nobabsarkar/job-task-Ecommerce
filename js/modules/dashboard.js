export function renderDashboard() {
  return `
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
  `;
}
