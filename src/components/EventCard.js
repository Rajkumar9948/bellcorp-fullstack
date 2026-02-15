import { useContext } from "react";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event, refreshEvents }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      await axios.post("/registrations/register", {
        eventId: event.id
      });

      alert("Registered successfully");
      refreshEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Error");
    }
  };

  return (
    <div className="card">
      <h3>{event.name}</h3>
      <p><strong>Organizer:</strong> {event.organizer}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Category:</strong> {event.category}</p>
      <p>{event.description}</p>

      <button className="button button-primary" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
};

export default EventCard;
