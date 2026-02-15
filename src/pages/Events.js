import { useEffect, useState } from "react";
import axios from "../api/axios";
import EventCard from "../components/EventCard";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [page, setPage] = useState(1);

  const fetchEvents = async () => {
    try {
      const { data } = await axios.get("/events", {
        params: {
          search,
          category,
          location,
          page,
          limit: 5
        }
      });

      setEvents(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
  const load = async () => {
    try {
      const { data } = await axios.get("/events", {
        params: {
          search,
          category,
          location,
          page,
          limit: 5
        }
      });

      setEvents(data);
    } catch (error) {
      console.log(error);
    }
  };

  load();
}, [search, category, location, page]);


  return (
    <>
      <div className="card">
        <h2>Explore Events</h2>

        <input
          className="input"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Business">Business</option>
          <option value="Entertainment">Entertainment</option>
        </select>

        <select
          className="input"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Bangalore">Bangalore</option>
          <option value="Mumbai">Mumbai</option>
        </select>
      </div>

      {events.length === 0 ? (
        <p>No events found</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              refreshEvents={fetchEvents}
            />
        ))}
        </div>

      )}

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button
          className="button"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button
          className="button"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </>
  );
};

export default Events;
