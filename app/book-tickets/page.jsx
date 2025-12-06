'use client';

import { useState } from 'react';

export default function BookTicketsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", movie: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Ticket booked for ${formData.movie} successfully!`);
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Book Your Tickets</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          style={{ margin: "10px", padding: "10px" }}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          style={{ margin: "10px", padding: "10px" }}
        />
        <input
          type="text"
          placeholder="Movie Name"
          value={formData.movie}
          onChange={(e) => setFormData({ ...formData, movie: e.target.value })}
          required
          style={{ margin: "10px", padding: "10px" }}
        />
        <button type="submit" style={{ backgroundColor: "#FF5733", color: "#FFF", padding: "10px 20px", border: "none", borderRadius: "5px" }}>
          Book Tickets
        </button>
      </form>
    </div>
  );
}