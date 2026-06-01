import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    review: "",
    feedbackType: "",
    rating: "",
    issue: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setShowPopup(true);

        setFormData({
          name: "",
          email: "",
          phone: "",
          product: "",
          review: "",
          feedbackType: "",
          rating: "",
          issue: "",
        });

        setTimeout(() => {
          setShowPopup(false);
        }, 3000);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Error submitting feedback");
    }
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
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="product"
              placeholder="Product Purchased"
              value={formData.product}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            rows="4"
            name="review"
            placeholder="Share your shopping experience..."
            value={formData.review}
            onChange={handleChange}
            required
          ></textarea>

          <select
            name="feedbackType"
            value={formData.feedbackType}
            onChange={handleChange}
            required
          >
            <option value="">Select Feedback Type</option>
            <option value="excellent">Excellent</option>
            <option value="good">Good</option>
            <option value="average">Average</option>
            <option value="issue">Report an Issue</option>
          </select>

          {formData.feedbackType === "issue" && (
            <textarea
              rows="3"
              name="issue"
              placeholder="Describe the issue..."
              value={formData.issue}
              onChange={handleChange}
              required
            ></textarea>
          )}

          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            required
          >
            <option value="">Give Rating</option>
            <option value="1">⭐</option>
            <option value="2">⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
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