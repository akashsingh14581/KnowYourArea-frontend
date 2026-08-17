# ShopFinder — Frontend

Frontend for **ShopFinder (KnowYourArea)** — a hyperlocal shop-discovery platform. Find open shops near you on a live map, or list your own shop for customers to discover.

Built with **React**, **Vite**, and **Tailwind CSS**.

## Features

- 🗺️ Interactive map (Leaflet) with real-time nearby shop search
- 📍 Radius-based search with adjustable slider
- 🔍 Search & filter (by name, category, open-only)
- 🔐 Full auth flow — register, login, email verification, forgot/reset password, Google Sign-In
- 🏪 Shop creation with image upload & live location picker
- 🗂️ Admin category management
- 👥 Follow shops + notifications
- 🌗 Light / dark theme toggle
- 🔔 Toast notifications (no browser `alert()`s)
- 📱 Fully responsive, mobile-first sidebar & navigation

## Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS |
| State management | Redux Toolkit |
| Routing | React Router v7 |
| Maps | Leaflet + react-leaflet |
| HTTP client | Axios |
| Notifications | react-hot-toast |
| Icons | react-icons |

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── core/        # Navbar, Footer, MapView, LoginRegister, etc.
│   │   └── landing/     # Landing page sections (Hero, Features, etc.)
│   ├── context/          # ThemeContext (light/dark mode)
│   ├── pages/              # Route-level pages
│   │   └── Auth/             # Forgot/Reset password, Verify email
│   ├── services/            # API service functions (axios calls)
│   ├── store/                 # Redux store & slices
│   ├── styles/                  # CSS files
│   ├── utils/                     # Helper functions (distance calc, routing)
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env` file in the `frontend/` root:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, point this to your deployed backend URL.

### 3. Run the dev server

```bash
npm run dev
```

App runs at `http://localhost:5173` by default.

### 4. Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview the production build locally with:

```bash
npm run preview
```

## Environment-based Config

The backend API URL is read from `VITE_API_URL`. If not set, it falls back to a default — but you should always set this explicitly per environment (local / staging / production).

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/login` | Login / Register |
| `/forgot-password`, `/reset-password/:token` | Password recovery |
| `/verify-email/:token` | Email verification |
| `/map` | Main app — nearby shops map (auth required) |
| `/create-shop` | List a new shop (auth required) |
| `/dashboard` | Owner dashboard — manage your shops (auth required) |
| `/admin/add-category` | Category management (admin only) |
| `/about`, `/privacy`, `/terms`, `/contact` | Static info pages |

## License

ISC
