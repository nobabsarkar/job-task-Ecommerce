export function showCancelConfirmModal(orderNumber, onConfirm) {
  // Remove an existing modal first
  document.getElementById("cancel-confirm-modal")?.remove();

  const modal = document.createElement("div");

  modal.id = "cancel-confirm-modal";
  modal.className =
    "fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4";

  modal.innerHTML = `
    <div class="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

      <div class="mb-4 flex items-center gap-3">
        <div class="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10">
          <i data-lucide="alert-triangle" class="h-6 w-6"></i>
        </div>

        <div>
          <h2 class="text-lg font-semibold text-slate-900 dark:text-white">
            Cancel Order?
          </h2>
          <p class="text-sm text-slate-500 dark:text-slate-400">
            This action cannot be undone.
          </p>
        </div>
      </div>

      <p class="mb-6 text-sm text-slate-600 dark:text-slate-300">
        Are you sure you want to cancel order
        <strong>${orderNumber}</strong>?
        The product stock will be restored.
      </p>

      <div class="flex justify-end gap-3">
        <button
          type="button"
          id="cancel-modal-close"
          class="rounded-lg cursor-pointer border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Keep Order
        </button>

        <button
         type="button"
          id="confirm-cancel-order"
          class="rounded-lg cursor-pointer bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Confirm Cancellation
        </button>
      </div>

    </div>
  `;

  document.body.appendChild(modal);

  if (window.lucide) {
    window.lucide.createIcons();
  }

  modal.querySelector("#cancel-modal-close").addEventListener("click", () => {
    modal.remove();
  });

  modal.querySelector("#confirm-cancel-order").addEventListener("click", () => {
    modal.remove();
    onConfirm();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.remove();
    }
  });
}
