
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";

import { shows } from "./data/shows";

import "./App.css";

function App() {

  const trendingShows = shows.slice(0, 6);

  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy"
  );

  const actionShows = shows.filter(
    (show) => show.genre === "Action"
  );

  return (
    <div>

      <Navbar />

      <Hero />

      <ShowRow
        title="Trending Now"
        shows={trendingShows}
      />

      <ShowRow
        title="Comedy"
        shows={comedyShows}
      />

      <ShowRow
        title="Action"
        shows={actionShows}
      />

    </div>
  );
}

export default App;
