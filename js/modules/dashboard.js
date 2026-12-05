// Read LocalStorage safely
function getStorageData(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Get data
function getProducts() {
  return getStorageData("products");
}

function getOrders() {
  return getStorageData("orders");
}

function getActivities() {
  return getStorageData("activities");
}

// Safely read different possible property names
function getValue(object, keys, fallback = "") {
  for (const key of keys) {
    if (object?.[key] !== undefined && object[key] !== null) {
      return object[key];
    }
  }

  return fallback;
}

// Escape HTML before displaying stored text
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };

    return entities[char];
  });
}

// Format currency
function formatCurrency(amount) {
  return `$ ${Number(amount || 0).toLocaleString("en-BD", {
    maximumFractionDigits: 2,
  })}`;
}

// Format date
function formatDate(dateValue) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleDateString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Format relative time
function formatRelativeTime(dateValue) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Unknown time";
  }

  const difference = Date.now() - date.getTime();
  const minutes = Math.floor(difference / 60000);

  if (minutes < 1 && minutes >= 0) return "Just now";
  if (minutes < 60 && minutes >= 0) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24 && hours >= 0) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);

  if (days < 30 && days >= 0) return `${days} days ago`;

  return formatDate(dateValue);
}

// Get product information
function getProductName(product) {
  return getValue(product, ["name", "productName", "title"], "Unnamed product");
}

function getProductStock(product) {
  return Math.max(
    0,
    Number(getValue(product, ["stock", "quantity", "currentStock"], 0)) || 0,
  );
}

function getProductThreshold(product) {
  return Math.max(
    0,
    Number(
      getValue(
        product,
        ["lowStockThreshold", "lowStockLimit", "threshold", "minimumStock"],
        10,
      ),
    ) || 0,
  );
}

// Get order information
function getOrderAmount(order) {
  return (
    Number(
      getValue(
        order,
        ["totalAmount", "total", "amount", "grandTotal", "price"],
        0,
      ),
    ) || 0
  );
}

function getOrderStatus(order) {
  return String(getValue(order, ["status", "orderStatus"], "Pending"));
}

function getOrderDate(order) {
  return getValue(
    order,
    ["createdAt", "date", "orderDate", "created_at"],
    null,
  );
}

function getOrderCustomer(order) {
  const customer = getValue(order, ["customerName", "customer", "name"], null);

  if (typeof customer === "object" && customer !== null) {
    return getValue(customer, ["name", "fullName"], "Unknown customer");
  }

  return customer || "Unknown customer";
}

function getOrderId(order) {
  return getValue(order, ["orderNumber", "orderId", "id"], "N/A");
}

// Get the products included in an order
function getOrderItems(order) {
  const items = getValue(order, ["items", "products", "orderItems"], []);

  return Array.isArray(items) ? items : [];
}

// Calculate how many units of each product were sold
function getProductSales(products, orders) {
  const sales = {};

  products.forEach((product) => {
    const id = String(product.id ?? product._id ?? "");
    const name = getProductName(product);

    sales[id || name] = 0;
  });

  orders.forEach((order) => {
    if (getOrderStatus(order).toLowerCase() === "cancelled") return;

    getOrderItems(order).forEach((item) => {
      const productId = String(
        getValue(item, ["productId", "product_id", "id"], ""),
      );

      const quantity =
        Number(getValue(item, ["quantity", "qty", "count"], 0)) || 0;

      const productName = getValue(item, ["productName", "name", "title"], "");

      const product = products.find((p) => {
        const id = String(p.id ?? p._id ?? "");

        return (
          (productId && id === productId) ||
          (!productId && getProductName(p) === productName)
        );
      });

      if (product) {
        const key = String(
          product.id ?? product._id ?? getProductName(product),
        );
        sales[key] = (sales[key] || 0) + quantity;
      }
    });
  });

  // Use saved sold quantity if available and no order-item sales were found
  products.forEach((product) => {
    const key = String(product.id ?? product._id ?? getProductName(product));

    if (sales[key] === 0) {
      sales[key] =
        Number(getValue(product, ["sold", "soldQuantity", "totalSold"], 0)) ||
        0;
    }
  });

  return sales;
}

