# 📋 Content Tracker — My Content Pipeline Dashboard

A full-stack personal dashboard to manage content ideas from spark to publish. Move ideas through a visual kanban pipeline, track platform-specific formats, log projected and posted dates, and attach cover images — all backed by a real database.

---

## ✨ Features

- **Kanban Pipeline** — Four-stage board: Idea → Drafting → Scheduled → Posted
- **Platform-Specific Formats** — Content type options change based on platform (e.g. Instagram: Post/Reel/Story/Carousel; TikTok: Video/Duet/Stitch/Live; YouTube: Video/Short/Live)
- **Supported Platforms** — Instagram, TikTok, YouTube, X (Twitter), LinkedIn, Substack, Other
- **Two Date Fields** — Projected Date (planned) and Posted Date (actual publish date)
- **Cover Image Upload** — Attach a thumbnail or cover image to any content item
- **Caption / Script** — Write your full caption or video script directly in the app
- **Tags** — Add comma-separated tags for easy filtering and organization
- **Notes** — Private notes for inspo, links, or reminders
- **Search & Filter** — Filter by platform or search by title/tag across your pipeline
- **Inline Status Update** — Change a card's status directly from the kanban board
- **Stats Header** — Live counts for total ideas, drafting, scheduled, and posted

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 (via Vite)                 |
| Routing    | React Router DOM v6                 |
| Backend    | Node.js + Express                   |
| Database   | MongoDB Atlas + Mongoose            |
| Styling    | Custom CSS with CSS custom properties |
| Fonts      | Google Fonts — Fraunces + Inter     |

---

## 📁 Project Structure

```
project-4-content-tracker/
├── server/
│   ├── models/
│   │   └── ContentItem.js       # Mongoose schema
│   ├── routes/
│   │   └── items.js             # REST API routes (GET, POST, PUT, DELETE)
│   ├── .env                     # MongoDB connection string (gitignored)
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Express app + MongoDB connection
└── client/
    ├── src/
    │   ├── api/
    │   │   └── items.js         # Fetch helpers for all API calls
    │   ├── components/
    │   │   ├── Nav.jsx          # Fixed top nav
    │   │   ├── KanbanColumn.jsx # Single pipeline column
    │   │   ├── ItemCard.jsx     # Card with inline status + cover image
    │   │   └── ItemModal.jsx    # Add/edit modal with all fields
    │   ├── pages/
    │   │   ├── Dashboard.jsx    # Main kanban board + stats header
    │   │   └── Settings.jsx     # Platform and pipeline stage reference
    │   ├── styles/
    │   │   └── global.css       # Design system with CSS custom properties
    │   ├── App.jsx              # Router setup
    │   └── main.jsx             # Entry point
    ├── index.html
    ├── vite.config.js           # Proxy: /api → localhost:5001
    └── package.json
```

---

## 🚀 How to Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/DestiniCodes/project-4-content-tracker.git
cd project-4-content-tracker

# 2. Set up the backend
cd server
npm install

# 3. Create your .env file in the server folder
# Add: MONGO_URI=your_mongodb_connection_string
# Add: PORT=5001

# 4. Start the backend
npm run dev
# You should see: Connected to MongoDB + Server running on http://localhost:5001

# 5. In a new terminal, set up the frontend
cd ../client
npm install
npm run dev
# Open http://localhost:5173
```

---

## 💡 Key JavaScript Concepts Used

- **REST API** — Express routes handle GET, POST, PUT, DELETE for content items
- **Mongoose** — Schema definition, validation, and MongoDB queries
- **React State + useEffect** — Fetches data on mount, updates state on CRUD operations
- **useMemo** — Filtered item list only recalculates when items, platform, or search change
- **Fetch API** — All frontend-to-backend communication via async fetch calls
- **FileReader API** — Converts uploaded images to base64 strings for storage
- **React Router DOM** — Client-side routing between Dashboard and Settings
- **CSS Custom Properties** — Full design token system for consistent theming
- **Environment Variables** — `.env` keeps the database connection string out of source code

---

## 🌐 API Endpoints

| Method | Endpoint         | Description             |
|--------|------------------|-------------------------|
| GET    | /api/items       | Get all content items   |
| POST   | /api/items       | Create a new item       |
| PUT    | /api/items/:id   | Update an existing item |
| DELETE | /api/items/:id   | Delete an item          |
| GET    | /api/health      | Server health check     |

---

## 📝 Notes

- All data is stored in MongoDB Atlas — persists across sessions and devices
- Cover images are stored as base64 strings in the database
- The `.env` file is gitignored — never push your connection string to GitHub

---

*Built as Major Project 4 for my coding bootcamp. Designed as a personal content creation pipeline tool.*
