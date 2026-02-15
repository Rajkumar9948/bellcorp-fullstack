import axios from "axios";

const instance = axios.create({
  baseURL: "https://bellcorp-sesrver-4.onrender.com/api"
});

// Attach token automatically
instance.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user?.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }

  return config;
});

export default instance;
