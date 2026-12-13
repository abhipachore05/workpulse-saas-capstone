// js/app.js - Main application controller for Auth, Catalog booking, and Task CRUD

import {
  SERVICE_CATALOG,
  getStoredUser,
  saveUser,
  clearUser,
  getTasks,
  saveTasks,
  getTheme,
  saveTheme
} from "./store.js";

let tasks = getTasks();
let catalogSearch = "";
let catalogCategory = "all";

const el = {
  authView: document.getElementById("auth-view"),
  workspaceView: document.getElementById("workspace-view"),
  loginForm: document.getElementById("login-form"),
  userBadge: document.getElementById("user-badge"),
  logoutBtn: document.getElementById("logout-btn"),
  themeToggle: document.getElementById("theme-toggle"),
  liveAlert: document.getElementById("live-alert"),

  catalogSearch: document.getElementById("catalog-search"),
  catalogCategory: document.getElementById("catalog-category"),
  catalogGrid: document.getElementById("catalog-grid"),
  catalogCount: document.getElementById("catalog-count"),

  tasksTbody: document.getElementById("tasks-tbody"),
  kpiTotal: document.getElementById("kpi-total"),
  kpiProgress: document.getElementById("kpi-progress"),
  kpiDone: document.getElementById("kpi-done"),
  kpiBudget: document.getElementById("kpi-budget"),

  openCreateBtn: document.getElementById("open-create-btn"),
  taskDialog: document.getElementById("task-dialog"),
  dialogHeading: document.getElementById("dialog-heading"),
  taskForm: document.getElementById("task-form"),
  taskId: document.getElementById("task-id"),
  taskTitle: document.getElementById("task-title"),
  taskCategory: document.getElementById("task-category"),
  taskBudget: document.getElementById("task-budget"),
  taskStatus: document.getElementById("task-status")
};

function notify(message) {
  el.liveAlert.textContent = message;
  el.liveAlert.hidden = false;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  el.themeToggle.setAttribute("aria-pressed", String(isDark));
  el.themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
}

function syncAuthUI() {
  const user = getStoredUser();
  if (user) {
    el.authView.hidden = true;
    el.workspaceView.hidden = false;
    el.userBadge.hidden = false;
    el.logoutBtn.hidden = false;
    el.userBadge.textContent = `${user.name} (${user.role})`;
    renderCatalog();
    renderTasks();
  } else {
    el.authView.hidden = false;
    el.workspaceView.hidden = true;
    el.userBadge.hidden = true;
    el.logoutBtn.hidden = true;
  }
}

