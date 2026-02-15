import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const { data } = await axios.post("/auth/login", form);

      login(data); // Save user + token
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="card" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Login</h2>

      <input
        className="input"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        className="input"
        type="password"
        name="password"
        placeholder="Password"
        onChange={handleChange}
      />

      <button className="button button-primary" onClick={handleSubmit}>
        Login
      </button>
    </div>
  );
};

export default Login;
