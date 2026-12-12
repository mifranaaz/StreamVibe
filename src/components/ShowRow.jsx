
import ShowCard from "./ShowCard";

function ShowRow({ title, shows }) {
  return (
    <section className="show-row">

      {/* Row Heading */}
      <h2 className="row-title">{title}</h2>

      {/* Show Cards */}
      <div className="show-list">

        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
          />
        ))}

      </div>

    </section>
  );
}

export default ShowRow;
