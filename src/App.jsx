import {  Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Doctors from "./Doctors";
import Services from "./Services";
import Contact from "./Contact";

function App() {
  return (
    <>
      <nav
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 30px",
          backgroundColor: "#c9dbf7",
          color: "black",
          zIndex: 100,
          boxSizing: "border-box",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "24px",
          }}
        >
          Zoi Hospital
        </h2>

        <div>
         <Link
          style={{ marginRight: "20px" }}
          to="/"
          >
          Home
          </Link>{" "}
          |{" "}
          <Link
            style={{ marginRight: "20px" }}
            to="/doctors"
          >
            Doctors
          </Link>{" "}
          |{" "}
          <Link
            style={{ marginRight: "20px" }}
            to="/services"
          >
            Services
          </Link>{" "}
          |{" "}
          <Link to="/contact">
            Contact
          </Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;