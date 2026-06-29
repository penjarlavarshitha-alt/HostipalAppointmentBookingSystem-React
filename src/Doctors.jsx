import React from "react";

function Doctors() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      specialization: "Cardiologist",
      experience: "15 Years",
      degree: "MBBS, MD (Cardiology)",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300",
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialization: "Neurologist",
      experience: "12 Years",
      degree: "MBBS, DM (Neurology)",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300",
    },
    {
      id: 3,
      name: "Dr. Arjun Reddy",
      specialization: "Orthopedic Surgeon",
      experience: "10 Years",
      degree: "MBBS, MS (Orthopedics)",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300",
    },
    {
      id: 4,
      name: "Dr. Sneha Patel",
      specialization: "Dermatologist",
      experience: "8 Years",
      degree: "MBBS, MD (Dermatology)",
      image:
        "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300",
    },
  ];

  return (
    <div
      style={{
        padding: "100px 40px 40px",
        background: "#f4f8ff",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        Our Doctors
      </h1>

      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            background: "white",
            padding: "20px",
            borderRadius: "12px",
            marginBottom: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <img
            src={doctor.image}
            alt={doctor.name}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />

          <div>
            <h2>{doctor.name}</h2>
            <p>
              <strong>Specialization:</strong> {doctor.specialization}
            </p>
            <p>
              <strong>Experience:</strong> {doctor.experience}
            </p>
            <p>
              <strong>Degree:</strong> {doctor.degree}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Doctors;