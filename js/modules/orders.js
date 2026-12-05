import { getProducts } from "./products.js";
import { showToast } from "../components/toast.js";
import { showCancelConfirmModal } from "../components/cancel-confirm-modal.js";

// ============================================
// ORDER STORAGE
// ============================================

const ORDER_STORAGE_KEY = "orders";

function getOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDER_STORAGE_KEY)) || [];
  } catch (error) {
    console.error("Failed to load orders:", error);
    return [];
  }
}

function saveOrders(orders) {
  localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders));
}

function saveProducts(products) {
  localStorage.setItem("products", JSON.stringify(products));

  // Notify other pages that product stock changed.
  window.dispatchEvent(new CustomEvent("products-updated"));
}

function generateId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : `order-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// ============================================
// HELPERS
// ============================================

function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[char],
  );
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function getStatusClass(status) {
  const classes = {
    Pending:
      "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
    Processing:
      "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    Completed:
      "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
    Cancelled: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  };

  return classes[status] || "bg-slate-100 text-slate-600";
}

// ============================================
// ORDER STATISTICS
// ============================================

function renderOrderStats() {
  const orders = getOrders();

  const stats = [
    {
      label: "Total Orders",
      value: orders.length,
      icon: "shopping-cart",
      color: "blue",
    },
    {
      label: "Pending",
      value: orders.filter((o) => o.status === "Pending").length,
      icon: "clock",
      color: "amber",
    },
    {
      label: "Processing",
      value: orders.filter((o) => o.status === "Processing").length,
      icon: "package",
      color: "indigo",
    },
    {
      label: "Completed",
      value: orders.filter((o) => o.status === "Completed").length,
      icon: "check-circle",
      color: "emerald",
    },
  ];

  return stats
    .map(
      (stat) => `
    <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div class="flex items-center justify-between">
        <p class="text-sm font-medium text-slate-500 dark:text-slate-400">
          ${stat.label}
        </p>

        <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-${stat.color}-100 text-${stat.color}-600 dark:bg-${stat.color}-500/10 dark:text-${stat.color}-400">
          <i data-lucide="${stat.icon}" class="h-5 w-5"></i>
        </span>
      </div>

      <h3 class="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        ${stat.value}
      </h3>
    </div>
  `,
    )
    .join("");
}

// ============================================
// ORDER TABLE
// ============================================

function renderOrderTable() {
  const orders = getOrders();

  const search =
    document.getElementById("order-search")?.value.toLowerCase().trim() || "";

  const filter = document.getElementById("order-status-filter")?.value || "all";

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(search) ||
      order.customerName.toLowerCase().includes(search) ||
      order.phone.toLowerCase().includes(search);

    const matchesStatus = filter === "all" || order.status === filter;

    return matchesSearch && matchesStatus;
  });

  if (!filteredOrders.length) {
    return `
      <div class="px-6 py-16 text-center">
        <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
          <i data-lucide="shopping-bag" class="h-7 w-7"></i>
        </div>

        <h3 class="mt-4 font-semibold text-slate-900 dark:text-white">
          No orders found
        </h3>

        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Create an order or try a different search.
        </p>
      </div>
    `;
  }

  return `
    <div class="overflow-x-auto">
      <table class="w-full min-w-[850px] text-left">
        <thead class="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
          <tr>
            <th class="px-6 py-4 font-semibold">Order ID</th>
            <th class="px-6 py-4 font-semibold">Customer</th>
            <th class="px-6 py-4 font-semibold">Date</th>
            <th class="px-6 py-4 font-semibold">Items</th>
            <th class="px-6 py-4 font-semibold">Total</th>
            <th class="px-6 py-4 font-semibold">Status</th>
            <th class="px-6 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
          ${filteredOrders
            .map(
              (order) => `
            <tr class="transition hover:bg-slate-50 dark:hover:bg-slate-800/40">

              <td class="px-6 py-4">
                <span class="font-semibold text-blue-600 dark:text-blue-400">
                  ${escapeHTML(order.orderNumber)}
                </span>
              </td>

              <td class="px-6 py-4">
                <p class="font-medium text-slate-800 dark:text-white">
                  ${escapeHTML(order.customerName)}
                </p>
                <p class="mt-1 text-xs text-slate-500">
                  ${escapeHTML(order.phone)}
                </p>
              </td>

              <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                ${formatDate(order.createdAt)}
              </td>

              <td class="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">
                ${order.items.reduce((sum, item) => sum + item.quantity, 0)} items
              </td>

              <td class="px-6 py-4 font-semibold text-slate-800 dark:text-white">
                ${formatCurrency(order.total)}
              </td>

              <td class="px-6 py-4">
                <span class="inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(order.status)}">
                  ${escapeHTML(order.status)}
                </span>
              </td>

              <td class="px-6 py-4">
                <div class="flex items-center justify-end gap-2">

                  <button
                    data-order-action="view"
                    data-order-id="${escapeHTML(order.id)}"
                    class="rounded-lg cursor-pointer border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-600 dark:border-slate-700 dark:hover:bg-slate-800"
                    title="View details"
                  >
                    <i data-lucide="eye" class="h-4 w-4"></i>
                  </button>

                  ${
                    order.status !== "Cancelled"
                      ? `
                    <button
                      data-order-action="cancel"
                      data-order-id="${escapeHTML(order.id)}"
                      class="rounded-lg cursor-pointer border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:hover:bg-red-500/10"
                      title="Cancel order"
                    >
                      <i data-lucide="x-circle" class="h-4 w-4"></i>
                    </button>
                  `
                      : ""
                  }

                </div>
              </td>
            </tr>
          `,
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

// ============================================
// CREATE ORDER PRODUCT ROW
// ============================================

function renderOrderItemRow() {
  const products = getProducts();

  const options = products
    .map(
      (product) => `
    <option value="${escapeHTML(product.id)}">
      ${escapeHTML(product.name)} (${escapeHTML(product.sku || "No SKU")})
      - Stock: ${Number(product.stock) || 0}
      - ${formatCurrency(product.price)}
    </option>
  `,
    )
    .join("");

  return `
    <div class="order-item-row grid grid-cols-1 gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700 sm:grid-cols-[1fr_110px_40px]">

      <select
        name="productId"
        required
        class="min-w-0 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      >
        <option value="">Select product</option>
        ${options}
      </select>

      <input
        name="quantity"
        type="number"
        min="1"
        value="1"
        required
        placeholder="Quantity"
        class="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      >

      <button
        type="button"
        data-order-action="remove-item"
        class="flex cursor-pointer h-10 w-10 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
        title="Remove item"
      >
        <i data-lucide="trash-2" class="h-4 w-4"></i>
      </button>
    </div>
  `;
}

// ============================================
// CREATE ORDER
// ============================================

function createOrder(form) {
  const customerName = form.customerName.value.trim();
  const phone = form.phone.value.trim();

  if (!customerName || !phone) {
    alert("Please enter customer information.");
    return;
  }

  const rows = [...form.querySelectorAll(".order-item-row")];

  if (!rows.length) {
    alert("Please add at least one product.");
    return;
  }

  const products = getProducts();
  const orderItems = [];
  const requestedQuantities = new Map();

  for (const row of rows) {
    const productId = row.querySelector('[name="productId"]').value;
    const quantity = Number(row.querySelector('[name="quantity"]').value);

    const product = products.find((p) => p.id === productId);

    if (!product || !Number.isInteger(quantity) || quantity <= 0) {
      alert("Please select valid products and quantities.");
      return;
    }

    requestedQuantities.set(
      productId,
      (requestedQuantities.get(productId) || 0) + quantity,
    );

    orderItems.push({
      productId: product.id,
      productName: product.name,
      sku: product.sku || "",
      quantity,
      unitPrice: Number(product.price) || 0,
      subtotal: (Number(product.price) || 0) * quantity,
    });
  }

  // Check stock before changing anything.
  // for (const [productId, quantity] of requestedQuantities) {
  //   const product = products.find((p) => p.id === productId);

  //   if (Number(product.stock) < quantity) {
  //     alert(
  //       `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${quantity}`,
  //     );
  //     return;
  //   }
  // }

  for (const [productId, quantity] of requestedQuantities) {
    const product = products.find((p) => p.id === productId);

    if (Number(product.stock) < quantity) {
      const errorElement = document.getElementById("order-error");

      errorElement.textContent = `Insufficient stock for ${product.name}. Available: ${product.stock}, Requested: ${quantity}`;

      errorElement.classList.remove("hidden");

      return;
    }
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");

    const styles = {
      success: "bg-emerald-600",
      error: "bg-red-600",
      warning: "bg-amber-500",
    };

    const icons = {
      success: "check-circle",
      error: "alert-circle",
      warning: "alert-triangle",
    };

    toast.className = `
    fixed right-5 top-5 z-[9999]
    flex items-center gap-3
    rounded-lg ${styles[type] || styles.success}
    px-5 py-4 text-sm font-medium text-white
    shadow-xl
    animate-[fadeIn_0.3s_ease-out]
  `;

    toast.innerHTML = `
    <i data-lucide="${icons[type] || icons.success}" class="h-5 w-5"></i>
    <span>${escapeHTML(message)}</span>
  `;

    document.body.appendChild(toast);

    if (window.lucide) {
      window.lucide.createIcons();
    }

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // Reduce stock after all validations pass.
  for (const [productId, quantity] of requestedQuantities) {
    const product = products.find((p) => p.id === productId);
    product.stock = Number(product.stock) - quantity;
  }

  const total = orderItems.reduce((sum, item) => sum + item.subtotal, 0);

  const orders = getOrders();

  const order = {
    id: generateId(),
    orderNumber: `ORD-${Date.now().toString().slice(-8)}`,
    customerName,
    phone,
    items: orderItems,
    total,
    status: "Pending",
    createdAt: new Date().toISOString(),
  };

  // Save stock and order.
  saveProducts(products);
  orders.unshift(order);
  saveOrders(orders);

  document.getElementById("create-order-modal").classList.add("hidden");
  form.reset();

  refreshOrdersView();

  // alert("Order created successfully!");
  showToast("Order created successfully!", "success");
}

// ============================================
// VIEW ORDER DETAILS
// ============================================

function showOrderDetails(orderId) {
  const order = getOrders().find((o) => o.id === orderId);

  if (!order) return;

  const modal = document.getElementById("order-details-modal");
  const content = document.getElementById("order-details-content");

  content.innerHTML = `
    <div class="space-y-6">

      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="text-sm text-slate-500">Order ID</p>
          <h3 class="mt-1 text-xl font-bold text-blue-600">
            ${escapeHTML(order.orderNumber)}
          </h3>
        </div>

        <span class="rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(order.status)}">
          ${escapeHTML(order.status)}
        </span>
      </div>

      <div class="grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60 sm:grid-cols-2">
        <div>
          <p class="text-xs text-slate-500">Customer Name</p>
          <p class="mt-1 font-semibold text-slate-800 dark:text-white">
            ${escapeHTML(order.customerName)}
          </p>
        </div>

        <div>
          <p class="text-xs text-slate-500">Phone Number</p>
          <p class="mt-1 font-semibold text-slate-800 dark:text-white">
            ${escapeHTML(order.phone)}
          </p>
        </div>

        <div>
          <p class="text-xs text-slate-500">Order Date</p>
          <p class="mt-1 font-semibold text-slate-800 dark:text-white">
            ${formatDate(order.createdAt)}
          </p>
        </div>

        <div>
          <p class="text-xs text-slate-500">Total Items</p>
          <p class="mt-1 font-semibold text-slate-800 dark:text-white">
            ${order.items.reduce((sum, item) => sum + item.quantity, 0)}
          </p>
        </div>
      </div>

      <div>
        <h4 class="mb-3 font-semibold text-slate-900 dark:text-white">
          Ordered Products
        </h4>

        <div class="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
          <table class="w-full min-w-[400px] text-sm">
            <thead class="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th class="p-3 text-left">Product</th>
                <th class="p-3 text-center">Qty</th>
                <th class="p-3 text-right">Price</th>
                <th class="p-3 text-right">Subtotal</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
              ${order.items
                .map(
                  (item) => `
                <tr>
                  <td class="p-3 font-medium text-slate-800 dark:text-white">
                    ${escapeHTML(item.productName)}
                  </td>
                  <td class="p-3 text-center">${item.quantity}</td>
                  <td class="p-3 text-right">${formatCurrency(item.unitPrice)}</td>
                  <td class="p-3 text-right font-semibold">${formatCurrency(item.subtotal)}</td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="flex justify-between border-t border-slate-200 pt-4 dark:border-slate-700">
        <span class="font-semibold text-slate-600 dark:text-slate-300">
          Grand Total
        </span>
        <span class="text-xl font-bold text-blue-600">
          ${formatCurrency(order.total)}
        </span>
      </div>

      ${
        order.status !== "Cancelled"
          ? `
        <div>
          <label class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Update Order Status
          </label>

          <select
            data-order-status="${escapeHTML(order.id)}"
            data-previous-status="${escapeHTML(order.status)}"
            class="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="Pending" ${order.status === "Pending" ? "selected" : ""} ${order.status === "Completed" ? "disabled" : ""}>
              Pending
            </option>
            <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>
              Processing
            </option>
            <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>
              Completed
            </option>
          </select>
        </div>
      `
          : ""
      }
    </div>
  `;

  modal.classList.remove("hidden");
}

// ============================================
// UPDATE ORDER STATUS
// ============================================

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find((o) => o.id === orderId);

  if (!order) return false;

  if (order.status === "Cancelled") {
    alert("Cancelled orders cannot be updated.");
    return false;
  }

  if (order.status === "Completed" && newStatus === "Pending") {
    alert("A completed order cannot be moved back to Pending.");
    return false;
  }

  const validStatuses = ["Pending", "Processing", "Completed"];

  if (!validStatuses.includes(newStatus)) {
    return false;
  }

  order.status = newStatus;

  saveOrders(orders);
  refreshOrdersView();

  return true;
}

// CANCEL ORDER & RESTORE STOCK

// function cancelOrder(orderId) {
//   const orders = getOrders();
//   const order = orders.find((o) => o.id === orderId);

//   if (!order || order.status === "Cancelled") {
//     showToast("This order has already been cancelled.", "warning");
//     return;
//   }

//   // Show custom confirmation modal
//   showCancelConfirmModal(order.orderNumber, () => {
//     const products = getProducts();

//     // Restore stock
//     for (const item of order.items) {
//       const product = products.find((p) => p.id === item.productId);

//       if (product) {
//         product.stock = Number(product.stock) + Number(item.quantity);
//       }
//     }

//     order.status = "Cancelled";
//     order.cancelledAt = new Date().toISOString();

//     saveProducts(products);
//     saveOrders(orders);

//     addActivity(`Cancelled order: ${order.orderNumber}`, "order");

//     document.getElementById("order-details-modal")?.classList.add("hidden");

//     refreshOrdersView();

//     showToast(
//       "Order cancelled and product stock restored successfully!",
//       "success",
//     );
//   });
// }

function cancelOrder(orderId) {
  // Check the latest order data
  const orders = getOrders();
  const order = orders.find((o) => o.id === orderId);

  if (!order || order.status === "Cancelled") {
    showToast("This order has already been cancelled.", "warning");
    return;
  }

  showCancelConfirmModal(order.orderNumber, () => {
    // Get fresh data when Confirm Cancellation is clicked
    const latestOrders = getOrders();
    const latestOrder = latestOrders.find((o) => o.id === orderId);

    if (!latestOrder || latestOrder.status === "Cancelled") {
      showToast("This order has already been cancelled.", "warning");
      return;
    }

    const products = getProducts();

    // Restore product stock
    for (const item of latestOrder.items) {
      const product = products.find((p) => p.id === item.productId);

      if (product) {
        product.stock = Number(product.stock) + Number(item.quantity);
      }
    }

    latestOrder.status = "Cancelled";
    latestOrder.cancelledAt = new Date().toISOString();

    // Save changes immediately
    saveProducts(products);
    saveOrders(latestOrders);

    addActivity(`Cancelled order: ${latestOrder.orderNumber}`, "order");

    document.getElementById("order-details-modal")?.classList.add("hidden");

    // Update the orders page
    refreshOrdersView();

    showToast(
      "Order cancelled and product stock restored successfully!",
      "success",
    );
  });
}

// ============================================
// REFRESH PAGE DATA
// ============================================

function refreshOrdersView() {
  const stats = document.getElementById("order-stats");
  const table = document.getElementById("order-table-container");

  if (stats) stats.innerHTML = renderOrderStats();
  if (table) table.innerHTML = renderOrderTable();

  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

let orderEventsBound = false;

function bindOrderEvents() {
  if (orderEventsBound) return;

  orderEventsBound = true;

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-order-action]");

    if (!button) return;

    const action = button.dataset.orderAction;
    const orderId = button.dataset.orderId;

    if (action === "open-create") {
      document.getElementById("create-order-modal").classList.remove("hidden");
    }

    if (action === "close-create") {
      document.getElementById("create-order-modal").classList.add("hidden");
    }

    if (action === "close-details") {
      document.getElementById("order-details-modal").classList.add("hidden");
    }

    if (action === "add-item") {
      document
        .getElementById("order-item-rows")
        .insertAdjacentHTML("beforeend", renderOrderItemRow());

      if (window.lucide) window.lucide.createIcons();
    }

    if (action === "remove-item") {
      const rows = document.querySelectorAll(".order-item-row");

      if (rows.length <= 1) {
        alert("An order must have at least one product.");
        return;
      }

      button.closest(".order-item-row").remove();
    }

    if (action === "view") {
      showOrderDetails(orderId);
    }

    if (action === "cancel") {
      cancelOrder(orderId);
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target.id === "order-form") {
      event.preventDefault();
      createOrder(event.target);
    }
  });

  document.addEventListener("input", (event) => {
    if (event.target.id === "order-search") {
      const table = document.getElementById("order-table-container");
      if (table) {
        table.innerHTML = renderOrderTable();
        if (window.lucide) window.lucide.createIcons();
      }
    }
  });

  document.addEventListener("change", (event) => {
    if (event.target.id === "order-status-filter") {
      const table = document.getElementById("order-table-container");
      if (table) {
        table.innerHTML = renderOrderTable();
        if (window.lucide) window.lucide.createIcons();
      }
    }

    if (event.target.matches("[data-order-status]")) {
      const select = event.target;

      const success = updateOrderStatus(
        select.dataset.orderStatus,
        select.value,
      );

      if (!success) {
        select.value = select.dataset.previousStatus;
      } else {
        showOrderDetails(select.dataset.orderStatus);
      }
    }
  });
}

// ============================================
// MAIN ORDERS PAGE
// ============================================

export function renderOrders() {
  bindOrderEvents();

  return `
    <section id="orders-page">

      <!-- Page Header -->
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h2 class="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Orders
          </h2>

          <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Create, track and manage your customer orders.
          </p>
        </div>

        <button
          data-order-action="open-create"
          class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <i data-lucide="plus" class="h-4 w-4"></i>
          Create Order
        </button>

      </div>

      <!-- Statistics -->
      <div id="order-stats" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        ${renderOrderStats()}
      </div>

      <!-- Order List -->
      <div class="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div class="flex flex-col gap-4 border-b border-slate-200 p-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h3 class="text-lg font-semibold text-slate-900 dark:text-white">
              All Orders
            </h3>

            <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage your customer transactions.
            </p>
          </div>

          <div class="flex flex-col gap-3 sm:flex-row">

            <div class="relative">
              <i data-lucide="search" class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"></i>

              <input
                id="order-search"
                type="search"
                placeholder="Search orders..."
                class="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 sm:w-64 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
            </div>

            <select
              id="order-status-filter"
              class="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

          </div>
        </div>

        <div id="order-table-container">
          ${renderOrderTable()}
        </div>

      </div>

      <!-- Create Order Modal -->
      <div
        id="create-order-modal"
     class="fixed inset-0 z-[999] hidden flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
      >
        <div class="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">

          <div class="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-700">
            <div>
              <h3 class="text-xl font-bold text-slate-900 dark:text-white">
                Create New Order
              </h3>
              <p class="mt-1 text-sm text-slate-500">
                Enter customer and product details.
              </p>
            </div>

            <button
              data-order-action="close-create"
              class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <i data-lucide="x" class="h-5 w-5"></i>
            </button>
          </div>

          <form id="order-form" class="mt-6 space-y-5">

            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Customer Name
                </label>

                <input
                  name="customerName"
                  type="text"
                  required
                  minlength="2"
                  placeholder="Enter customer name"
                  class="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Phone Number
                </label>

                <input
                  name="phone"
                  type="tel"
                  required
                  placeholder="Enter phone number"
                  class="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
              </div>

            </div>

            <div>
              <div class="mb-3 flex items-center justify-between gap-2">
                <h4 class="font-semibold text-slate-900 dark:text-white">
                  Order Products
                </h4>

                <button
                  type="button"
                  data-order-action="add-item"
                  class="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  <i data-lucide="plus" class="h-4 w-4"></i>
                  Add Product
                </button>
              </div>

              <div id="order-item-rows" class="space-y-3">
                ${renderOrderItemRow()}
              </div>
            </div>

            <div class="rounded-lg bg-blue-50 p-4 text-sm text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
              <i data-lucide="info" class="mr-1 inline h-4 w-4"></i>
              Product stock will automatically decrease when the order is created.
            </div>

            <div class="flex flex-col-reverse justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-700 sm:flex-row">

              <button
                type="button"
                data-order-action="close-create"
                class="rounded-lg cursor-pointer border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                class="rounded-lg cursor-pointer bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Create Order
              </button>

            </div>

          </form>
        </div>
      </div>

 <!-- Order Details Modal -->
<div
  id="order-details-modal"
  class="fixed inset-0 z-[999] hidden flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
>
  <div class="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">

    <div class="mb-5 flex items-center justify-between">
      <h3 class="text-xl font-bold text-slate-900 dark:text-white">
        Order Details
      </h3>

      <button
        data-order-action="close-details"
        class="rounded-lg cursor-pointer p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
      >
        <i data-lucide="x" class="h-5 w-5"></i>
      </button>
    </div>

    <div id="order-details-content"></div>

  </div>
</div>

    </section>
  `;
}

// <div
//     id="order-details-modal"
//     class="fixed inset-0 z-50 hidden items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
//   >
//     <div class="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">

//       <div class="mb-5 flex items-center justify-between">
//         <h3 class="text-xl font-bold text-slate-900 dark:text-white">
//           Order Details
//         </h3>

//         <button
//           data-order-action="close-details"
//           class="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
//         >
//           <i data-lucide="x" class="h-5 w-5"></i>
//         </button>
//       </div>

//       <div id="order-details-content"></div>

//     </div>
//   </div>
