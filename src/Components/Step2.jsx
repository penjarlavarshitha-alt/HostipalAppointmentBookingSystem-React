function Step2({
  specialization,
  setSpecialization,
  doctor,
  setDoctor,
  doctors,
  loadingDoctors,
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
      <h2
        style={{
          textAlign: "center",
          color: "#0d6efd",
          marginBottom: "25px",
        }}
      >
        Doctor Selection
      </h2>

      {/* SPECIALIZATION */}
      <div style={{ marginBottom: "20px" }}>
        <label style={{ fontWeight: "bold" }}>
          Specialization
        </label>

        <select
          value={specialization}
          onChange={(e) => {
            setSpecialization(e.target.value);
            setDoctor("");
          }}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
          }}
        >
          <option value="">
            Select Specialization
          </option>

          <option value="Cardiology">
            Cardiology
          </option>

          <option value="Neurology">
            Neurology
          </option>

          <option value="Orthopedics">
            Orthopedics
          </option>

          <option value="Dermatology">
            Dermatology
          </option>
        </select>
      </div>

      {/* DOCTOR */}
      <div style={{ marginBottom: "25px" }}>
        <label style={{ fontWeight: "bold" }}>
          Doctor
        </label>

        <select
          value={doctor}
          onChange={(e) => setDoctor(e.target.value)}
          disabled={!specialization}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "8px",
            border: "1px solid #c7defd",
            borderRadius: "8px",
            backgroundColor: !specialization
              ? "#f1f5f9"
              : "#ffffff",
          }}
        >
          <option value="">
            {specialization
              ? "Select Doctor"
              : "Select Specialization First"}
          </option>

          {loadingDoctors ? (
            <option disabled>
              Loading doctors...
            </option>
          ) : (
            doctors.map((doc) => (
              <option
                key={doc.id}
                value={doc.name}
              >
                {doc.name}
              </option>
            ))
          )}
        </select>
      </div>

      {/* BUTTONS */}
      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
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

export default Step2;