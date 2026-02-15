import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";

import { useContext } from "react";
import { AuthContext } from "./context/AuthContext";


import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Dashboard from "./pages/Dashboard";

function App() {
  const { user } = useContext(AuthContext); 
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Events />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                user ? <Dashboard /> : <Navigate to="/login" />
                }
            />

          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
