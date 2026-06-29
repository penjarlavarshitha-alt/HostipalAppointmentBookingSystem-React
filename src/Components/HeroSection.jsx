import { useState, useEffect } from "react";

function HeroSection({ setShowForm }) {
  const images = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600",
    "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1600",
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600",
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === images.length - 1 ? 0 : prev + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <img
        src={images[currentImage]}
        alt="Hospital"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.45)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "white",
          width: "90%",
          zIndex: 10,
        }}
      >
        <h1
          style={{
            fontSize: "50px",
            marginBottom: "20px",
          }}
        >
          Your Health, Our Priority
        </h1>

        <p
          style={{
            fontSize: "22px",
            marginBottom: "30px",
          }}
        >
          Book appointments with experienced doctors and
          receive world-class healthcare services.
        </p>

        <button
          onClick={() => {
            alert("Button clicked");
            setShowForm(true);
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          style={{
            position: "relative",
            zIndex: 20,
            padding: "15px 35px",
            fontSize: "18px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            color: "white",
            backgroundColor: isHovered
              ? "#a5e8f6"
              : "#a5c5f6",
          }}
        >
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default HeroSection;