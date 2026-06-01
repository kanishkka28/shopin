import React, { useState } from "react";
import "./Login.css";

function Login() {

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    username: "",
    password: ""
  });

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/register",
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
        setSubmitted(true);

        // RESET FORM
        setFormData({
          name: "",
          phone: "",
          email: "",
          username: "",
          password: ""
        });

        // HIDE POPUP
        setTimeout(() => {
          setSubmitted(false);
        }, 2500);

        console.log("Saved Successfully:", data);
      } else {
        alert(data.message || "Failed to save data");
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server Error. Please try again.");
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT */}
        <div className="login-left">
          <h1>Welcome Back</h1>
          <p>
            Login to continue your premium shopping experience with Borrowhub.
          </p>

          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000"
            alt="login"
          />
        </div>

        {/* RIGHT */}
        <div className="login-right">

          <h2>Customer Login</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="username"
              placeholder="Create Username"
              value={formData.username}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Submit
            </button>

          </form>

        </div>

      </div>

      {/* SUCCESS POPUP */}
      {submitted && (
        <div className="success-popup">
          <div className="popup-box">
            ✅ Login Successful
            <span>Your details have been submitted</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default Login;