import React from "react";
import "./Profile.css";

function Profile() {

  const orders = [

    {
      id: 1,
      product: "iPhone Pro Max",
      price: "₹99,999",
      status: "Delivered",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000"
    },

    {
      id: 2,
      product: "Gaming Headphones",
      price: "₹4,999",
      status: "Shipped",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000"
    },

    {
      id: 3,
      product: "Smart Watch",
      price: "₹5,999",
      status: "Delivered",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000"
    }

  ];

  const cancelledOrders = [

    {
      id: 1,
      product: "Sneakers",
      price: "₹3,499",
      reason: "Order Cancelled By User",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000"
    },

    {
      id: 2,
      product: "Bluetooth Speaker",
      price: "₹3,999",
      reason: "Payment Failed",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000"
    }

  ];

  return (

    <div className="profile-page">

      {/* PROFILE HEADER */}

      <div className="profile-header">

        <div className="profile-card">

          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="profile"
          />

          <div className="profile-info">

            <h1>
              Kanishkka
            </h1>

            <p>
              Premium Veloura Customer
            </p>

            <div className="details">

              <span>
                📧 kanishkka@gmail.com
              </span>

              <span>
                📱 +91 9876543210
              </span>

              <span>
                📍 Coimbatore, Tamil Nadu
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ACTIVE ORDERS */}

      <div className="section-title">

        <h2>
          📦 My Orders
        </h2>

      </div>

      <div className="orders-grid">

        {orders.map((item) => (

          <div className="order-card" key={item.id}>

            <img
              src={item.image}
              alt={item.product}
            />

            <div className="order-content">

              <h3>
                {item.product}
              </h3>

              <h4>
                {item.price}
              </h4>

              <span className="status delivered">
                {item.status}
              </span>

            </div>

          </div>

        ))}

      </div>

      {/* CANCELLED ORDERS */}

      <div className="section-title cancel-title">

        <h2>
          ❌ Cancelled Orders
        </h2>

      </div>

      <div className="orders-grid">

        {cancelledOrders.map((item) => (

          <div className="cancel-card" key={item.id}>

            <img
              src={item.image}
              alt={item.product}
            />

            <div className="order-content">

              <h3>
                {item.product}
              </h3>

              <h4>
                {item.price}
              </h4>

              <span className="status cancelled">
                {item.reason}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Profile;