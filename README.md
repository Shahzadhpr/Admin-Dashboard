# 📊 Admin Dashboard — پنل سبز

A modern, fully responsive **Persian (RTL) Admin Dashboard** built with **React 19**, **Tailwind CSS 4**, **React Router**, and **Vite**.

The dashboard is a complete front-end admin panel for managing products, users, support tickets, and comments — with live statistics, charts, global search, notifications, toast feedback with undo, and data that persists in the browser via `localStorage`. It is built as a portfolio project focused on component-based architecture, reusable UI components, and clean React development practices.

> **Live demo:** https://admin-dashboard.haayat.shop
>
> **Demo status:** this is a front-end demo. It ships with Persian sample data stored in the browser's `localStorage` — there is **no backend and no authentication yet**. The UI is labelled «نسخه دمو» (demo version) in the sidebar. Connecting a real backend API with authentication/authorization is the next step for real-world use.

&nbsp;

## ✨ Features

### 🏠 Dashboard (Home)
* Live summary cards (products, users, tickets, admins) computed from real data
* Bar chart of dashboard statistics with **Recharts**, lazy-loaded so it does not block the initial page load
* Latest products table with working edit / visibility / delete actions
* Latest products and latest users quick overview

### 📦 Products
* Table and grid views (layout choice is remembered)
* Create, edit, delete, and publish/unpublish products
* **Product image upload** with in-browser validation and compression (JPG/PNG/WebP/GIF, max 5 MB before compression; compressed to WebP and stored locally)
* **SEO section** in the product form: slug (with smart defaults and uniqueness validation), SEO title, meta description, image alt text, and keyword
* Search by title and filter by publish status
* Pagination, form validation, stock and price management

### 👥 Users
* User statistics (total, admins, support, active users)
* Create, edit, and delete users with validation
* Search by name, email, or phone; filter by role (admin / support / user)
* Active/inactive status and registration date

### 🎫 Tickets
* Ticket statistics by status (open / answered / closed)
* Create and delete tickets; search and filter by status
* Ticket details page (`/TicketsDetails/:id`) with a conversation thread
* Reply as support, close/reopen tickets, change status and priority

### 💬 Comments
* Comment moderation: approve, reject, view details, and delete
* Search by comment text, product, or user; filter by status
* Star ratings and moderation statistics

### 🧭 Shared UI
* Fully responsive layout with a mobile drawer sidebar; tables become **row cards on mobile**
* Global search across products, users, tickets, and comments (`Ctrl/⌘ + K`)
* Notification center for open tickets and pending comments
* **Toast notifications** for create/edit/delete/status actions, with **undo («واگرد»)** on deletes that restores the item at its original position
* **Empty states** with a clear-filters action when a search/filter returns nothing
* **Skeleton loading** while route chunks load, and a chunk-error boundary with recovery
* `SafeImage` component with a graceful fallback for broken product images
* Reusable modal, table, pagination, search, and filter components
* Custom 404 page, Persian IRANSansX typography, RTL layout, «نسخه دمو» demo label in the sidebar
* Route-level code splitting for faster loading
* Changes persist locally with `localStorage` (no backend required)

&nbsp;

## 🛠️ Technologies

* **React 19** + **JavaScript (ES6+)**
* **Tailwind CSS 4** (`@tailwindcss/vite`)
* **React Router 8**
* **Recharts 3** for data visualization
* **React Icons**
* **Vite 8** for development and production builds
* **oxlint** for linting
* **Node.js built-in test runner** (`node --test`) for unit tests

&nbsp;

## 📄 Pages & Routes

| Route | Page | Description |
| --- | --- | --- |
| `/` | 🏠 Dashboard | Statistics, chart, latest products and users |
| `/Products` | 📦 Products | Product management (table/grid) |
| `/Users` | 👥 Users | User management |
| `/Tickets` | 🎫 Tickets | Support ticket list |
| `/TicketsDetails/:id` | 🎫 Ticket Details | Conversation thread and ticket actions |
| `/Comments` | 💬 Comments | Comment moderation |
| `*` | ❌ Not Found | Custom 404 page |

&nbsp;

## 🧩 Project Structure

