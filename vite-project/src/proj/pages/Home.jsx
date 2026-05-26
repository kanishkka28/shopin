import React from "react";

import { Link } from "react-router-dom";

import "./Home.css";

function Home() {

  return (

    <section className="home-page">

      {/* BACKGROUND OVERLAY */}

      <div className="overlay"></div>

      {/* FLOATING CIRCLES */}

      <div className="circle one"></div>
      <div className="circle two"></div>
      <div className="circle three"></div>

      {/* HERO CONTENT */}

      <div className="hero-content">

        {/* WELCOME TAG */}

        <span className="welcome-tag">
          Welcome To VELOURA
        </span>

        {/* MAIN TITLE */}

        <h1 className="hero-title">

          Shop The <span>Future</span>

        </h1>

        {/* SUBTITLE */}

        <p className="hero-text">

          Discover premium futuristic products with
          aesthetic designs, luxury collections,
          AI-powered gadgets and next generation shopping experience.

        </p>

        {/* BUTTONS */}

        <div className="hero-buttons">

          <Link
            to="/products"
            className="explore-btn"
          >
            Explore Products
          </Link>

          <Link
            to="/sale"
            className="sale-btn"
          >
            View Offers
          </Link>

        </div>

        {/* FEATURES */}

        <div className="features">

          <div className="feature-card">

            <h2>
              
            </h2>

            <h4>
              Free Delivery
            </h4>

            <p>
              Fast and secure delivery across India.
            </p>

          </div>

          <div className="feature-card">

            <h2>
              
            </h2>

            <h4>
              Secure Payment
            </h4>

            <p>
              100% protected and trusted payment methods.
            </p>

          </div>

          <div className="feature-card">

            <h2>
              
            </h2>

            <h4>
              Premium Quality
            </h4>

            <p>
              Best futuristic premium products collection.
            </p>

          </div>

        </div>

        {/* STATS */}

        <div className="stats-section">

          <div className="stat-box">

            <h1>
              5K+
            </h1>

            <p>
              Happy Customers
            </p>

          </div>

          <div className="stat-box">

            <h1>
              300+
            </h1>

            <p>
              Premium Products
            </p>

          </div>

          <div className="stat-box">

            <h1>
              4.5★
            </h1>

            <p>
              Customer Rating
            </p>

          </div>

        </div>

      </div>

    </section>

  );
}

export default Home;