// js/store.js - Service catalog data & localStorage persistence layer

const KEYS = {
  USER: "workpulse_user_v1",
  TASKS: "workpulse_tasks_v1",
  THEME: "workpulse_theme_v1"
};

export const SERVICE_CATALOG = [
  {
    id: "srv-1",
    title: "WCAG 2.1 Accessibility Audit",
    category: "Accessibility",
    price: 300,
    delivery: "3 Days",
    summary: "Full Lighthouse, screen-reader, and keyboard-only navigation remediation report."
  },
  {
    id: "srv-2",
    title: "Responsive Design Token System",
    category: "Frontend",
    price: 450,
    delivery: "4 Days",
    summary: "Mobile-first CSS Grid architecture with :root tokens and dark/light theme support."
  },
  {
    id: "srv-3",
    title: "REST API & Auth Integration",
    category: "Backend",
    price: 600,
    delivery: "5 Days",
    summary: "Modular async API integration, input validation, and persistent client caching."
  },
  {
    id: "srv-4",
    title: "Cloud CI/CD & Edge Deployment",
    category: "DevOps",
    price: 350,
    delivery: "2 Days",
    summary: "Automated GitHub workflow and zero-downtime deployment on Vercel/Netlify/Pages."
  }
];

const DEFAULT_TASKS = [
  {
    id: "TSK-101",
    title: "Semantic HTML5 Landmark Refactor",
    category: "Accessibility",
    budget: 300,
    status: "Completed"
  },
  {
    id: "TSK-102",
    title: "Mobile-First CSS Grid & Theme Tokens",
    category: "Frontend",
    budget: 450,
    status: "In Progress"
  }
];

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(KEYS.USER);
}

export function getTasks() {
  try {
    const raw = localStorage.getItem(KEYS.TASKS);
    if (!raw) {
      saveTasks(DEFAULT_TASKS);
      return [...DEFAULT_TASKS];
    }
    return JSON.parse(raw);
  } catch {
    return [...DEFAULT_TASKS];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEYS.TASKS, JSON.stringify(tasks));
}

export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || "light";
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme);
}
