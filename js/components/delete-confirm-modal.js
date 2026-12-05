export function showDeleteConfirmModal(onConfirm) {
  // Prevent duplicate modal
  if (document.getElementById("delete-confirm-modal")) return;

  const modal = `
    <div id="delete-confirm-modal"
      class="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">

      <div class="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">

        <div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <i data-lucide="trash-2" class="h-7 w-7 text-red-600"></i>
        </div>

        <h2 class="mb-2 text-center text-xl font-bold text-slate-900 dark:text-white">
          Delete Product?
        </h2>

        <p class="mb-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Are you sure you want to delete this product? This action cannot be undone.
        </p>

        <div class="flex gap-3">
          <button id="cancel-delete"
            class="flex-1 cursor-pointer rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800">
            Cancel
          </button>

          <button id="confirm-delete"
            class="flex-1 cursor-pointer rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
            Delete
          </button>
        </div>

      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modal);

  window.lucide?.createIcons();

  const deleteModal = document.getElementById("delete-confirm-modal");

  document.getElementById("cancel-delete").addEventListener("click", () => {
    deleteModal.remove();
  });

  document.getElementById("confirm-delete").addEventListener("click", () => {
    onConfirm();
    deleteModal.remove();
  });

  deleteModal.addEventListener("click", (event) => {
    if (event.target === deleteModal) {
      deleteModal.remove();
    }
  });
}
