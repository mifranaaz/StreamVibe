
import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import Footer from "./components/Footer";
import { shows } from "./data/shows";

import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredShows = shows.filter((show) =>
    show.title.toLowerCase().includes(
      searchTerm.toLowerCase()
    )
  );

  const trendingShows = shows.slice(0, 6);

  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy"
  );

  const actionShows = shows.filter(
    (show) => show.genre === "Action"
  );

  const searching = searchTerm.trim().length > 0;

  return (
    <div id="home">

      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      {!searching && <Hero />}

      {searching ? (
  filteredShows.length > 0 ? (
    <ShowRow
      title={`Search Results (${filteredShows.length})`}
      shows={filteredShows}
    />
  ) : (
    <p className="empty-message">
      No shows found. Try another title.
    </p>
  )
) : (
  <>
    {/* Keep your three existing ShowRow sections here */}
  </>
)}
        <>
          <div id="trending">
            <ShowRow
              title="Trending Now"
              shows={trendingShows}
            />
          </div>

          <div id="comedy">
            <ShowRow
              title="Comedy"
              shows={comedyShows}
            />
          </div>

          <div id="action">
            <ShowRow
              title="Action"
              shows={actionShows}
            />
          </div>
        </>
      <Footer />
    </div>
  );
}

export default App;
