import { useEffect, useState } from "react";
import axios from "../api/axios";

const Dashboard = () => {
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRegistrations = async () => {
    try {
      const { data } = await axios.get("/registrations/my-registrations");

      setUpcoming(data.upcoming);
      setPast(data.past);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const cancelRegistration = async (eventId) => {
    try {
      await axios.delete(`/registrations/cancel/${eventId}`);
      fetchRegistrations();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h2 style={{ marginBottom: "20px" }}>My Dashboard</h2>

      {/* Upcoming */}
      <div className="card">
        <h3>Upcoming Events</h3>

        {upcoming.length === 0 ? (
          <p>No upcoming events</p>
        ) : (
          upcoming.map((event) => (
            <div key={event.id} className="dashboard-item">
              <div>
                <strong>{event.name}</strong>
                <p>{event.date}</p>
                <p>{event.location}</p>
              </div>

              <button
                className="button button-danger"
                onClick={() => cancelRegistration(event.id)}
              >
                Cancel
              </button>
            </div>
          ))
        )}
      </div>

      {/* Past */}
      <div className="card" style={{ marginTop: "20px" }}>
        <h3>Past Events</h3>

        {past.length === 0 ? (
          <p>No past events</p>
        ) : (
          past.map((event) => (
            <div key={event.id} className="dashboard-item">
              <div>
                <strong>{event.name}</strong>
                <p>{event.date}</p>
                <p>{event.location}</p>
              </div>

              <span style={{ color: "gray" }}>Completed</span>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Dashboard;
