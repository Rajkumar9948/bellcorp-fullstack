import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("/auth/register", form);
      alert("Registration successful");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Register</h2>

      <input
        className="input"
        name="name"
        placeholder="Name"
        onChange={handleChange}
      />

      <input
        className="input"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        className="input"
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button className="button button-primary" onClick={handleSubmit}>
        Register
      </button>
    </div>
  );
};

export default Register;
