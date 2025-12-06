'use client';

import { useState } from 'react';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your message has been submitted!");
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ margin: "10px", padding: "10px" }} />
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required style={{ margin: "10px", padding: "10px" }} />
        <textarea placeholder="Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required style={{ margin: "10px", padding: "10px", width: "100%" }} />
        <button type="submit" style={{ backgroundColor: "#FF5733", color: "#FFF", padding: "10px 20px", border: "none", borderRadius: "5px" }}>Submit</button>
      </form>
    </div>
  );
}