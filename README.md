# BloomInk — A Soft Editorial Blog Platform

BloomInk is a premium, fully responsive full-stack blog platform carrying a minimal, soft editorial aesthetic inspired by Pinterest and design lookbooks. It is built using React, Vite, Node.js, Express, and MongoDB.

---

## 🎨 Color Palette & Design System

The application strictly follows a curated pastel earthy color system:
* **Primary Background (Oat Milk)**: `#F7F1E6`
* **Soft Accent (Peony Blush)**: `#E8C5C0`
* **CTA / Warm Highlight (Canyon Clay)**: `#C26D53`
* **Secondary Accent (Eucalyptus Mist)**: `#A3AE9A`
* **Muted UI Elements (Coastal Haze)**: `#8FA1B2`
* **Headings & Deep Contrast (Forest Floor)**: `#4E5A46`

---

## ✨ Features

- **Secure JWT Authentication**: Sign up and login with encrypted passwords (via bcrypt) and session persistence.
- **Interactive Dashboard**: Track user writing volume, total likes gained, manage posts (edit/delete), and view bookmarked articles.
- **Markdown Writing Workspace**: A content creator canvas featuring real-time side-by-side previewing, cover image URL previews, and markdown syntax toolbar shortcuts.
- **Comments Thread (Full CRUD)**: Registered users can leave comments, edit comments inline, or delete their comments.
- **Reading Progress Indicator**: A smooth horizontal scroll tracker indicating how far down the reader has scrolled.
- **Likes & Bookmarks**: Double-click or trigger engagement icons to sync likes and saved reads.
- **Related Articles Selector**: Dynamic queries recommending posts in the same category on article detail views.
- **User Settings**: Update creator profile details, bio headers, and digital avatars.

---

## 🛠️ Tech Stack

### Frontend
* **React.js** + **Vite** (JavaScript template)
* **Tailwind CSS v4** (pure CSS `@theme` declarations)
* **React Router Dom** (Single Page App routing)
* **Axios** (interceptor config appending auth headers)
* **Framer Motion** (spring dynamics and transition animations)
* **React Icons** (feather outline icon styles)

### Backend
* **Node.js** + **Express.js** (ES Modules configuration)
* **MongoDB** + **Mongoose** (dynamic schema virtuals)
* **JSON Web Tokens (JWT)** (route guards and access keys)
* **bcryptjs** (one-way password hashing)
* **Cors** & **Dotenv** (configuration security)

---

## 🚀 Local Development Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB installed and running locally (or a MongoDB Atlas connection string)

### Clone & Initialize Project

1. **Configure Environment Variables**:
   * Navigate to `backend/` and create a `.env` file:
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/bloomink
     JWT_SECRET=yoursupersecuresecretkey
     ```

2. **Install & Run Backend**:
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Seed Database (Optional)**:
   Pre-populate the cloud or local database with dummy users, comments, and 6 category articles:
   ```bash
   cd backend
   node seed.js
   ```

4. **Install & Run Frontend**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## 🌐 Production Deployment

### Backend (Render / Railway)
1. Set the **Root Directory** to `backend`.
2. Build command: `npm install`.
3. Start command: `npm start`.
4. Add environment variables: `MONGO_URI`, `JWT_SECRET`, and `PORT`.

### Frontend (Vercel / Netlify)
1. Set the **Root Directory** to `frontend`.
2. Build command: `npm run build`.
3. Output directory: `dist`.
4. Add environment variable: `VITE_API_URL` pointing to your deployed API (e.g. `https://your-api.onrender.com/api`).
