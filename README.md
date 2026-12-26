# 📊 Admin Dashboard — پنل سبز

A modern, fully responsive **Persian (RTL) Admin Dashboard** built with **React 19**, **Tailwind CSS 4**, **React Router**, and **Vite**.

The dashboard is a complete front-end admin panel for managing products, users, support tickets, and comments — with live statistics, charts, global search, notifications, and toast feedback with undo. **Users and products are connected to a real backend API**; tickets and comments still use local sample data. It is built as a portfolio project focused on component-based architecture, reusable UI components, and clean React development practices.

> **Live demo:** https://admin-dashboard.haayat.shop
>
> **API status:** users and products use the real **ReactJs-Cms API** (`https://react-js-cms.iran.liara.run/api`, overridable via `VITE_API_BASE_URL` — see `.env.example`). The API has no authentication and no tickets/comments endpoints, so those sections still use local sample data in `localStorage`, and the UI keeps its «نسخه دمو» (demo version) label. Authentication/authorization and tickets/comments endpoints are the next step for real-world use.

&nbsp;

## ✨ Features

### 🏠 Dashboard (Home)
* Live summary cards (products, users, tickets, user cities) — product/user counts come from the real API
* Bar chart of dashboard statistics with **Recharts**, lazy-loaded so it does not block the initial page load
* Latest products table with working edit / visibility / delete actions
* Latest products and latest users quick overview

### 📦 Products
* Table and grid views (layout choice is remembered)
* Create, edit, delete, and publish/unpublish products — **backed by the real API** (`GET/POST/PUT/DELETE /products`)
* **Product image upload** with in-browser validation and compression (JPG/PNG/WebP/GIF, max 5 MB before compression; compressed to WebP). The API has no image/SEO fields, so image and SEO are kept client-side in `localStorage`, keyed by the server product id
* **SEO section** in the product form: slug (with smart defaults and uniqueness validation), SEO title, meta description, image alt text, and keyword
* Search by title and filter by publish status
* Pagination, form validation, stock and price management

### 👥 Users
* User statistics (total, distinct cities, average age, users with email) from real API data
* Create, edit, and delete users with validation — **backed by the real API** (`GET/POST/PUT/DELETE /users`: firstname, lastname, username, email, age, city)
* Search by name, username, email, or city; filter by city
* Loading skeleton and Persian error state with retry when the API is unreachable (no silent fake-data fallback)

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
* Users/products persist on the server via the API; tickets/comments and product image/SEO persist locally with `localStorage`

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
├── data/                # Table headers, sample tickets/comments, menu
├── features/            # Sidebar, Topbar, Summaries, charts, tables per section
│   └── ProductsTable/   # AddProductFields, productImage, productSeo,
│                        # productLogic (+ unit tests)
├── hooks/               # useApiResource, useProducts, useLocalStorage, useTitle, useToggle
├── services/            # API client (env base URL) + field mappers (+ unit tests)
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
npm test          # run the 19 unit tests (Node.js built-in test runner)
```

The unit tests cover the pure product logic (pricing/visibility rules, image validation, SEO slug/defaults/validation helpers) and the API field mappers.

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

**Users and products are real:** they are loaded from and saved to the ReactJs-Cms backend API (`https://react-js-cms.iran.liara.run/api` by default; set `VITE_API_BASE_URL` in `.env` to point elsewhere — see `.env.example`). Create/edit/delete and the publish toggle call the API, undo re-creates the deleted record on the server. The previous sample catalog/users are merged alongside the real API records (deduplicated by title/email) so the dashboard never looks empty; sample records stay local — editing/deleting them never calls the API — and if the API is unreachable the samples show with a Persian warning and retry.

**Sample data:** to fill the dashboard with realistic Persian sample users/products on the real API, run `npm run seed` (or `node scripts/seed-sample-data.mjs`). It posts 10 sample users and 10 sample products to `VITE_API_BASE_URL` (Liara by default), skips records that already exist, and never deletes anything — safe to re-run.

**Still local:** the API exposes no tickets, comments, dashboard-stats, or auth endpoints, so tickets/comments use Persian sample data in `localStorage`, and product image/SEO (no API fields) are stored client-side keyed by product id. There is no authentication yet — anyone with the link sees the panel. Auth plus tickets/comments endpoints are the next step for production use.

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

* [x] Connect users and products to a real backend API
* [ ] Tickets/comments API endpoints
* [ ] Authentication and authorization
* [ ] Dark mode
* [ ] Server-side pagination and advanced filtering

&nbsp;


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
