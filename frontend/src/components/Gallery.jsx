import React from "react";
import "./Gallery.css";

export default function Gallery() {
  const images = [
    "/images/gallery1.webp",
    "/images/gallery2.webp",
    "/images/gallery3.webp",
    "/images/gallery4.webp",
  ];

  return (
    <section className="gallery-section">
      <h2>Our Café Atmosphere</h2>
      <p className="intro">
        Experience the elegant charm of Café Fausse through our gallery —
        timeless décor, chandeliers, and fine dining experiences that blend
        classic artistry with modern comfort.
      </p>

      <div className="gallery-grid">
        {images.map((src, index) => (
          <div key={index} className="gallery-item">
            <img src={src} alt={`Café Fausse photo ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
