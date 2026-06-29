function Step4({
  name,
  age,
  specialization,
  doctor,
  date,
  time,
  prevStep,
  submitBooking,
  loading,
}) {
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "auto",
        backgroundColor: "#ffffff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#0d6efd" }}>
        Review Appointment
      </h2>

      {/* SUMMARY */}
      <div style={{ marginBottom: "20px", lineHeight: "1.8" }}>
        <p><b>Name:</b> {name}</p>
        <p><b>Age:</b> {age}</p>
        <p><b>Specialization:</b> {specialization}</p>
        <p><b>Doctor:</b> {doctor}</p>
        <p><b>Date:</b> {date}</p>
        <p><b>Time:</b> {time}</p>
      </div>

      {/* BUTTONS */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={prevStep}
          style={{
            flex: 1,
            padding: "12px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Back
        </button>

        <button
          onClick={submitBooking}
          disabled={loading}
          style={{
            flex: 1,
            padding: "12px",
            backgroundColor: loading ? "#999" : "#28a745",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
}

export default Step4;