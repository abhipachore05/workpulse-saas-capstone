# WorkPulse SaaS — Full-Stack Web Application Capstone

A production-ready **Freelancer Service Catalog & Sprint Task Operations Portal** built with semantic HTML5, WCAG 2.1 AA accessibility, mobile-first CSS design tokens, and modular ES6 JavaScript (`js/store.js` & `js/app.js`).

## Live Deployment & Repository Links

- **GitHub Repository:** `https://github.com/abhipachore05/workpulse-saas-capstone`
- **Live Deployed URL (GitHub Pages):** `https://abhipachore05.github.io/workpulse-saas-capstone/`

---

## System Architecture Diagram

```text
+-------------------------------------------------------------------+
|                     Browser Client (index.html)                   |
|  Semantic Landmarks: <header>, <main>, <section>, <dialog>, <footer>|
+---------------------------------+---------------------------------+
                                  |
                 +----------------+----------------+
                 |                                 |
                 v                                 v
+---------------------------------+ +-------------------------------+
|       UI & Styling Layer        | |   Modular ES6 JS Controller   |
|         (css/styles.css)        | |          (js/app.js)          |
| - :root Design Tokens           | | - Auth Simulation Gate        |
| - Light / Dark Theme Variables  | | - Live Catalog Search/Filter  |
| - Mobile-First Responsive Grid  | | - Dynamic CRUD Modal & Table  |
+---------------------------------+ +---------------+---------------+
                                                    |
                                                    v
                                    +-------------------------------+
                                    |  State & Persistence Layer    |
                                    |         (js/store.js)         |
                                    | - workpulse_user_v1 (Session) |
                                    | - workpulse_tasks_v1 (CRUD)   |
                                    | - workpulse_theme_v1 (Theme)  |
                                    +-------------------------------+
```

---

## Key Capstone Features

1. **Authentication Simulation:** Operator login gate storing session identity (`name`, `email`, `role`) in `localStorage` with instant sign-out and workspace protection.
2. **Interactive Service Catalog:** Real-time search and category filtering across freelancer service packages with one-click **"Book Into Sprint"** integration.
3. **Full Dynamic CRUD Operations:** Create new tasks via an accessible `<dialog>` modal, cycle statuses (`Todo` → `In Progress` → `Completed`), edit existing deliverables, and delete items with live KPI recalculation.
4. **Persistent Client State & Theme Switching:** All tasks, user sessions, and Light/Dark theme preferences persist across reloads via `localStorage`.
5. **Zero-Config Static Cloud Deployment:** Runs natively on **GitHub Pages**, **Vercel**, or **Netlify** with zero build step failures.

---

## Local Setup & Verification

```bash
# 1. Clone the repository
git clone https://github.com/abhipachore05/workpulse-saas-capstone.git
cd workpulse-saas-capstone

# 2. Run locally
python -m http.server 3000
# Open http://127.0.0.1:3000 in your browser

# 3. Run automated capstone verification tests
python test/test_capstone.py
```
