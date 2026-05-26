import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {

  const [feedbackType, setFeedbackType] = useState("");
  const [rating, setRating] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    setShowPopup(true);

    setTimeout(() => {
      setShowPopup(false);
    }, 3000);
  };

  return (

    <div className="feedback-page">

      <div className="feedback-container">

        <div className="top-design"></div>

        <h1>Customer Experience</h1>

        <p className="subtitle">
          Tell us how your VELOURA journey felt ✨
        </p>

        <form onSubmit={handleSubmit}>

          <div className="input-group">

            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              required
            />

          </div>

          <div className="input-group">

            <input
              type="tel"
              placeholder="Phone Number"
              required
            />

            <input
              type="text"
              placeholder="Product Purchased"
              required
            />

          </div>

          <textarea
            rows="4"
            placeholder="Share your shopping experience..."
            required
          ></textarea>

          <select
            required
            onChange={(e) => setFeedbackType(e.target.value)}
          >

            <option value="">
              Select Feedback Type
            </option>

            <option value="excellent">
              Excellent
            </option>

            <option value="good">
              Good
            </option>

            <option value="average">
              Average
            </option>

            <option value="issue">
              Report an Issue
            </option>

          </select>

          {feedbackType === "issue" && (

            <textarea
              rows="3"
              placeholder="Describe the issue..."
              required
            ></textarea>

          )}

          <select
            required
            onChange={(e) => setRating(e.target.value)}
          >

            <option value="">
              Give Rating
            </option>

            <option>⭐</option>
            <option>⭐⭐</option>
            <option>⭐⭐⭐</option>
            <option>⭐⭐⭐⭐</option>
            <option>⭐⭐⭐⭐⭐</option>

          </select>

          <button type="submit">
            Submit Feedback
          </button>

        </form>

      </div>

      {showPopup && (

        <div className="popup">
          ✨ Feedback Submitted Successfully
        </div>

      )}

    </div>

  );
}

export default Feedback;