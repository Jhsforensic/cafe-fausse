import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Menu from "./components/Menu.jsx";
import Reservations from "./components/Reservations.jsx";
import Newsletter from "./components/Newsletter.jsx";
import Gallery from "./components/Gallery.jsx";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route
            path="/about"
            element={<h2 style={{ textAlign: "center" }}>About Café Fausse</h2>}
          />
          <Route path="/gallery" element={<Gallery />} />
        </Routes>
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} Café Fausse | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
