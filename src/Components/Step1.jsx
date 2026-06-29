function Step1({ name, setName, age, setAge, nextStep }) {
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
        Patient Details
      </h2>

      {/* NAME */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold" }}>Patient Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* AGE */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold" }}>Age</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Enter your age"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
          }}
        />
      </div>

      {/* NEXT BUTTON */}
      <button
        onClick={nextStep}
        style={{
          width: "100%",
          padding: "12px",
          backgroundColor: "#0d6efd",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Next →
      </button>
    </div>
  );
}

export default Step1;