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
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    // RESET FORM AFTER LOGIN
    setFormData({
      name: "",
      phone: "",
      email: "",
      username: "",
      password: ""
    });

    // AUTO HIDE POPUP AFTER 2.5s
    setTimeout(() => {
      setSubmitted(false);
    }, 2500);
  };

  return (
    <div className="login-page">

      <div className="login-container">

        {/* LEFT */}
        <div className="login-left">
          <h1>Welcome Back</h1>
          <p>Login to continue your premium shopping experience with Borrowhub.</p>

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

      {/* CLEAN POPUP */}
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