```text
src/
├── assets/              # Optimized embedded WebP images (avatar, default product image)
├── components/
│   ├── Layout/          # Dashboard layout (sidebar + topbar + outlet)
│   └── common/          # Modal, Pagination, SectionTitle, Table, Toast,
│                        # EmptyState, PageSkeleton, SafeImage, ...
├── data/                # Sample data: products, users, tickets, comments, menu
├── features/            # Sidebar, Topbar, Summaries, charts, tables per section
│   └── ProductsTable/   # AddProductFields, productImage, productSeo,
│                        # productLogic (+ unit tests)
├── hooks/               # useLocalStorage, useTitle, useToggle
├── pages/               # Home, Products, Users, Tickets, TicketsDetails, Comments, NotFound
├── utils/               # Summary generator, id helper, chunk recovery
├── App.jsx
├── main.jsx
└── routes.jsx           # Lazy-loaded routes
```

&nbsp;

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Shahzadhpr/Admin-Dashboard.git
```

### 2. Navigate to the project

```bash
cd Admin-Dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Then open the local development URL provided by Vite in your browser.

&nbsp;

## 🏗️ Build, Preview, Lint & Test

```bash
npm run build     # production build
npm run preview   # preview the production build locally
npm run lint      # lint the source with oxlint
npm test          # run the 16 unit tests (Node.js built-in test runner)
```

The unit tests cover the pure product logic (pricing/visibility rules, image validation, and SEO slug/defaults/validation helpers).

&nbsp;

## ⚡ Performance

Optimizations applied during the final polish pass:

* **Home route chunk: 357 KB → 9.3 KB** by lazy-loading the Recharts chart (`LazyDetailsCharts`) out of the initial Home bundle
* **Avatar image: 1.2 MB → 3.5 KB** by converting to an optimized embedded WebP
* Default product image also shipped as an optimized embedded WebP
* Route-level code splitting with skeleton loading states
* Uploaded product images are compressed in the browser before being stored

&nbsp;

## 💾 Data & Persistence

The dashboard ships with realistic Persian sample data. Every create, edit, delete, reply, and moderation action is saved to `localStorage`, so your changes survive page reloads. Clearing the browser storage restores the original sample data.

There is no backend and no authentication yet — anyone opening the demo sees the same sample data in their own browser. A real backend API plus authentication/authorization is the next step for production use.

&nbsp;

## 🧠 What I Practiced

* React component architecture and reusable components
* State management with hooks and `localStorage` persistence
* React Router with nested layouts, route params, and lazy loading
* Search, filtering, and pagination logic
* Modal management and form validation
* Toast notifications with undo, empty states, and skeleton loading
* In-browser image upload, validation, and compression
* Product SEO fields (slug, meta title/description) with validation
* Unit testing pure logic with Node's built-in test runner
* Responsive design for mobile, tablet, and desktop (including mobile row cards)
* Tailwind CSS 4 utility-first styling and RTL design
* Data visualization with Recharts
* Bundle/image performance optimization
* Git & GitHub workflow with section-by-section commits

&nbsp;

## 🔮 Future Improvements

* [ ] Connect the dashboard to a real backend API
* [ ] Authentication and authorization
* [ ] Dark mode
* [ ] Server-side pagination and advanced filtering

&nbsp;

## 📸 Screenshots

<img width="1920" height="2703" alt="Admin Dashboard screenshot" src="https://github.com/user-attachments/assets/8efdb0ca-505c-463c-8b0a-5b5e4c8ffd5e" />

&nbsp;

## 👨‍💻 Author

**Shahzad Hassanpour**

Frontend Developer | JavaScript & React Developer

### 📬 Contact

<div align="left">
  <a href="https://www.linkedin.com/in/shahzadhassanpour" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" height="35" width="35" alt="LinkedIn"/>
  </a>
  <a href="https://t.me/Shahzad_hpr" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg" height="35" width="35" alt="Telegram"/>
  </a>
  <a href="mailto:hprshahzad29@gmail.com" target="_blank" style="display: inline-block; margin-right: 10px; vertical-align: middle;">
    <img src="https://upload.wikimedia.org/wikipedia/commons/4/4e/Gmail_Icon.png" height="35" width="35" alt="Email"/>
  </a>
</div>

&nbsp;

## 📄 License

This project is available under the MIT License.
