import { useState } from "react";
import HeroSection from "./components/HeroSection";
import BookingForm from "./components/BookingForm";

function Home() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {!showForm ? (
        <HeroSection setShowForm={setShowForm} />
      ) : (
        <>
          <button
            onClick={() => setShowForm(false)}
            style={{
              margin: "20px",
              padding: "10px 20px",
            }}
          >
            ← Back to Home
          </button>

          <BookingForm />
        </>
      )}
    </>
  );
}

export default Home;