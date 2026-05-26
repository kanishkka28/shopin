import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      {/* MAIN WRAPPER */}
      <div className="contact-wrapper">

        
          <h1>Veloura Support</h1>

          <p className="contact-text">
            We’re always here to help you. Reach us anytime through the options below.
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