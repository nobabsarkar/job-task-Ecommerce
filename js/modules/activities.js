import { getActivities, formatActivityDate } from "../utils/activity-log.js";

// Escape stored text before displaying it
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

// Get activity appearance
function getActivityStyle(type, description) {
  const text = description.toLowerCase();

  if (text.includes("cancel")) {
    return {
      icon: "x-circle",
      color: "red",
      label: "Cancelled",
    };
  }

  const styles = {
    product: {
      icon: "package",
      color: "violet",
      label: "Product",
    },
    inventory: {
      icon: "package-check",
      color: "emerald",
      label: "Inventory",
    },
    order: {
      icon: "shopping-cart",
      color: "blue",
      label: "Order",
    },
    system: {
      icon: "activity",
      color: "amber",
      label: "System",
    },
  };

  return styles[type] || styles.system;
}

// Render activity list
function renderActivityList(activities) {
  const list = document.getElementById("activity-list");
  const count = document.getElementById("activity-count");

  if (!list) return;

  if (count) {
    count.textContent = activities.length;
  }

  if (!activities.length) {
    list.innerHTML = `
      <div class="py-12 text-center">
        <i data-lucide="clipboard-list"
          class="mx-auto h-10 w-10 text-slate-300">
        </i>

        <h3 class="mt-3 font-semibold text-slate-700 dark:text-white">
          No activities yet
        </h3>

        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Activities will appear here when you perform actions.
        </p>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
    return;
  }

  list.innerHTML = activities
    .map((activity) => {
      const style = getActivityStyle(activity.type, activity.description);

      return `
      <div class="flex items-start gap-4 border-b border-slate-100 py-5 last:border-0 dark:border-slate-800">

        <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-${style.color}-50 text-${style.color}-600 dark:bg-${style.color}-500/10 dark:text-${style.color}-400">
          <i data-lucide="${style.icon}" class="h-5 w-5"></i>
        </span>

        <div class="min-w-0 flex-1">
          <p class="text-sm font-semibold text-slate-800 dark:text-white">
            ${escapeHTML(activity.description)}
          </p>

          <div class="mt-2 flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              ${style.label}
            </span>

            <span class="text-xs text-slate-400">
              ${escapeHTML(formatActivityDate(activity.timestamp))}
            </span>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  if (window.lucide) window.lucide.createIcons();
}

// Activity Log page
export function renderActivities() {
  const activities = getActivities();

  return `
    <div class="space-y-6">

      <div>
        <p class="text-sm font-medium text-blue-600 dark:text-blue-400">
          SYSTEM HISTORY
        </p>

        <h2 class="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Activity Log
        </h2>

        <p class="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Track important actions performed in your inventory system.
        </p>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div class="flex items-center justify-between gap-3">
          <div>
            <h3 class="font-semibold text-slate-900 dark:text-white">
              Recent Activities
            </h3>

            <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
              A history of your system actions
            </p>
          </div>

          <span class="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <span id="activity-count">${activities.length}</span> Activities
          </span>
        </div>

        <div id="activity-list" class="mt-5">
          ${
            activities.length
              ? activities
                  .map((activity) => {
                    const style = getActivityStyle(
                      activity.type,
                      activity.description,
                    );

                    return `
              <div class="flex items-start gap-4 border-b border-slate-100 py-5 last:border-0 dark:border-slate-800">

                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-${style.color}-50 text-${style.color}-600 dark:bg-${style.color}-500/10 dark:text-${style.color}-400">
                  <i data-lucide="${style.icon}" class="h-5 w-5"></i>
                </span>

                <div class="min-w-0 flex-1">
                  <p class="text-sm font-semibold text-slate-800 dark:text-white">
                    ${escapeHTML(activity.description)}
                  </p>

                  <div class="mt-2 flex flex-wrap items-center gap-2">
                    <span class="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      ${style.label}
                    </span>

                    <span class="text-xs text-slate-400">
                      ${escapeHTML(formatActivityDate(activity.timestamp))}
                    </span>
                  </div>
                </div>
              </div>
            `;
                  })
                  .join("")
              : `
            <div class="py-12 text-center">
              <i data-lucide="clipboard-list" class="mx-auto h-10 w-10 text-slate-300"></i>

              <h3 class="mt-3 font-semibold text-slate-700 dark:text-white">
                No activities yet
              </h3>

              <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Activities will appear here when you perform actions.
              </p>
            </div>
          `
          }
        </div>

      </div>
    </div>
  `;
}

// Refresh activity page after a new action
export function initActivities() {
  renderActivityList(getActivities());
}
