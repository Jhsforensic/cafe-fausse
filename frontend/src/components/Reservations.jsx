import React, { useState } from "react";

export default function Reservations() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    timeSlot: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await fetch("http://192.168.56.1:5000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || "Reservation failed");
      }

      const data = await res.json();
      setMessage(`✅ Reservation successful! Table No: ${data.table}`);
      setForm({ name: "", email: "", phone: "", guests: "", timeSlot: "" });
    } catch (err) {
      setError(`❌ ${err.message}`);
    }
  };

  return (
    <section id="reservations" className="section">
      <h2>Make a Reservation</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <input
          name="guests"
          type="number"
          placeholder="Number of Guests"
          value={form.guests}
          onChange={handleChange}
          required
        />
        <input
          name="timeSlot"
          type="datetime-local"
          placeholder="Date & Time"
          value={form.timeSlot}
          onChange={handleChange}
          required
        />
        <button type="submit">Book Table</button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </section>
  );
}
