export function showToast(message, type = "success") {
  // Remove existing toast
  document.getElementById("app-toast")?.remove();

  const colors = {
    success: "bg-green-600",
    error: "bg-red-600",
    warning: "bg-yellow-500",
  };

  const toast = document.createElement("div");

  toast.id = "app-toast";
  toast.className = `
    fixed right-5 top-5 z-[100]
    rounded-lg px-5 py-3 text-sm font-medium text-white shadow-lg
    ${colors[type] || colors.success}
  `;

  toast.textContent = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
