const ACTIVITY_KEY = "activities";

// Get activities
export function getActivities() {
  try {
    const activities = JSON.parse(localStorage.getItem(ACTIVITY_KEY));

    return Array.isArray(activities) ? activities : [];
  } catch {
    return [];
  }
}

// Add activity
export function addActivity(description, type = "system") {
  const activities = getActivities();

  const newActivity = {
    id: crypto.randomUUID(),
    description,
    type,
    timestamp: new Date().toISOString(),
  };

  activities.unshift(newActivity);

  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activities));

  return newActivity;
}

// Format date and time
export function formatActivityDate(timestamp) {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleString("en-BD", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
