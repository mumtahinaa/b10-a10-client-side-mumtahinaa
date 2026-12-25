# CineNest — Movie & TV Show Portal

A modern, responsive movie and TV show discovery portal built with React, Tailwind CSS, DaisyUI, and Firebase Authentication. Browse trending films and series, filter by genre, manage your personal favorites, and contribute new movies to the catalog.

**Live Site:** [https://cinenest-portal.netlify.app](https://cinenest-portal.netlify.app)

---

## Features

- **Curated Home Experience** — Hero spotlight slider, platform stats, Featured Movies, Browse by Genre, Latest Releases, Popular TV Shows, Why CineNest, FAQ accordion, and weekly watchlist signup.
- **Search & Genre Filtering** — Search movies dynamically by title and filter the catalog by genre (`Action`, `Sci-fi`, `Comedy`, `Drama`, `Horror`, `Romance`, `Animation`).
- **Full Movie Management (CRUD)** — Authenticated users can add new movies with star ratings, update existing details, and delete movies with confirmation dialogs.
- **Personal Favorites** — Bookmark favorite movies and manage your personal watchlist.
- **TV Shows Catalog** — Explore popular TV series with season/episode counts, ratings, cast, and director details.
- **Firebase Authentication** — Email/password login, registration with password validation, Google OAuth sign-in, and protected private routes.
- **Responsive Dark UI** — Consistent purple (`#9B5DE5`), cyan (`#00A8E8`), and dark surface theme across desktop, tablet, and mobile.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, DaisyUI |
| **Routing** | React Router DOM v7 |
| **Authentication** | Firebase Authentication (Email/Password & Google OAuth) |
| **Backend & Database** | Node.js, Express.js, MongoDB |
| **UI & Utilities** | Swiper, React Hook Form, SweetAlert2, React Icons, React Simple Star Rating, DotLottie React |

---

## Project Structure

```text
src/
├── Layouts/
│   └── MainLayout.jsx        # Sticky navbar, page outlet, and footer
├── Pages/
│   ├── Home.jsx              # Landing page sections
│   ├── AllMovies.jsx         # Searchable & filterable movie catalog
│   ├── MovieDetails.jsx      # Movie details, actions, and recommendations
│   ├── AddMovie.jsx          # Form to add a new movie (protected)
│   ├── UpdateMovie.jsx       # Form to edit an existing movie
│   ├── Favorites.jsx         # User's saved favorites (protected)
│   ├── TvShows.jsx           # TV shows catalog
│   ├── TvDetail.jsx          # TV show details (protected)
│   ├── LogIn.jsx             # Email/password & Google login
│   └── Register.jsx          # Account registration
├── components/
│   ├── banner2/              # Hero spotlight Swiper slider
│   ├── Navbar.jsx            # Responsive navigation bar
│   ├── Footer.jsx            # Site footer
│   ├── MovieCard.jsx         # Reusable movie poster card
│   ├── StatsBar.jsx          # Home page stats strip
│   ├── Featured.jsx          # Featured movies grid
│   ├── GenreSection.jsx      # Interactive browse-by-genre cards
│   ├── Latest.jsx            # Latest movie releases grid
│   ├── TvSeries.jsx          # Popular TV shows grid
│   ├── WhyCineNest.jsx       # Platform highlights
│   ├── FaqSection.jsx        # Accessible FAQ accordion
│   ├── Newsletter.jsx        # Weekly watchlist signup CTA
│   ├── Loading.jsx           # Lottie loading animation
│   └── ErrorPage.jsx         # Fallback error page
├── routes/
│   ├── router.jsx            # Application routes & data loaders
│   └── PrivateRoute.jsx      # Auth guard for protected pages
├── firebase/
│   └── firebase.init.js      # Firebase app & auth configuration
└── Utility/
    ├── AuthProvider.jsx      # Global authentication context
    └── api.js                # API fetch helper with automatic retries
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** (comes with Node.js)
- A **Firebase** project with Email/Password and Google sign-in enabled

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd b10-a10-client-side-mumtahinaa
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root and add your Firebase credentials:

   ```env
   VITE_apiKey=your_firebase_api_key
   VITE_authDomain=your_firebase_auth_domain
   VITE_projectId=your_firebase_project_id
   VITE_storageBucket=your_firebase_storage_bucket
   VITE_messagingSenderId=your_firebase_messaging_sender_id
   VITE_appId=your_firebase_app_id
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

---

## Author

Designed & developed by **Mumtahina Afrin** — [LinkedIn](https://www.linkedin.com/in/mumtahina-afrin/) · [X (Twitter)](https://x.com/afrin_mumtahina)
