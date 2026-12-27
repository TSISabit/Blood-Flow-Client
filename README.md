# 🩸 LifeFlow — Blood Donation Application

**LifeFlow** is a full-stack blood donation platform designed to connect blood donors with patients in need across Bangladesh. It features role-based access control (**Admin**, **Donor**, **Volunteer**), real-time donation request tracking, donor search with PDF export, SSLCommerz funding integration, and a bilingual **BloodCare AI** assistant.

---

## 🌐 Live Links & Repositories

- **Live Site:** [https://bloodflowbd.vercel.app](https://bloodflowbd.vercel.app)
- **Server API:** [https://blood-flow-server-virid.vercel.app](https://blood-flow-server-virid.vercel.app)
- **Client Repository:** [https://github.com/TSISabit/Blood-Flow-Client](https://github.com/TSISabit/Blood-Flow-Client)
- **Server Repository:** [https://github.com/TSISabit/Blood-Flow-Server](https://github.com/TSISabit/Blood-Flow-Server)

---

---

## ✨ Key Features

- **Role-Based Access Control (RBAC):** Dedicated dashboards and permissions for **Admin**, **Donor**, and **Volunteer** roles.
- **Donation Request Lifecycle:** Create, edit, delete, and track blood donation requests across statuses (`pending` → `inprogress` → `done` / `canceled`).
- **Donor Search & PDF Export:** Search verified donors by Blood Group, District, and Upazila, and download donor lists as PDF.
- **Admin Management & Analytics:** Manage users (block/unblock, promote to Volunteer/Admin), oversee all donation requests, and view platform statistics and charts.
- **Funding via SSLCommerz:** Securely contribute funds to support blood donation drives with real-time funding history and total fund tracking.
- **BloodCare AI Assistant:** Built-in bilingual (Bangla & English) AI chatbot powered by Google Gemini for donor eligibility, preparation, and aftercare guidance.
- **Secure & Reload-Safe Auth:** JWT-based authentication with reload-safe private routes and ImgBB avatar uploads.
- **Fully Responsive:** Optimized for mobile, tablet, and desktop devices.

---

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React, Tailwind CSS, Axios, React Hot Toast, Recharts, jsPDF
- **Backend:** Node.js, Express.js (Modular Architecture), MongoDB, Mongoose, JWT
- **Integrations:** SSLCommerz Payment Gateway, Google Gemini API, ImgBB Image Hosting
- **Deployment:** Vercel (Client & Server)
