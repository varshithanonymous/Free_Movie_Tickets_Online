'use client';

import { useState } from 'react';

export default function MoviesPage() {
  const [movies] = useState([
    { title: "Movie A", showtime: "7:00 PM" },
    { title: "Movie B", showtime: "9:00 PM" },
    { title: "Movie C", showtime: "6:00 PM" }
  ]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>Available Movies</h2>
      {movies.map((movie, index) => (
        <div key={index} style={{ margin: "10px", border: "1px solid #FF5733", padding: "10px", borderRadius: "5px" }}>
          <h3 style={{ color: "#FF5733" }}>{movie.title}</h3>
          <p>Showtime: {movie.showtime}</p>
        </div>
      ))}
    </div>
  );
}