export function renderDashboard() {
  // Hardcoded demo data — replace with LocalStorage data later.
  const stats = {
    totalProducts: 1284,
    totalStock: 8540,
    totalOrders: 356,
    totalRevenue: 845280,
    lowStockItems: 18,
    outOfStockItems: 5,
  };

  const recentOrders = [
    {
      id: "#SF-2048",
      customer: "Arif Rahman",
      date: "Dec 04, 2026",
      amount: 12450,
      status: "Processing",
    },
    {
      id: "#SF-2047",
      customer: "Sarah Noor",
      date: "Dec 04, 2026",
      amount: 8200,
      status: "Completed",
    },
    {
      id: "#SF-2046",
      customer: "Tanvir Mahmud",
      date: "Dec 03, 2026",
      amount: 4750,
      status: "Pending",
    },
    {
      id: "#SF-2045",
      customer: "Farhana Khan",
      date: "Dec 03, 2026",
      amount: 16900,
      status: "Shipped",
    },
  ];

  const topProducts = [
    {
      name: "Wireless Headphones",
      category: "Electronics",
      sold: 248,
      stock: 45,
    },
    {
      name: "Smart Watch Pro",
      category: "Accessories",
      sold: 196,
      stock: 32,
    },
    {
      name: "Travel Backpack",
      category: "Bags",
      sold: 154,
      stock: 12,
    },
    {
      name: "Bluetooth Speaker",
      category: "Electronics",
      sold: 112,
      stock: 0,
    },
  ];

  const activities = [
    {
      title: "New order received",
      description: "Order #SF-2048 placed by Arif Rahman.",
      time: "10 minutes ago",
      icon: "shopping-cart",
      color: "blue",
    },
    {
      title: "Inventory updated",
      description: "25 units added to Wireless Headphones.",
      time: "42 minutes ago",
      icon: "package-check",
      color: "emerald",
    },
    {
      title: "New product added",
      description: "Smart Watch Pro added to product catalog.",
      time: "2 hours ago",
      icon: "package-plus",
      color: "violet",
    },
  ];

  const formatCurrency = (amount) => `৳ ${amount.toLocaleString("en-BD")}`;

  const statusStyles = {
    Processing: "bg-amber-50 text-amber-700 ring-amber-200",
    Completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    Pending: "bg-blue-50 text-blue-700 ring-blue-200",
    Shipped: "bg-violet-50 text-violet-700 ring-violet-200",
    Cancelled: "bg-red-50 text-red-700 ring-red-200",
  };

  const maxSold = Math.max(...topProducts.map((product) => product.sold));

  const statCards = [
    {
      title: "Total Products",
      value: stats.totalProducts.toLocaleString(),
      change: "+8.2%",
      description: "Compared to last month",
      icon: "package",
      color: "blue",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toLocaleString(),
      change: "+12.5%",
      description: "Compared to last month",
      icon: "shopping-cart",
      color: "emerald",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      change: "+14.8%",
      description: "Compared to last month",
      icon: "wallet",
      color: "amber",
    },
    {
      title: "Total Stock",
      value: stats.totalStock.toLocaleString(),
      change: "+5.4%",
      description: "Available stock units",
      icon: "warehouse",
      color: "violet",
    },
  ];

  const colorStyles = {
    blue: {
      icon: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    violet: {
      icon: "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    },
    emerald: {
      icon: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    },
    amber: {
      icon: "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
    },
  };

  return `
    <div class="space-y-6">
      <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p class="text-sm font-medium text-blue-600 dark:text-blue-400">
            OVERVIEW
          </p>

          <h2 class="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Dashboard
          </h2>

          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Welcome to StockFlow Inventory Management System.
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <button
            id="export-dashboard"
            class="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <i data-lucide="download" class="h-4 w-4"></i>
            Export Report
          </button>

          <button
            id="dashboard-add-product"
            class="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <i data-lucide="plus" class="h-4 w-4"></i>
            Add Product
          </button>
        </div>
      </div>

      <!-- Statistics Cards -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        ${statCards
          .map(
            (card) => `
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">

            <div class="flex items-center justify-between">
              <p class="text-sm font-medium text-slate-500 dark:text-slate-400">
                ${card.title}
              </p>

              <span class="flex h-10 w-10 items-center justify-center rounded-lg ${colorStyles[card.color].icon}">
                <i data-lucide="${card.icon}" class="h-5 w-5"></i>
              </span>
            </div>

            <h3 class="mt-4 break-words text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              ${card.value}
            </h3>

            <div class="mt-3 flex flex-wrap items-center gap-2">
              <span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <i data-lucide="trending-up" class="h-3.5 w-3.5"></i>
                ${card.change}
              </span>

              <span class="text-xs text-slate-400">
                ${card.description}
              </span>
            </div>

          </div>
        `,
          )
          .join("")}

      </section>

      <!-- Alerts -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div class="flex items-center gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
            <i data-lucide="alert-triangle" class="h-5 w-5"></i>
          </span>

          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-amber-800 dark:text-amber-300">
              Low Stock Alert
            </p>
            <p class="mt-1 text-xs text-amber-700 dark:text-amber-400">
              ${stats.lowStockItems} products are below their stock threshold.
            </p>
          </div>

          <span class="text-xl font-bold text-amber-700 dark:text-amber-300">
            ${stats.lowStockItems}
          </span>
        </div>

        <div class="flex items-center gap-4 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400">
            <i data-lucide="package-x" class="h-5 w-5"></i>
          </span>

          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-red-800 dark:text-red-300">
              Out of Stock
            </p>
            <p class="mt-1 text-xs text-red-700 dark:text-red-400">
              ${stats.outOfStockItems} products are currently unavailable.
            </p>
          </div>

          <span class="text-xl font-bold text-red-700 dark:text-red-300">
            ${stats.outOfStockItems}
          </span>
        </div>

      </section>

      <!-- Analytics -->
      <section class="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <!-- Revenue Chart -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">

          <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 class="font-semibold text-slate-900 dark:text-white">
                Revenue Overview
              </h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Monthly sales performance
              </p>
            </div>

            <select
              id="revenue-period"
              class="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <option value="weekly">Last 7 Days</option>
              <option value="monthly" selected>Last 30 Days</option>
              <option value="yearly">Last 12 Months</option>
            </select>
          </div>

          <div class="mt-6">
            <div class="flex flex-wrap items-center gap-3">
              <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
                ৳ 2,48,650
              </h3>
              <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                +14.8%
              </span>
            </div>
            <p class="mt-1 text-xs text-slate-400">
              Revenue compared to previous period
            </p>
          </div>

          <div class="mt-8 flex h-52 items-end gap-2 border-b border-slate-100 pb-2 dark:border-slate-800 sm:gap-4">

            ${[38, 52, 43, 68, 55, 78, 62, 88, 70, 95, 76, 100]
              .map(
                (height, index) => `
              <div class="group relative flex h-full flex-1 flex-col justify-end">
                <div class="absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 rounded-md bg-slate-900 px-2 py-1 text-xs text-white group-hover:block">
                  ${height * 2500}
                </div>

                <div
                  class="w-full rounded-t-md bg-blue-500/80 transition-all duration-300 group-hover:bg-blue-600 dark:bg-blue-500/70"
                  style="height: ${height}%"
                ></div>

                <span class="mt-2 text-center text-[9px] text-slate-400">
                  ${["1", "3", "5", "7", "9", "11", "13", "15", "17", "19", "21", "23"][index]}
                </span>
              </div>
            `,
              )
              .join("")}

          </div>

          <div class="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>Dec 01</span>
            <span>December 2026</span>
            <span>Dec 30</span>
          </div>
        </div>

        <!-- Inventory Health -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          <div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              Inventory Health
            </h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Current inventory distribution
            </p>
          </div>

          <div class="relative mx-auto mt-7 flex h-40 w-40 items-center justify-center rounded-full"
            style="background: conic-gradient(#3b82f6 0% 89%, #f59e0b 89% 98%, #ef4444 98% 100%)">

            <div class="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
              <span class="text-2xl font-bold text-slate-900 dark:text-white">
                ${stats.totalProducts}
              </span>
              <span class="text-xs text-slate-400">
                Products
              </span>
            </div>
          </div>

          <div class="mt-7 space-y-4">

            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span class="h-2.5 w-2.5 rounded-full bg-blue-500"></span>
                In Stock
              </span>
              <strong class="text-slate-800 dark:text-white">1,142 (89%)</strong>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span class="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                Low Stock
              </span>
              <strong class="text-slate-800 dark:text-white">118 (9%)</strong>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span class="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                Out of Stock
              </span>
              <strong class="text-slate-800 dark:text-white">24 (2%)</strong>
            </div>

          </div>
        </div>

      </section>

      <!-- Recent Orders and Top Products -->
      <section class="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <!-- Recent Orders -->
        <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">

          <div class="flex items-center justify-between gap-3 p-5">
            <div>
              <h3 class="font-semibold text-slate-900 dark:text-white">
                Recent Orders
              </h3>
              <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Latest customer transactions
              </p>
            </div>

            <button
              class="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              data-dashboard-action="orders"
            >
              View All →
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500 dark:bg-slate-800/70 dark:text-slate-400">
                <tr>
                  <th class="whitespace-nowrap px-5 py-3">Order ID</th>
                  <th class="whitespace-nowrap px-5 py-3">Customer</th>
                  <th class="whitespace-nowrap px-5 py-3">Date</th>
                  <th class="whitespace-nowrap px-5 py-3">Amount</th>
                  <th class="whitespace-nowrap px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody class="divide-y divide-slate-100 dark:divide-slate-800">

                ${recentOrders
                  .map(
                    (order) => `
                  <tr class="transition hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td class="whitespace-nowrap px-5 py-4 font-semibold text-blue-600 dark:text-blue-400">
                      ${order.id}
                    </td>

                    <td class="whitespace-nowrap px-5 py-4 font-medium text-slate-700 dark:text-slate-200">
                      ${order.customer}
                    </td>

                    <td class="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                      ${order.date}
                    </td>

                    <td class="whitespace-nowrap px-5 py-4 font-semibold text-slate-800 dark:text-white">
                      ${formatCurrency(order.amount)}
                    </td>

                    <td class="whitespace-nowrap px-5 py-4">
                      <span class="rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${statusStyles[order.status] || statusStyles.Pending}">
                        ${order.status}
                      </span>
                    </td>
                  </tr>
                `,
                  )
                  .join("")}

              </tbody>
            </table>
          </div>
        </div>

        <!-- Top Selling Products -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          <div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              Top Selling Products
            </h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Best performing products
            </p>
          </div>

          <div class="mt-5 space-y-5">

            ${topProducts
              .map(
                (product) => `
              <div>
                <div class="flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      ${product.name}
                    </p>
                    <p class="mt-1 text-xs text-slate-400">
                      ${product.category}
                    </p>
                  </div>

                  <div class="shrink-0 text-right">
                    <p class="text-sm font-bold text-slate-800 dark:text-white">
                      ${product.sold}
                    </p>
                    <p class="text-[10px] text-slate-400">
                      Sold
                    </p>
                  </div>
                </div>

                <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    class="h-full rounded-full bg-blue-500"
                    style="width: ${(product.sold / maxSold) * 100}%"
                  ></div>
                </div>

                <p class="mt-1 text-right text-[10px] ${product.stock === 0 ? "text-red-500" : "text-slate-400"}">
                  ${product.stock === 0 ? "Out of stock" : `${product.stock} units available`}
                </p>
              </div>
            `,
              )
              .join("")}

          </div>
        </div>

      </section>

      <!-- Recent Activity -->
      <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              Recent Activity
            </h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Latest actions in your inventory system
            </p>
          </div>

          <button
            class="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            data-dashboard-action="activity"
          >
            View All →
          </button>
        </div>

        <div class="mt-6 space-y-5">

          ${activities
            .map(
              (activity) => `
            <div class="flex items-start gap-4">

              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-${activity.color}-50 text-${activity.color}-600 dark:bg-${activity.color}-500/10 dark:text-${activity.color}-400">
                <i data-lucide="${activity.icon}" class="h-4 w-4"></i>
              </span>

              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold text-slate-800 dark:text-white">
                  ${activity.title}
                </p>
                <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  ${activity.description}
                </p>
                <p class="mt-2 text-[10px] text-slate-400">
                  ${activity.time}
                </p>
              </div>

            </div>
          `,
            )
            .join("")}

        </div>
      </section>

    </div>
  `;
}
