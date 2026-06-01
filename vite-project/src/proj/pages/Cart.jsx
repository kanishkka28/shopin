import React, { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ==============================
     FETCH CART ITEMS
  ============================== */

  useEffect(() => {

    fetchCartItems();

  }, []);

  const fetchCartItems = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/cart"
      );

      const data = await response.json();

      setItems(data);

    } catch (error) {

      console.log("Error fetching cart:", error);

    } finally {

      setLoading(false);

    }

  };

  /* ==============================
     REMOVE ITEM
  ============================== */

  const removeItem = async (id) => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      console.log(data);

      // UPDATE UI
      setItems((prevItems) =>
        prevItems.filter(
          (item) => item._id !== id
        )
      );

    } catch (error) {

      console.log("Error removing item:", error);

    }

  };

  return (

    <div className="cart-page">

      <h1 className="cart-title">
        Shopping Cart
      </h1>

      {/* LOADING */}
      {loading ? (

        <p className="empty">
          Loading cart...
        </p>

      ) : items.length === 0 ? (

        <p className="empty">
          Cart is empty
        </p>

      ) : (

        <div className="cart-grid">

          {items.map((item) => (

            <div
              className="cart-card"
              key={item._id}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <h2>{item.title}</h2>

              <p className="price">
                ₹ {item.price}
              </p>

              <button
                className="remove-btn"
                onClick={() =>
                  removeItem(item._id)
                }
              >
                Remove ❌
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Cart;