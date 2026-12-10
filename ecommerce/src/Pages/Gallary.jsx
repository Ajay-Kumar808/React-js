
import React from "react";

const Gallary = () => {

  const images = [
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
    "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
    "https://images.unsplash.com/photo-1544441893-675973e31985?w=800",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800"
  ];

  return (
    <div className="gallery-page">

      <div className="gallery-heading">
        <h1>Our Gallery</h1>
        <p>Explore our latest fashion collection</p>
      </div>

      <div className="gallery-container">

        {images.map((image, index) => (
          <div className="gallery-item" key={index}>
            <img src={image} alt="Fashion" />
          </div>
        ))}

      </div>

    </div>
  );
};

export default Gallary;