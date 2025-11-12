import React from "react";
import Navbar from "./components/Navbar.jsx";
import Home from "./components/Home.jsx";
import Menu from "./components/Menu.jsx";
import Reservations from "./components/Reservations.jsx";
import Newsletter from "./components/Newsletter.jsx";
import "./App.css"; // optional: keep this if you have global styles

function App() {
  return (
    <>
      {/* Top navigation bar */}
      <Navbar />

      {/* Main website content */}
      <main>
        <Home />
        <Menu />
        <Reservations />
        <Newsletter />

        <footer className="footer">
          <p>© {new Date().getFullYear()} Café Fausse | All Rights Reserved</p>
        </footer>
      </main>
    </>
  );
}

export default App;
