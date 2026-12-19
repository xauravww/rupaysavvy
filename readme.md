<div align="center">

<img src="docs/screenshots/home-desktop.png" alt="Rupay Savvy Homepage" width="100%" />

# 💸 Rupay Savvy — Affiliate Blogging Platform

**Full-stack affiliate blogging & deals platform** built with React (Vite) and Node.js, turning **Notion** into a headless CMS/CRM with dynamic content rendering, debounced search, automated sitemaps, and SEO optimization.

[![Live Site](https://img.shields.io/badge/Live_Site-rupaysavvy.bysaurav.com-0284C7?style=for-the-badge)](https://rupaysavvy.bysaurav.com)
[![GitHub](https://img.shields.io/badge/GitHub-xauravww%2Frupaysavvy-181717?style=for-the-badge&logo=github)](https://github.com/xauravww/rupaysavvy)

</div>

---

## 🖼️ Screenshots

### Desktop & Mobile Homepage
<p align="center">
  <img src="docs/screenshots/home-overview.png" alt="Rupay Savvy Categories & Impact" width="72%" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/home-mobile.png" alt="Rupay Savvy Mobile View" width="24%" />
</p>

### Contact & Support Page
<p align="center">
  <img src="docs/screenshots/contact-us.png" alt="Rupay Savvy Contact Us Page" width="85%" />
</p>

---

## 🚀 Project Overview

A responsive affiliate blogging and product-deals platform where non-technical users can publish and manage posts directly inside **Notion**. Changes sync to the storefront with rich Notion block rendering, category browsing, search, and automated SEO metadata — reducing the content publishing cycle by **35%**.

## 🛠️ Technology Stack

### Frontend
- **React 18** (Vite) & **Tailwind CSS**
- **React Router DOM** & **React Helmet Async** (SEO meta tags)
- **Framer Motion**, **Lucide React**, **React Toastify**, **Axios**

### Backend
- **Node.js** & **Express.js**
- **Notion API (`@notionhq/client`)** — Headless CMS & query tracking
- **node-cron** — scheduled sitemap generation & health checks
- **Nodemailer** — contact form email notifications

---

## ✨ Core Features

### 1. Headless Notion CMS
- Dynamic post & block rendering from a Notion database
- Category-based filtering, top/featured deals, and related posts
- Contact form queries logged straight into Notion with email alerts

### 2. Responsive UI & Performance
- Clean hero, Trending Categories grid, Impact stats, and mobile drawer menu
- Infinite scroll / "Load More" pagination with custom shimmer loading states
- Debounced search, React Context state management, Error Boundary, and custom 404 page

### 3. SEO & Automation
- Dynamic meta tags, Open Graph & Twitter card headers (`react-helmet-async`)
- Automated midnight sitemap generation (`backend/generateSitemap.js`) & `robots.txt`
- Scheduled cron tasks (`backend/cron.js`)

---

## 🔌 Backend API Routes (`/backend/routes/main.js`)

```javascript
router.route("/posts").get(getAllPostsPageIds);
router.route("/posts/:id").get(getPostDetailByPageIds);
router.route("/blocks/:id").get(getPostBlocksUsingPageId);
router.route("/top-posts").get(getAllTopPostsPageIds);
router.route("/search").get(searchPosts);
router.route("/category").post(getPageIdsOfSameCategory);
```

---

## 📁 Project Structure

```text
rupaysavvy/
├── frontend/
│   └── src/
│       ├── components/         # Navbar, Footer, HomeItem, TopPosts, RelatedPosts, ShimmerUIs, Loader
│       ├── context/            # NavbarContext, SearchContext
│       ├── pages/              # Home, PostDetail, ContactUs, InfoDisplay, NotFoundPage
│       ├── data/               # Static policy & disclosure content
│       └── App.jsx
├── backend/
│   ├── controllers/            # Notion API handlers
│   ├── routes/                 # Express REST endpoints
│   ├── generateSitemap.js      # Automated sitemap builder
│   ├── sendEmail.js            # Nodemailer alerts
│   ├── cron.js                 # Scheduled jobs
│   └── index.js                # Express server entrypoint
└── docs/screenshots/           # README visual showcase
```

---

## ⚙️ Configuration & Local Setup

### Environment Variables

**Frontend (`frontend/.env`)**
```env
VITE_BACKEND_URL=""
VITE_FB_URL=""
VITE_INSTAGRAM_URL=""
VITE_LINKEDIN_URL=""
VITE_PINTEREST_URL=""
VITE_TWITTER_URL=""
```

**Backend (`backend/.env`)**
```env
NOTION_DATABASE_ID=""
NOTION_INTEGRATION_TOKEN=""
NOTION_QUERY_DATABASE_ID=""
RENDER_BACKEND_URL=""
RENDER_FRONTEND_URL=""
```

### Run Locally
```bash
git clone git@github.com:xauravww/rupaysavvy.git
cd rupaysavvy

# Backend
cd backend && npm install && node index.js

# Frontend (new terminal)
cd frontend && npm install && npm run dev
```

---

## 📄 License
ISC
