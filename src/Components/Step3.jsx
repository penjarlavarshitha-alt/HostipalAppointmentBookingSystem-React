function Step3({
  date,
  setDate,
  time,
  setTime,
  nextStep,
  prevStep,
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
        Schedule Appointment
      </h2>

      {/* DATE */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold" }}>Select Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* TIME */}
      <div style={{ marginBottom: "25px" }}>
        <label style={{ fontWeight: "bold" }}>Select Time Slot</label>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
          }}
        >
          <option value="">Select Time</option>
          <option>09:00 AM</option>
          <option>10:00 AM</option>
          <option>11:00 AM</option>
          <option>02:00 PM</option>
          <option>04:00 PM</option>
        </select>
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
          onClick={nextStep}
          style={{
            flex: 1,
            padding: "12px",
            backgroundColor: "#0d6efd",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Step3;