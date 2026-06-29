import React from "react";
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div style={{ paddingTop: "20px", paddingLeft: "20px" }}>
      <h1 style={{textAlign:"center", marginBottom:"15px"}}>Contact Us</h1>

      <p>Email: contact@example.com</p>
      <p>Phone: +91 9876543210</p>

      <h3>Send a Message</h3>

      <form>
        <input
          type="text"
          placeholder="Your Name"
        />
        <br /><br />

        <input
          type="email"
          placeholder="Your Email"
        />
        <br /><br />

        <textarea
          placeholder="Your Message"
          rows="4"
        />
        <br /><br />

        <button type="submit">Send</button>
      </form>

      <br />

      <Link to="/">Go to Home</Link>
    </div>
  );
}

export default Contact;