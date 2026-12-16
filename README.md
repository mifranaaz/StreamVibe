# 🎬 StreamVibe – TV Show Discovery Platform

StreamVibe is a modern, responsive TV show discovery platform built using React. It allows users to explore TV shows, search for their favourite titles, view detailed show information and manage a personal watchlist.

The project evolved from a static streaming-style homepage into an API-powered, multi-page React application.

## 🌐 Live Demo

**[Explore StreamVibe](https://stream-vibe-kf9sfa3x1-mifra.vercel.app/)**

## ✨ Features

### 🏠 Home Page
- Browse real TV shows fetched from the TVMaze API.
- Responsive streaming-inspired interface.
- Genre-based filtering.
- Trending and category-based show sections.

### 🔍 Search
- Search for TV shows using the TVMaze search API.
- Display matching search results.
- Show a friendly message when no results are found.

### 📺 Show Details
- Individual show pages using React Router.
- Dynamic routing with show IDs.
- Display show posters, genres, ratings and summaries.
- Watchlist functionality on the show details page.

### ❤️ Watchlist
- Add shows to your watchlist.
- Remove shows from your watchlist.
- View saved shows in a dedicated section.
- Dynamic watchlist counter.

### ⚡ User Experience
- Loading indicators while fetching data.
- Error messages when API requests fail.
- Empty search-result messages.
- Fallback handling for missing posters and ratings.
- Responsive design.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| React Router DOM | Client-side navigation |
| TVMaze API | Real TV show data |
| CSS3 | Styling and responsive design |
| Vercel | Deployment |
| Git & GitHub | Version control |

## 🔗 API Integration

StreamVibe uses the free TVMaze API.

**All Shows**
`https://api.tvmaze.com/shows`

**Search Shows**
`https://api.tvmaze.com/search/shows?q=batman`

**Show Details**
`https://api.tvmaze.com/shows/ID`

API documentation: https://www.tvmaze.com/api

## 📂 Project Structure

```text
StreamVibe/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShowCard.jsx
│   │   ├── ShowRow.jsx
│   │   └── ShowModal.jsx
│   │
│   ├── pages/
│   │   └── ShowPage.jsx
│   │
│   ├── data/
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

*Note: The structure above is illustrative. Adjust filenames and folders to match your actual repository.*

## 🚀 Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/mifranaaz/StreamVibe.git
```

**2. Navigate into the project**

```bash
cd StreamVibe
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local URL**

```text
http://localhost:5173
```

## 📚 Learning Journey

### Week 1 – React Fundamentals
- Built reusable React components.
- Used props to pass data.
- Rendered show cards dynamically using `map()`.
- Improved responsive styling and UI design.

### Week 2 – Interactivity and State Management
- Implemented genre filtering.
- Created an interactive show details modal.
- Added and removed shows from a watchlist.
- Used React state to synchronize the watchlist counter.

### Week 3 – API Integration and Routing
- Integrated the TVMaze API.
- Fetched real TV show data using `useEffect`.
- Implemented API-powered search.
- Added React Router for multi-page navigation.
- Created dynamic show detail pages using `useParams`.
- Handled loading, error and empty states.

## 🎯 Project Objective

The objective of StreamVibe is to practise real-world frontend development by combining reusable components, state management, external API integration and client-side routing into one responsive application.

## 👩‍💻 Developer

**Mifra Naaz M**

Data Science Student | Aspiring AI & ML Engineer

- GitHub: https://github.com/mifranaaz
- Project Repository: https://github.com/mifranaaz/StreamVibe
- Live Project: https://stream-vibe-kf9sfa3x1-mifra.vercel.app/

---

*Built with React, curiosity and continuous learning. 🚀*
