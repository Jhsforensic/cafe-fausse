import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/menu">Menu</Link>
      <Link to="/reservations">Reservations</Link>
      <Link to="/about">About</Link>
      <Link to="/gallery">Gallery</Link>
    </nav>
  );
}