// Main dashboard
export function renderDashboard() {
  const products = getProducts();
  const orders = getOrders();
  const activities = getActivities();

  // Calculate statistics
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + getProductStock(product),
    0,
  );

  const totalOrders = orders.length;

  const validOrders = orders.filter(
    (order) => getOrderStatus(order).toLowerCase() !== "cancelled",
  );

  const totalRevenue = validOrders.reduce(
    (total, order) => total + getOrderAmount(order),
    0,
  );

  const lowStockProducts = products.filter((product) => {
    const stock = getProductStock(product);

    return stock > 0 && stock <= getProductThreshold(product);
  });

  const outOfStockProducts = products.filter(
    (product) => getProductStock(product) === 0,
  );

  const stats = {
    totalProducts,
    totalStock,
    totalOrders,
    totalRevenue,
    lowStockItems: lowStockProducts.length,
    outOfStockItems: outOfStockProducts.length,
  };

  // Inventory distribution
  const inStockProducts =
    totalProducts - lowStockProducts.length - outOfStockProducts.length;

  // Recent orders
  const recentOrders = [...orders]
    .sort((a, b) => {
      return new Date(getOrderDate(b) || 0) - new Date(getOrderDate(a) || 0);
    })
    .slice(0, 5);

  // Top-selling products
  const sales = getProductSales(products, orders);

  const topProducts = products
    .map((product) => {
      const key = String(product.id ?? product._id ?? getProductName(product));

      return {
        name: getProductName(product),
        category: getValue(product, ["category", "categoryName"], "General"),
        sold: sales[key] || 0,
        stock: getProductStock(product),
      };
    })
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  const maxSold = Math.max(1, ...topProducts.map((product) => product.sold));

  // Recent activities
  const recentActivities = [...activities]
    .sort((a, b) => {
      return (
        new Date(b.timestamp || b.createdAt || 0) -
        new Date(a.timestamp || a.createdAt || 0)
      );
    })
    .slice(0, 5);

  // Activity styles
  function getActivityStyle(activity) {
    const type = String(activity.type || "").toLowerCase();
    const description = String(activity.description || "").toLowerCase();

    if (description.includes("cancel")) {
      return {
        icon: "x-circle",
        color: "red",
        title: "Order cancelled",
      };
    }

    if (type === "product" || description.includes("product")) {
      return {
        icon: "package-plus",
        color: "violet",
        title: "Product activity",
      };
    }

    if (type === "inventory" || description.includes("stock")) {
      return {
        icon: "package-check",
        color: "emerald",
        title: "Inventory updated",
      };
    }

    if (type === "order" || description.includes("order")) {
      return {
        icon: "shopping-cart",
        color: "blue",
        title: "Order activity",
      };
    }

    return {
      icon: "activity",
      color: "amber",
      title: "System activity",
    };
  }

  // Revenue chart: last 7 days
  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    return date;
  });

  const dailyRevenue = lastSevenDays.map((day) => {
    const nextDay = new Date(day);
    nextDay.setDate(nextDay.getDate() + 1);

    const revenue = validOrders
      .filter((order) => {
        const orderDate = new Date(getOrderDate(order));

        return (
          !Number.isNaN(orderDate.getTime()) &&
          orderDate >= day &&
          orderDate < nextDay
        );
      })
      .reduce((total, order) => total + getOrderAmount(order), 0);

    return {
      day,
      revenue,
    };
  });

  const maxRevenue = Math.max(1, ...dailyRevenue.map((item) => item.revenue));

  // Inventory percentage
  const inStockPercent = totalProducts
    ? (inStockProducts / totalProducts) * 100
    : 0;

  const lowStockPercent = totalProducts
    ? (lowStockProducts.length / totalProducts) * 100
    : 0;

  const outOfStockPercent = totalProducts
    ? (outOfStockProducts.length / totalProducts) * 100
    : 0;

  const formatNumber = (number) => Number(number || 0).toLocaleString("en-BD");

  const statusStyles = {
    processing: "bg-amber-50 text-amber-700 ring-amber-200",
    completed: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    pending: "bg-blue-50 text-blue-700 ring-blue-200",
    shipped: "bg-violet-50 text-violet-700 ring-violet-200",
    cancelled: "bg-red-50 text-red-700 ring-red-200",
    delivered: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  };

  const statCards = [
    {
      title: "Total Products",
      value: formatNumber(stats.totalProducts),
      description: "Products in catalog",
      icon: "package",
      color: "blue",
    },
    {
      title: "Total Orders",
      value: formatNumber(stats.totalOrders),
      description: "All recorded orders",
      icon: "shopping-cart",
      color: "emerald",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.totalRevenue),
      description: "Excluding cancelled orders",
      icon: "wallet",
      color: "amber",
    },
    {
      title: "Total Stock",
      value: formatNumber(stats.totalStock),
      description: "Available stock units",
      icon: "warehouse",
      color: "violet",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    violet:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
    emerald:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
    amber:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  };

  return `
    <div class="space-y-6">

      <!-- Header -->
      <div>
        <p class="text-sm font-medium text-blue-600 dark:text-blue-400">
          OVERVIEW
        </p>

        <h2 class="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Dashboard
        </h2>

        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Welcome to StockFlow Inventory Management System.
        </p>
      </div>

      <!-- Statistics -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        ${statCards
          .map(
            (card) => `
          <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

            <div class="flex items-center justify-between">
              <p class="text-sm font-medium text-slate-500 dark:text-slate-400">
                ${card.title}
              </p>

              <span class="flex h-10 w-10 items-center justify-center rounded-lg ${colorStyles[card.color]}">
                <i data-lucide="${card.icon}" class="h-5 w-5"></i>
              </span>
            </div>

            <h3 class="mt-4 break-words text-2xl font-bold text-slate-900 dark:text-white">
              ${card.value}
            </h3>

            <p class="mt-3 text-xs text-slate-400">
              ${card.description}
            </p>
          </div>
        `,
          )
          .join("")}

      </section>

      <!-- Stock Alerts -->
      <section class="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div class="flex items-center gap-4 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900/50 dark:bg-amber-950/20">
          <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
            <i data-lucide="alert-triangle" class="h-5 w-5"></i>
          </span>

          <div class="min-w-0 flex-1">
            <p class="text-sm font-semibold text-amber-800 dark:text-amber-300">
              Low Stock Alert
            </p>
            <p class="mt-1 text-xs text-amber-700 dark:text-amber-400">
              ${stats.lowStockItems} products are below or at their stock threshold.
            </p>
          </div>

          <strong class="text-xl text-amber-700 dark:text-amber-300">
            ${stats.lowStockItems}
          </strong>
        </div>

        <div class="flex items-center gap-4 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/20">
          <span class="flex h-11 w-11 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400">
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

          <strong class="text-xl text-red-700 dark:text-red-300">
            ${stats.outOfStockItems}
          </strong>
        </div>

      </section>

      <!-- Analytics -->
      <section class="grid grid-cols-1 gap-6 xl:grid-cols-3">

        <!-- Revenue Chart -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">

          <div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              Revenue Overview
            </h3>
            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Revenue from orders over the last 7 days
            </p>
          </div>

          <div class="mt-6">
            <h3 class="text-2xl font-bold text-slate-900 dark:text-white">
              ${formatCurrency(
                dailyRevenue.reduce((sum, item) => sum + item.revenue, 0),
              )}
            </h3>

            <p class="mt-1 text-xs text-slate-400">
              Last 7 days
            </p>
          </div>

          <div class="mt-8 flex h-52 items-end gap-2 border-b border-slate-100 pb-2 dark:border-slate-800 sm:gap-4">

            ${dailyRevenue
              .map((item) => {
                const height = item.revenue
                  ? Math.max(4, (item.revenue / maxRevenue) * 100)
                  : 0;

                return `
                <div class="group relative flex h-full flex-1 flex-col justify-end">

                  <div class="absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 text-xs text-white group-hover:block">
                    ${formatCurrency(item.revenue)}
                  </div>

                  <div
                    class="w-full rounded-t-md bg-blue-500 transition-all group-hover:bg-blue-600"
                    style="height: ${height}%"
                  ></div>

                  <span class="mt-2 text-center text-[9px] text-slate-400">
                    ${item.day.toLocaleDateString("en-BD", { weekday: "short" })}
                  </span>
                </div>
              `;
              })
              .join("")}

          </div>
        </div>

        <!-- Inventory Health -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          <h3 class="font-semibold text-slate-900 dark:text-white">
            Inventory Health
          </h3>

          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Current inventory distribution
          </p>

          <div
            class="relative mx-auto mt-7 flex h-40 w-40 items-center justify-center rounded-full"
            style="background: conic-gradient(
              #3b82f6 0% ${inStockPercent}%,
              #f59e0b ${inStockPercent}% ${inStockPercent + lowStockPercent}%,
              #ef4444 ${inStockPercent + lowStockPercent}% 100%
            )"
          >
            <div class="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
              <span class="text-2xl font-bold text-slate-900 dark:text-white">
                ${totalProducts}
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
              <strong class="text-slate-800 dark:text-white">
                ${inStockProducts} (${inStockPercent.toFixed(1)}%)
              </strong>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span class="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                Low Stock
              </span>
              <strong class="text-slate-800 dark:text-white">
                ${lowStockProducts.length} (${lowStockPercent.toFixed(1)}%)
              </strong>
            </div>

            <div class="flex items-center justify-between text-sm">
              <span class="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span class="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                Out of Stock
              </span>
              <strong class="text-slate-800 dark:text-white">
                ${outOfStockProducts.length} (${outOfStockPercent.toFixed(1)}%)
              </strong>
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

                ${
                  recentOrders.length
                    ? recentOrders
                        .map((order) => {
                          const status = getOrderStatus(order);
                          const statusClass =
                            statusStyles[status.toLowerCase()] ||
                            statusStyles.pending;

                          return `
                    <tr class="transition hover:bg-slate-50 dark:hover:bg-slate-800/50">

                      <td class="whitespace-nowrap px-5 py-4 font-semibold text-blue-600 dark:text-blue-400">
                        #${escapeHTML(getOrderId(order))}
                      </td>

                      <td class="whitespace-nowrap px-5 py-4 font-medium text-slate-700 dark:text-slate-200">
                        ${escapeHTML(getOrderCustomer(order))}
                      </td>

                      <td class="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        ${formatDate(getOrderDate(order))}
                      </td>

                      <td class="whitespace-nowrap px-5 py-4 font-semibold text-slate-800 dark:text-white">
                        ${formatCurrency(getOrderAmount(order))}
                      </td>

                      <td class="whitespace-nowrap px-5 py-4">
                        <span class="rounded-full px-2.5 py-1 text-[10px] font-semibold ring-1 ${statusClass}">
                          ${escapeHTML(status)}
                        </span>
                      </td>

                    </tr>
                  `;
                        })
                        .join("")
                    : `
                  <tr>
                    <td colspan="5" class="px-5 py-10 text-center text-sm text-slate-400">
                      No orders available yet.
                    </td>
                  </tr>
                `
                }

              </tbody>
            </table>
          </div>
        </div>

        <!-- Top Selling Products -->
        <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

          <h3 class="font-semibold text-slate-900 dark:text-white">
            Top Selling Products
          </h3>

          <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Best performing products
          </p>

          <div class="mt-5 space-y-5">

            ${
              topProducts.length
                ? topProducts
                    .map(
                      (product) => `
              <div>
                <div class="flex items-center justify-between gap-3">

                  <div class="min-w-0">
                    <p class="truncate text-sm font-medium text-slate-800 dark:text-slate-200">
                      ${escapeHTML(product.name)}
                    </p>

                    <p class="mt-1 text-xs text-slate-400">
                      ${escapeHTML(product.category)}
                    </p>
                  </div>

                  <div class="shrink-0 text-right">
                    <p class="text-sm font-bold text-slate-800 dark:text-white">
                      ${formatNumber(product.sold)}
                    </p>
                    <p class="text-[10px] text-slate-400">Sold</p>
                  </div>

                </div>

                <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    class="h-full rounded-full bg-blue-500"
                    style="width: ${(product.sold / maxSold) * 100}%"
                  ></div>
                </div>

                <p class="mt-1 text-right text-[10px] ${product.stock === 0 ? "text-red-500" : "text-slate-400"}">
                  ${product.stock === 0 ? "Out of stock" : `${formatNumber(product.stock)} units available`}
                </p>
              </div>
            `,
                    )
                    .join("")
                : `
              <p class="py-8 text-center text-sm text-slate-400">
                No products available yet.
              </p>
            `
            }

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

          ${
            recentActivities.length
              ? recentActivities
                  .map((activity) => {
                    const style = getActivityStyle(activity);
                    const timestamp = activity.timestamp || activity.createdAt;

                    return `
              <div class="flex items-start gap-4">

                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-${style.color}-50 text-${style.color}-600 dark:bg-${style.color}-500/10 dark:text-${style.color}-400">
                  <i data-lucide="${style.icon}" class="h-4 w-4"></i>
                </span>

                <div class="min-w-0 flex-1">
                  <p class="text-sm font-semibold text-slate-800 dark:text-white">
                    ${escapeHTML(style.title)}
                  </p>

                  <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    ${escapeHTML(activity.description || "Activity recorded")}
                  </p>

                  <p class="mt-2 text-[10px] text-slate-400">
                    ${escapeHTML(formatRelativeTime(timestamp))}
                  </p>
                </div>

              </div>
            `;
                  })
                  .join("")
              : `
            <p class="py-8 text-center text-sm text-slate-400">
              No activities recorded yet. Activities will appear here when you perform actions.
            </p>
          `
          }

        </div>
      </section>

    </div>
  `;
}
