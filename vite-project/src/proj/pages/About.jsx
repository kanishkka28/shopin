import React from "react";
import "./About.css";

function About() {

  return (

    <div className="page-bg">

      <div className="container py-5 mt-5">

        <div className="about-box">

          <h1 className="mb-4">
            About Us
          </h1>

  <img
  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000"
  alt="online shopping"
  className="img-fluid rounded mb-4"
/>

          <h3>
            Welcome to VELOURA
          </h3>

          <p className="mt-3">
<i>

          

            VELOURA is a futuristic premium shopping platform
            created to deliver high-quality products with
            modern design, trusted service, and secure shopping
            experiences for customers across India.



</i>
          </p>

          <p>
<i> 

            Our mission is to combine innovation, style,
            and technology to provide customers with the
            best online shopping experience possible.
</i>
          </p>

          <ul className="mt-4">

            <li>Premium Quality Products</li>

            <li>Fast & Secure Delivery</li>

            <li>Trusted Payment Methods</li>

            <li>24/7 Customer Support</li>

            <li>Modern & Futuristic Design</li>

            <li>Customer Satisfaction First</li>

          </ul>

        </div>

      </div>

    </div>

  );
}

export default About;