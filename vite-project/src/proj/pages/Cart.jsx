import React, { useEffect, useState } from "react";
import "./Cart.css";

function Cart() {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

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
     UPDATE ITEM
  ============================== */

  const updateItem = async (id) => {

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            title: editedTitle,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      setItems((prevItems) =>
        prevItems.map((item) =>
          item._id === id
            ? {
                ...item,
                title: editedTitle,
              }
            : item
        )
      );

      setEditingId(null);
      setEditedTitle("");

      alert("Item updated successfully");

    } catch (error) {

      console.log("Error updating item:", error);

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

      setItems((prevItems) =>
        prevItems.filter(
          (item) => item._id !== id
        )
      );

      alert("Item removed successfully");

    } catch (error) {

      console.log("Error removing item:", error);

    }

  };

  return (

    <div className="cart-page">

      <h1 className="cart-title">
        Shopping Cart
      </h1>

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

              {editingId === item._id ? (

                <input
                  type="text"
                  value={editedTitle}
                  onChange={(e) =>
                    setEditedTitle(
                      e.target.value
                    )
                  }
                  className="edit-input"
                />

              ) : (

                <h2>{item.title}</h2>

              )}

              <p className="price">
                {item.price}
              </p>

              {editingId === item._id ? (

                <button
                  className="update-btn"
                  onClick={() =>
                    updateItem(item._id)
                  }
                >
                  Save ✅
                </button>

              ) : (

                <button
                  className="update-btn"
                  onClick={() => {
                    setEditingId(item._id);
                    setEditedTitle(
                      item.title
                    );
                  }}
                >
                  Edit ✏️
                </button>

              )}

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