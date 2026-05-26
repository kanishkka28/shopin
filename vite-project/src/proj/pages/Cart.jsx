import React, { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {

  const [items, setItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setItems(savedCart);

  }, []);

  // Remove item
  const removeItem = (id) => {

    const updatedCart = items.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    setItems(updatedCart);
  };

  return (

    <div className="cart-page">

      <h1 className="cart-title">
        Shopping Cart
      </h1>

      {items.length === 0 ? ( 

        <p className="empty">
          Cart is empty
        </p>

      ) : (

        <div className="cart-grid">

          {items.map((item) => (

            <div
              className="cart-card"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <h2>{item.name}</h2>

              <p>{item.price}</p>

              <button
                onClick={() =>
                  removeItem(item.id)
                }
              >
                Remove 
              </button>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Cart;