import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      alert(result.message);

      // CLEAR FORM
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="contact-page">

      {/* MAIN WRAPPER */}
      <div className="contact-wrapper">

        <h1>Veloura Support</h1>

        <p className="contact-text">
          Were always here to help you. Reach us anytime through the options below.
        </p>

        {/* CONTACT TILES */}
        <div className="contact-info">

          <div className="info-card">
            <span>📍</span>
            <h3>Location</h3>
            <p>Chennai, Tamil Nadu</p>
          </div>

          <div className="info-card">
            <span>📞</span>
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <span>📧</span>
            <h3>Email</h3>
            <p>support@veloura.com</p>
          </div>

        </div>

        {/* CONTACT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

      {/* MAP SECTION */}
      <div className="map-box">
        <iframe
          title="map"
          src="https://www.google.com/maps?q=Chennai,India&output=embed"
          loading="lazy"
        ></iframe>
      </div>

    </div>
  );
}

export default Contact;