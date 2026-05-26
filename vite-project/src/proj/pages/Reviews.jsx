import React from "react";
import "./Reviews.css";

function Reviews() {
  const reviews = [
    { id: 1, name: "Arjun", review: "Amazing premium quality product and super fast delivery." },
    { id: 2, name: "Priya", review: "Packaging was excellent and product looks stylish." },
    { id: 3, name: "Rahul", review: "Performance is extremely smooth and worth every rupee." },
    { id: 4, name: "Sneha", review: "Battery backup is very impressive for daily use." },
    { id: 5, name: "Vikram", review: "The product quality exceeded my expectations." },
    { id: 6, name: "Kavin", review: "One of the best shopping experiences I ever had." },
    { id: 7, name: "Meera", review: "Looks premium and feels luxurious." },
    { id: 8, name: "Harish", review: "Fast delivery and customer support was helpful." },
    { id: 9, name: "Aishwarya", review: "Display quality is crystal clear and smooth." },
    { id: 10, name: "Dinesh", review: "Gaming performance is top-notch and lag free." }
  ];

  return (
    <div className="reviews-page">

      <div className="reviews-header">
        <h1>Customer Stories</h1>
        <p>Real experiences from Veloura users</p>
      </div>

      <div className="reviews-grid">

        {reviews.map((item) => (
          <div className="review-card" key={item.id}>

            <div className="quote-mark">“</div>

            <p className="review-text">
              {item.review}
            </p>

            <div className="review-footer">

              <div className="avatar">
                {item.name.charAt(0)}
              </div>

              <div className="name-block">
                <h3>{item.name}</h3>
                <span>Customer</span>
              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Reviews;