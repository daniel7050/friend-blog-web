import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";

function App() {
  return (
    <Router>
      {/* Navigation */}
      <nav className="p-4 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white flex gap-6 shadow-lg">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/register" className="hover:underline">
          Register
        </Link>
        <Link to="/login" className="hover:underline">
          Login
        </Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <h1 className="text-4xl p-6 text-center text-red-900">
              Welcome to Friend Blog
            </h1>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