function renderCatalog() {
  const q = catalogSearch.trim().toLowerCase();
  const filtered = SERVICE_CATALOG.filter((srv) => {
    const matchCat = catalogCategory === "all" || srv.category === catalogCategory;
    const matchText =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.summary.toLowerCase().includes(q) ||
      srv.category.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  el.catalogCount.textContent = `${filtered.length} Services`;
  el.catalogGrid.innerHTML = filtered
    .map(
      (srv) => `
      <article class="service-card">
        <span class="pill">${escapeHtml(srv.category)}</span>
        <h3>${escapeHtml(srv.title)}</h3>
        <p>${escapeHtml(srv.summary)}</p>
        <div class="service-meta">
          <span>$${srv.price}</span>
          <span class="muted">${escapeHtml(srv.delivery)}</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-book-id="${srv.id}">
          Book Into Sprint
        </button>
      </article>`
    )
    .join("");
}

function renderTasks() {
  const total = tasks.length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const budget = tasks.reduce((sum, t) => sum + Number(t.budget || 0), 0);

  el.kpiTotal.textContent = String(total);
  el.kpiProgress.textContent = String(inProgress);
  el.kpiDone.textContent = String(completed);
  el.kpiBudget.textContent = `$${budget.toLocaleString()}`;

  if (tasks.length === 0) {
    el.tasksTbody.innerHTML = `<tr><td colspan="5" class="muted">No tasks yet. Book a service or click "+ New Task".</td></tr>`;
    return;
  }

  el.tasksTbody.innerHTML = tasks
    .map((task) => {
      const badgeClass =
        task.status === "Completed"
          ? "pill status-completed"
          : task.status === "In Progress"
          ? "pill status-progress"
          : "pill";

      return `
        <tr>
          <th scope="row">${escapeHtml(task.title)}</th>
          <td>${escapeHtml(task.category)}</td>
          <td>$${Number(task.budget)}</td>
          <td><span class="${badgeClass}">${escapeHtml(task.status)}</span></td>
          <td>
            <div class="action-group">
              <button type="button" class="btn btn-outline btn-sm" data-cycle-id="${task.id}">Next Status</button>
              <button type="button" class="btn btn-outline btn-sm" data-edit-id="${task.id}">Edit</button>
              <button type="button" class="btn btn-danger btn-sm" data-delete-id="${task.id}">Delete</button>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function openCreateModal() {
  el.dialogHeading.textContent = "Create Sprint Task";
  el.taskForm.reset();
  el.taskId.value = "";
  el.taskDialog.showModal();
}

function openEditModal(taskId) {
  const target = tasks.find((t) => t.id === taskId);
  if (!target) return;

  el.dialogHeading.textContent = "Edit Sprint Task";
  el.taskId.value = target.id;
  el.taskTitle.value = target.title;
  el.taskCategory.value = target.category;
  el.taskBudget.value = target.budget;
  el.taskStatus.value = target.status;
  el.taskDialog.showModal();
}

function bindEvents() {
  el.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    saveTheme(next);
    applyTheme(next);
  });

  el.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = {
      name: document.getElementById("login-name").value.trim(),
      email: document.getElementById("login-email").value.trim(),
      role: document.getElementById("login-role").value
    };
    saveUser(user);
    syncAuthUI();
    notify(`Signed in as ${user.name} (${user.role}).`);
  });

  el.logoutBtn.addEventListener("click", () => {
    clearUser();
    syncAuthUI();
    notify("Signed out of workspace.");
  });

  el.catalogSearch.addEventListener("input", (e) => {
    catalogSearch = e.target.value;
    renderCatalog();
  });

  el.catalogCategory.addEventListener("change", (e) => {
    catalogCategory = e.target.value;
    renderCatalog();
  });

  el.catalogGrid.addEventListener("click", (e) => {
    const bookBtn = e.target.closest("[data-book-id]");
    if (!bookBtn) return;
    const srv = SERVICE_CATALOG.find((s) => s.id === bookBtn.getAttribute("data-book-id"));
    if (!srv) return;

    const newTask = {
      id: `TSK-${Date.now().toString().slice(-4)}`,
      title: srv.title,
      category: srv.category,
      budget: srv.price,
      status: "Todo"
    };
    tasks.unshift(newTask);
    saveTasks(tasks);
    renderTasks();
    notify(`Booked "${srv.title}" into Active Sprint Tasks.`);
  });

  el.openCreateBtn.addEventListener("click", openCreateModal);

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => el.taskDialog.close());
  });

  el.taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const existingId = el.taskId.value;
    const payload = {
      id: existingId || `TSK-${Date.now().toString().slice(-4)}`,
      title: el.taskTitle.value.trim(),
      category: el.taskCategory.value,
      budget: Number(el.taskBudget.value),
      status: el.taskStatus.value
    };

    if (existingId) {
      tasks = tasks.map((t) => (t.id === existingId ? payload : t));
      notify(`Updated task "${payload.title}".`);
    } else {
      tasks.unshift(payload);
      notify(`Created task "${payload.title}".`);
    }

    saveTasks(tasks);
    renderTasks();
    el.taskDialog.close();
  });

  el.tasksTbody.addEventListener("click", (e) => {
    const cycleBtn = e.target.closest("[data-cycle-id]");
    if (cycleBtn) {
      const id = cycleBtn.getAttribute("data-cycle-id");
      const order = ["Todo", "In Progress", "Completed"];
      tasks = tasks.map((t) => {
        if (t.id !== id) return t;
        const nextStatus = order[(order.indexOf(t.status) + 1) % order.length];
        return { ...t, status: nextStatus };
      });
      saveTasks(tasks);
      renderTasks();
      notify("Updated task workflow status.");
      return;
    }

    const editBtn = e.target.closest("[data-edit-id]");
    if (editBtn) {
      openEditModal(editBtn.getAttribute("data-edit-id"));
      return;
    }

    const delBtn = e.target.closest("[data-delete-id]");
    if (delBtn) {
      const id = delBtn.getAttribute("data-delete-id");
      tasks = tasks.filter((t) => t.id !== id);
      saveTasks(tasks);
      renderTasks();
      notify("Deleted task from workspace.");
    }
  });
}

applyTheme(getTheme());
bindEvents();
syncAuthUI();
