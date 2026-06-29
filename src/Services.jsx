import React from "react";

function Services() {
  const services = [
    {
      title: "Cardiology",
      description:
        "Comprehensive heart care including diagnosis, treatment, and prevention of cardiovascular diseases.",
      image:
        "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=500",
    },
    {
      title: "Neurology",
      description:
        "Advanced treatment for disorders related to the brain, spinal cord, and nervous system.",
      image:
        "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500",
    },
    {
      title: "Orthopedics",
      description:
        "Expert care for bones, joints, muscles, and sports-related injuries.",
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?w=500",
    },
    {
      title: "Pediatrics",
      description:
        "Specialized healthcare services for infants, children, and adolescents.",
      image:
        "https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=500",
    },
    {
      title: "Emergency Care",
      description:
        "24/7 emergency medical services with experienced doctors and modern facilities.",
      image:
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=500",
    },
    {
      title: "Diagnostic Services",
      description:
        "State-of-the-art laboratory and imaging services for accurate diagnosis.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500",
    },
  ];

  return (
    <div
      style={{
        padding: "100px 40px 40px",
        backgroundColor: "#f4f8ff",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        Our Services
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "25px",
        }}
      >
        {services.map((service, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={service.image}
              alt={service.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "20px" }}>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;